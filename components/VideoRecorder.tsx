
import React, { useState, useEffect, useRef, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { SceneData } from '../data/sceneData';
import { useSettings, SettingsProvider } from '../context/SettingsContext';
import { DownloadIcon } from './icons/DownloadIcon';
import Subtitles from './Subtitles';
import { sceneComponents } from '../utils/sceneComponents';

declare const html2canvas: any;

interface VideoRecorderProps {
    scenes: SceneData[];
    audioBuffer: AudioBuffer;
    onClose: () => void;
    viewType: 'desktop' | 'tablet' | 'mobile';
    ffmpegPromise: Promise<any> | null;
}

type Status = 'recording' | 'finalizing' | 'preparing_converter' | 'transcoding' | 'finished' | 'error';

const VideoRecorder: React.FC<VideoRecorderProps> = ({ scenes, audioBuffer, onClose, viewType, ffmpegPromise }) => {
    const { state: settingsState } = useSettings();
    const { theme } = settingsState;

    const [status, setStatus] = useState<Status>('recording');
    const [statusMessage, setStatusMessage] = useState('Please do not navigate away.');
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [videoExtension, setVideoExtension] = useState('mp4');
    
    const [progress, setProgress] = useState(0);
    const [progressMessage, setProgressMessage] = useState('');
    const [webmBlob, setWebmBlob] = useState<Blob | null>(null);

    const captureContainerRef = useRef<HTMLDivElement | null>(null);
    const captureRootRef = useRef<any>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);
    const audioContextRef = useRef<AudioContext | null>(null);
    const animationTimerRef = useRef<number | null>(null);
    const subtitleChunksRef = useRef<{ text: string; startTime: number; endTime: number }[]>([]);
    const isProcessingFrameRef = useRef(false);
    
    useEffect(() => {
        document.body.classList.add('modal-open');
        return () => {
            document.body.classList.remove('modal-open');
        };
    }, []);

    useEffect(() => {
        if (captureContainerRef.current && !captureRootRef.current) {
            captureRootRef.current = ReactDOM.createRoot(captureContainerRef.current);
        }
    }, []);

    const { sceneStartTimes, viewDimensions } = useMemo(() => {
        let width = 1280, height = 720;
        if (viewType === 'tablet') { width = 768; height = 1024; }
        if (viewType === 'mobile') { width = 405; height = 720; }

        if (!audioBuffer || scenes.length === 0) return { sceneStartTimes: [], viewDimensions: { width, height } };
        
        const totalNarrationLength = scenes.reduce((acc, scene) => acc + (scene.narration?.length || 0), 0);
        const sceneDurations = scenes.map(scene => totalNarrationLength > 0 ? ((scene.narration?.length || 0) / totalNarrationLength) * audioBuffer.duration : audioBuffer.duration / scenes.length);
        const startTimes = sceneDurations.reduce((acc: number[], duration, index) => {
            if (index === 0) acc.push(0);
            else acc.push(acc[index - 1] + sceneDurations[index - 1]);
            return acc;
        }, [] as number[]);

        return { sceneStartTimes: startTimes, viewDimensions: { width, height } };
    }, [scenes, audioBuffer, viewType]);

     useMemo(() => {
        if (!audioBuffer || scenes.length === 0) { subtitleChunksRef.current = []; return; }
        const fullNarration = scenes.map(s => s.narration).join(' ').trim();
        if (!fullNarration) { subtitleChunksRef.current = []; return; }
        const totalDuration = audioBuffer.duration;
        const charsPerSecond = fullNarration.length / totalDuration;
        const finalChunks: { text: string; start: number; end: number }[] = [];
        const sentenceRegex = /[^.!?]+[.!?]+/g;
        let match;
        let lastIndex = 0;
        const MAX_LENGTH = 50;
        const sentences: { text: string, start: number }[] = [];
        while ((match = sentenceRegex.exec(fullNarration)) !== null) { sentences.push({ text: match[0], start: match.index }); lastIndex = match.index + match[0].length; }
        if (lastIndex < fullNarration.length) sentences.push({ text: fullNarration.substring(lastIndex), start: lastIndex });
        if (sentences.length === 0 && fullNarration.length > 0) sentences.push({ text: fullNarration, start: 0 });
        for (const sentence of sentences) {
            const trimmedSentence = sentence.text.trim();
            if (trimmedSentence.length > 0) {
                if (trimmedSentence.length <= MAX_LENGTH) { finalChunks.push({ text: trimmedSentence, start: sentence.start, end: sentence.start + sentence.text.length });
                } else { const words = trimmedSentence.split(/(\s+)/); let currentChunk = ''; let chunkStart = sentence.start;
                    for (const word of words) { if (currentChunk.length > 0 && currentChunk.length + word.length > MAX_LENGTH) { finalChunks.push({ text: currentChunk.trim(), start: chunkStart, end: chunkStart + currentChunk.length }); chunkStart += currentChunk.length; currentChunk = word; } else { currentChunk += word; } }
                    if (currentChunk.trim().length > 0) finalChunks.push({ text: currentChunk.trim(), start: chunkStart, end: chunkStart + currentChunk.length });
                }
            }
        }
        subtitleChunksRef.current = finalChunks.map(chunk => ({ text: chunk.text, startTime: chunk.start / charsPerSecond, endTime: chunk.end / charsPerSecond }));
    }, [scenes, audioBuffer]);

    // This effect handles the recording process
    useEffect(() => {
        if (!captureContainerRef.current || !canvasRef.current || sceneStartTimes.length === 0) return;
        const recordingCanvas = canvasRef.current;
        recordingCanvas.width = viewDimensions.width;
        recordingCanvas.height = viewDimensions.height;
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        const audioContext = audioContextRef.current;
        const audioSource = audioContext.createBufferSource();
        audioSource.buffer = audioBuffer;
        const audioDestination = audioContext.createMediaStreamDestination();
        audioSource.connect(audioDestination);
        const audioTrack = audioDestination.stream.getAudioTracks()[0];
        const videoStream = recordingCanvas.captureStream(30);
        const videoTrack = videoStream.getVideoTracks()[0];
        const combinedStream = new MediaStream([videoTrack, audioTrack]);
        const mimeType = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(type => MediaRecorder.isTypeSupported(type));
        if (!mimeType) { console.error("No supported MIME type for MediaRecorder."); setStatus('error'); return; }

        recorderRef.current = new MediaRecorder(combinedStream, { mimeType });
        recorderRef.current.ondataavailable = (event) => { if (event.data.size > 0) recordedChunksRef.current.push(event.data); };
        
        recorderRef.current.onstop = () => {
            setStatus('finalizing');
            setStatusMessage('Finalizing video...');
            setWebmBlob(new Blob(recordedChunksRef.current, { type: mimeType }));
        };

        const startRecording = () => {
            recorderRef.current?.start();
            audioSource.start(0);
            const startTime = audioContext.currentTime;
            let lastFrameTime = -1;
            const frameDuration = 1 / 30; // 30 FPS

            const tick = async () => {
                if (!audioContextRef.current || audioContextRef.current.state === 'closed' || !animationTimerRef.current) return;
                
                const elapsedTime = audioContext.currentTime - startTime;
                if (elapsedTime >= audioBuffer.duration) {
                    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
                    if (animationTimerRef.current) cancelAnimationFrame(animationTimerRef.current);
                    animationTimerRef.current = null;
                    return;
                }
                
                if (elapsedTime > lastFrameTime + frameDuration && !isProcessingFrameRef.current) {
                    isProcessingFrameRef.current = true;
                    lastFrameTime = elapsedTime;
                    const sceneIndex = sceneStartTimes.findIndex((start, index) => elapsedTime >= start && elapsedTime < (sceneStartTimes[index + 1] ?? Infinity));
                    const currentScene = scenes[sceneIndex >= 0 ? sceneIndex : 0];
                    const SceneComponent = sceneComponents[currentScene.component];
                    
                    if (captureContainerRef.current && SceneComponent) {
                         const currentChunk = subtitleChunksRef.current.find(chunk => elapsedTime >= chunk.startTime && elapsedTime < chunk.endTime);
                         const subtitleTextForFrame = currentChunk ? currentChunk.text : null;
                         const sceneEffectiveTheme = currentScene.theme || theme;
                        captureRootRef.current.render(
                            <SettingsProvider>
                                <div className={`${sceneEffectiveTheme} w-full h-full bg-transparent flex items-center justify-center`}>
                                     <div className={`
                                        relative w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-900
                                        ${viewType === 'desktop' ? 'rounded-xl border-4 border-slate-800' : ''}
                                        ${viewType === 'tablet' ? 'rounded-2xl border-4 border-slate-800' : ''}
                                        ${viewType === 'mobile' ? 'rounded-[2.5rem] border-4 border-slate-800' : ''}
                                    `}>
                                        <div className="relative w-full h-full overflow-hidden rounded-md">
                                            <SceneComponent {...currentScene} isActive={true} theme={sceneEffectiveTheme} viewType={viewType} />
                                        </div>
                                        <Subtitles text={subtitleTextForFrame} viewType={viewType as 'fullscreen' | 'desktop' | 'tablet' | 'mobile'} />
                                    </div>
                                </div>
                            </SettingsProvider>
                        );

                        await new Promise(r => setTimeout(r, 50)); 
                        
                        try {
                            const sceneCanvas = await html2canvas(captureContainerRef.current, { useCORS: true, allowTaint: true, logging: false, backgroundColor: null });
                            const ctx = recordingCanvas.getContext('2d');
                            if (ctx) {
                                ctx.clearRect(0, 0, viewDimensions.width, viewDimensions.height);
                                ctx.drawImage(sceneCanvas, 0, 0, viewDimensions.width, viewDimensions.height);
                            }
                        } catch (e) { console.error("html2canvas capture failed:", e); }
                    }
                    isProcessingFrameRef.current = false;
                }
                animationTimerRef.current = requestAnimationFrame(tick);
            };
            animationTimerRef.current = requestAnimationFrame(tick);
        };
        startRecording();
        return () => {
            if (animationTimerRef.current) cancelAnimationFrame(animationTimerRef.current);
            if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
            if (audioContextRef.current && audioContextRef.current.state !== 'closed') { audioSource.stop(); audioContextRef.current.close().catch(console.error); }
        };
    }, [audioBuffer, scenes, viewType, sceneStartTimes, viewDimensions, theme]);

    // This effect handles the transcoding process
    useEffect(() => {
        if (!webmBlob) return;

        const transcode = async () => {
            if (!ffmpegPromise) {
                console.warn('FFmpeg promise not provided, falling back to WebM.');
                setStatusMessage("MP4 converter unavailable. Providing WebM file.");
                setVideoUrl(URL.createObjectURL(webmBlob));
                setVideoExtension('webm');
                setStatus('finished');
                return;
            }

            setStatus('preparing_converter');
            setStatusMessage('This might take a moment on slower networks.');
            setProgress(0);
            setProgressMessage('');
            
            try {
                const ffmpeg = await ffmpegPromise;
                
                setStatus('transcoding');
                setStatusMessage('This may take a moment...');
                
                ffmpeg.on('progress', ({ progress, time }: { progress: number, time: number }) => {
                    if (progress >= 0 && progress <= 1) {
                        const percentage = Math.round(progress * 100);
                        setProgress(percentage);
                        const seconds = Math.floor(time / 1000000);
                        if (seconds > 0) {
                            setProgressMessage(`Processed ${seconds}s of video...`);
                        }
                    }
                });

                await ffmpeg.writeFile('input.webm', new Uint8Array(await webmBlob.arrayBuffer()));
                await ffmpeg.exec(['-i', 'input.webm', '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', 'output.mp4']);
                const data = await ffmpeg.readFile('output.mp4');
                const mp4Blob = new Blob([(data as Uint8Array).buffer], { type: 'video/mp4' });
                setVideoUrl(URL.createObjectURL(mp4Blob));
                setVideoExtension('mp4');
            } catch (error) {
                console.error("Transcoding to MP4 failed:", error);
                setStatus('error');
                setStatusMessage("MP4 conversion failed. You can download the original WebM file.");
                setVideoUrl(URL.createObjectURL(webmBlob));
                setVideoExtension('webm');
            } finally {
                setStatus('finished');
                setProgress(100);
                setWebmBlob(null);
            }
        };

        transcode();
    }, [webmBlob, ffmpegPromise]);
    
    return (
        <div className="fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center animate-fade-in p-4" role="dialog" aria-modal="true" aria-labelledby="recording-status-title">
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <div ref={captureContainerRef} style={{ position: 'fixed', left: '-9999px', top: '0px', width: `${viewDimensions.width}px`, height: `${viewDimensions.height}px`, zIndex: -1 }}></div>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-8 w-full max-w-sm text-center">
                {status !== 'finished' && status !== 'error' ? (
                     <>
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <span className="relative flex h-3 w-3">
                                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${status === 'recording' ? 'bg-red-400' : 'bg-violet-400'} opacity-75`}></span>
                                <span className={`relative inline-flex rounded-full h-3 w-3 ${status === 'recording' ? 'bg-red-500' : 'bg-violet-500'}`}></span>
                            </span>
                            <h2 id="recording-status-title" className="text-xl font-bold text-slate-800 dark:text-slate-100">
                                {status === 'recording' && 'Recording...'}
                                {status === 'finalizing' && 'Finalizing...'}
                                {status === 'preparing_converter' && 'Preparing Converter...'}
                                {status === 'transcoding' && `Converting... ${progress}%`}
                            </h2>
                        </div>

                        {(status === 'preparing_converter' || status === 'transcoding') && (
                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 my-4 overflow-hidden">
                                {status === 'preparing_converter' ? (
                                    <div className="bg-violet-600 h-2.5 rounded-full w-full animate-pulse"></div>
                                ) : (
                                    <div className="bg-violet-600 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.2s ease-in-out' }}></div>
                                )}
                            </div>
                        )}

                        <p className="text-slate-600 dark:text-slate-400 mb-6 min-h-[1.5em]">{statusMessage}</p>
                        
                        {status === 'transcoding' && progressMessage && (
                            <p className="text-sm text-slate-500 dark:text-slate-400 -mt-4 mb-6">{progressMessage}</p>
                        )}

                        <button onClick={onClose} className="w-full px-4 py-2.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">Cancel</button>
                     </>
                ) : (
                    videoUrl && (
                        <>
                           <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 text-center">
                                {status === 'error' ? "Conversion Failed" : "Recording Complete!"}
                           </h2>
                           <p className="text-slate-600 dark:text-slate-400 mb-4">{statusMessage}</p>
                            <video src={videoUrl} controls className="w-full rounded-lg mb-4 shadow-inner bg-black" />
                            <div className="flex flex-col sm:flex-row gap-3 mt-4">
                                <button onClick={onClose} className="flex-1 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">Close</button>
                                <a href={videoUrl} download={`whatsform-presentation.${videoExtension}`} className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors">
                                    <DownloadIcon className="w-5 h-5" />
                                    Download .{videoExtension.toUpperCase()}
                                </a>
                            </div>
                        </>
                    )
                )}
            </div>
        </div>
    );
};

const VideoRecorderWrapper: React.FC<VideoRecorderProps> = (props) => (
    <SettingsProvider>
        <VideoRecorder {...props} />
    </SettingsProvider>
);

export default VideoRecorderWrapper;
