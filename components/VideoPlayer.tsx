
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { SceneData } from '../data/sceneData';
import ProgressBar from './ProgressBar';
import Subtitles from './Subtitles';
import { useSettings } from '../context/SettingsContext';
import { sceneComponents } from '../utils/sceneComponents';

interface VideoPlayerProps {
    scenes: SceneData[];
    audioBuffer: AudioBuffer;
    onClose: () => void;
    viewType: 'desktop' | 'tablet' | 'mobile';
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ scenes, audioBuffer, onClose, viewType }) => {
    const { state: settingsState } = useSettings();
    const { theme } = settingsState;

    const [activeSceneIndex, setActiveSceneIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [currentSubtitle, setCurrentSubtitle] = useState<string | null>(null);

    const audioContextRef = useRef<AudioContext | null>(null);
    const sourceRef = useRef<AudioBufferSourceNode | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const subtitleChunksRef = useRef<{ text: string; startTime: number; endTime: number }[]>([]);

    useEffect(() => {
        document.body.classList.add('modal-open');
        return () => {
            document.body.classList.remove('modal-open');
        };
    }, []);

    const { sceneStartTimes } = useMemo(() => {
        if (!audioBuffer || scenes.length === 0) {
            return { sceneStartTimes: [] };
        }
        const totalNarrationLength = scenes.reduce((acc, scene) => acc + (scene.narration?.length || 0), 0);
        const sceneDurations = scenes.map(scene => 
            totalNarrationLength > 0 
            ? ((scene.narration?.length || 0) / totalNarrationLength) * audioBuffer.duration 
            : audioBuffer.duration / scenes.length // Fallback
        );
        const sceneStartTimes = sceneDurations.reduce((acc: number[], duration, index) => {
            if (index === 0) acc.push(0);
            else acc.push(acc[index - 1] + sceneDurations[index - 1]);
            return acc;
        }, [] as number[]);
        return { sceneStartTimes };
    }, [scenes, audioBuffer]);

    useEffect(() => {
        if (!audioBuffer || scenes.length === 0) return;

        const fullNarration = scenes.map(s => s.narration).join(' ').trim();
        if (!fullNarration) return;

        const totalDuration = audioBuffer.duration;
        const charsPerSecond = fullNarration.length / totalDuration;

        const finalChunks: { text: string; start: number; end: number }[] = [];
        const sentenceRegex = /[^.!?]+[.!?]+/g;
        let match;
        let lastIndex = 0;
        const MAX_LENGTH = 50;

        const sentences: { text: string, start: number }[] = [];
        while ((match = sentenceRegex.exec(fullNarration)) !== null) {
            sentences.push({ text: match[0], start: match.index });
            lastIndex = match.index + match[0].length;
        }
        if (lastIndex < fullNarration.length) {
            sentences.push({ text: fullNarration.substring(lastIndex), start: lastIndex });
        }
        if (sentences.length === 0 && fullNarration.length > 0) {
            sentences.push({ text: fullNarration, start: 0 });
        }

        for (const sentence of sentences) {
            const trimmedSentence = sentence.text.trim();
            if (trimmedSentence.length > 0) {
                if (trimmedSentence.length <= MAX_LENGTH) {
                    finalChunks.push({ text: trimmedSentence, start: sentence.start, end: sentence.start + sentence.text.length });
                } else {
                    const words = trimmedSentence.split(/(\s+)/);
                    let currentChunk = '';
                    let chunkStart = sentence.start;
                    for (const word of words) {
                        if (currentChunk.length > 0 && currentChunk.length + word.length > MAX_LENGTH) {
                            finalChunks.push({ text: currentChunk.trim(), start: chunkStart, end: chunkStart + currentChunk.length });
                            chunkStart += currentChunk.length;
                            currentChunk = word;
                        } else {
                            currentChunk += word;
                        }
                    }
                    if (currentChunk.trim().length > 0) {
                        finalChunks.push({ text: currentChunk.trim(), start: chunkStart, end: chunkStart + currentChunk.length });
                    }
                }
            }
        }

        subtitleChunksRef.current = finalChunks.map(chunk => {
            const startTime = chunk.start / charsPerSecond;
            const endTime = chunk.end / charsPerSecond;
            return { text: chunk.text, startTime, endTime };
        });

    }, [scenes, audioBuffer]);

    useEffect(() => {
        if (!audioBuffer || scenes.length === 0 || sceneStartTimes.length === 0) return;
        
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        sourceRef.current = audioContextRef.current.createBufferSource();
        sourceRef.current.buffer = audioBuffer;
        sourceRef.current.connect(audioContextRef.current.destination);
        
        sourceRef.current.onended = () => {
            onClose();
        };

        sourceRef.current.start(0);
        const startTime = audioContextRef.current.currentTime;

        const tick = () => {
            if (!audioContextRef.current || !sourceRef.current) return;

            const elapsedTime = audioContextRef.current.currentTime - startTime;
            if (elapsedTime >= audioBuffer.duration) {
                setProgress(100);
                setCurrentSubtitle(null);
                if(animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
                return;
            }

            const currentProgress = (elapsedTime / audioBuffer.duration) * 100;
            
            const newIndex = sceneStartTimes.findIndex((start, index) => {
                const nextStartTime = sceneStartTimes[index + 1] ?? Infinity;
                return elapsedTime >= start && elapsedTime < nextStartTime;
            });
            
            setProgress(currentProgress);
            if (newIndex !== -1) {
                setActiveSceneIndex(newIndex);
            }
            
            const currentChunk = subtitleChunksRef.current.find(
                chunk => elapsedTime >= chunk.startTime && elapsedTime < chunk.endTime
            );
            setCurrentSubtitle(currentChunk ? currentChunk.text : null);
            
            animationFrameRef.current = requestAnimationFrame(tick);
        };

        animationFrameRef.current = requestAnimationFrame(tick);

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            if (sourceRef.current) {
                sourceRef.current.stop();
                sourceRef.current.disconnect();
            }
            if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
                audioContextRef.current.close();
            }
        };

    }, [audioBuffer, scenes, onClose, sceneStartTimes]);

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex flex-col animate-fade-in" role="dialog" aria-modal="true">
             <div className="absolute top-4 right-4 z-[60] flex items-center gap-2">
                <button onClick={onClose} className="px-4 py-2 rounded-full bg-white/30 text-white font-semibold hover:bg-white/50 transition-colors" aria-label="Close Player">
                    &times; Close
                </button>
            </div>
            
            <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
                <div className={`
                    relative overflow-hidden bg-slate-100 dark:bg-slate-900 transition-all duration-300 ease-in-out
                    ${viewType === 'desktop' ? 'w-full max-w-7xl aspect-video rounded-xl shadow-2xl border-4 border-slate-800' : ''}
                    ${viewType === 'tablet' ? 'w-[768px] h-[1024px] max-w-full max-h-full rounded-2xl shadow-2xl border-4 border-slate-800' : ''}
                    ${viewType === 'mobile' ? 'w-[405px] h-[720px] max-w-full max-h-full rounded-[2.5rem] shadow-2xl border-4 border-slate-800' : ''}
                `}>
                    <div className="relative w-full h-full overflow-hidden rounded-md">
                        <div className="relative w-full h-full">
                            {scenes.map((scene, index) => {
                                const SceneComponent = sceneComponents[scene.component];
                                if (!SceneComponent) return null;
                                const isActive = index === activeSceneIndex;
                                const sceneEffectiveTheme = scene.theme || theme;

                                const sceneStateClass = isActive ? 'opacity-100' : 'opacity-0 pointer-events-none';
                                
                                return (
                                    <div
                                        key={(scene as any).uniqueId || scene.id}
                                        className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${sceneStateClass}`}
                                        aria-hidden={!isActive}
                                    >
                                        <SceneComponent isActive={isActive} {...scene} theme={sceneEffectiveTheme} viewType={viewType} />
                                    </div>
                                );
                            })}
                        </div>
                        <Subtitles text={currentSubtitle} viewType={viewType as 'fullscreen' | 'desktop' | 'tablet' | 'mobile'} />
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-4">
                 <ProgressBar progress={progress} />
            </div>
        </div>
    );
};

export default VideoPlayer;
