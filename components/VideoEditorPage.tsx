
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { useLanguage } from '../context/LanguageContext';
import { SceneData, CaseStudy } from '../data/sceneData';
import { SparklesIcon } from './icons/SparklesIcon';
import { PlayIcon } from './icons/PlayIcon';
import VideoPlayer from './VideoPlayer';
import { EditIcon } from './icons/EditIcon';
import SceneEditorModal from './SceneEditorModal';
import { useSettings } from '../context/SettingsContext';
import { SettingsGearIcon } from './icons/SettingsGearIcon';
import TtsSettingsModal from './TtsSettingsModal';
import { RecordIcon } from './icons/RecordIcon';
import VideoRecorder from './VideoRecorder';
import { VolumeUpIcon } from './icons/VolumeUpIcon';
import { EyeIcon } from './icons/EyeIcon';
import ScenePreviewModal from './ScenePreviewModal';
import { PlusIcon } from './icons/PlusIcon';
import RecordingOptionsModal from './RecordingOptionsModal';
import { cardSets } from '../data/cardData';
import { ExclamationIcon } from './icons/ExclamationIcon';
import { DuplicateIcon } from './icons/DuplicateIcon';
import { sceneComponents } from '../utils/sceneComponents';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ReloadIcon } from './icons/ReloadIcon';
import { SaveIcon } from './icons/SaveIcon';
import SavePresentationModal from './SavePresentationModal';
import AIUpdateModal from './AIUpdateModal';
import SaveSceneModal from './SaveSceneModal';
import ScenesPage from './ScenesPage';
import { TrashIcon } from './icons/TrashIcon';
import SaveAudioModal from './SaveAudioModal';
import MediaLibraryModal from './MediaLibraryModal';
import { FolderIcon } from './icons/FolderIcon';
import { MusicIcon } from './icons/MusicIcon';
import { UploadIcon } from './icons/UploadIcon';
import { DownloadIcon } from './icons/DownloadIcon';


declare global {
  interface Window {
    FFmpeg: any;
  }
}

// Helper functions for audio decoding from Gemini API
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, Math.ceil(frameCount), sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

interface SceneError {
  uniqueId: string;
  sceneId: string;
  component: string;
  errors: string[];
}

interface VideoEditorPageProps {
    onBack: () => void;
    initialScenes?: SceneData[];
    editingTemplate?: { id: string; title: string; industry: string; objective: string; } | null;
    onGenerateWithAI: () => void;
}

type ApiSceneDoc = SceneData & { 
  name: string; 
  title_about?: string;
  industry?: string;
  objective?: string;
  language?: string;
  scenes?: string; 
};

const VideoEditorPage: React.FC<VideoEditorPageProps> = ({ onBack, initialScenes, editingTemplate, onGenerateWithAI }) => {
    const { language, t, availableLanguages } = useLanguage();
    const { state: settingsState } = useSettings();
    const { ttsVoice, ttsStyle } = settingsState;

    const [timelineScenes, setTimelineScenes] = useState<SceneData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isProcessingAudio, setIsProcessingAudio] = useState(false);
    const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
    const [silentAudioBuffer, setSilentAudioBuffer] = useState<AudioBuffer | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPlaybackOptionsOpen, setIsPlaybackOptionsOpen] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [isRecordingOptionsOpen, setIsRecordingOptionsOpen] = useState(false);
    const [editingScene, setEditingScene] = useState<{ scene: SceneData; index: number } | null>(null);
    const [previewingScene, setPreviewingScene] = useState<SceneData | null>(null);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [viewType, setViewType] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
    const [dropIndicator, setDropIndicator] = useState<{ index: number; position: 'before' | 'after' } | null>(null);
    const [sceneErrors, setSceneErrors] = useState<SceneError[]>([]);
    const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
    const [allCaseStudies, setAllCaseStudies] = useState<Record<string, CaseStudy>>({});
    const [ffmpegStatus, setFfmpegStatus] = useState<'idle' | 'loading' | 'loaded' | 'failed'>('idle');
    
    const [isUpdating, setIsUpdating] = useState(false);
    const [updateSuccess, setUpdateSuccess] = useState(false);
    const [updateError, setUpdateError] = useState<string | null>(null);
    const [isAIUpdateModalOpen, setIsAIUpdateModalOpen] = useState(false);

    const [isSaveSceneModalOpen, setIsSaveSceneModalOpen] = useState(false);
    const [sceneToSave, setSceneToSave] = useState<SceneData | null>(null);
    const [isSceneSelectorOpen, setIsSceneSelectorOpen] = useState(false);
    const [insertionIndex, setInsertionIndex] = useState(0);
    
    const [activeTab, setActiveTab] = useState<'timeline' | 'audio' | 'json'>('timeline');
    const [jsonString, setJsonString] = useState(() => JSON.stringify(initialScenes || [], null, 2));
    const [jsonError, setJsonError] = useState<string | null>(null);

    const [isSaveAudioModalOpen, setIsSaveAudioModalOpen] = useState(false);
    const [generatedAudioBase64, setGeneratedAudioBase64] = useState<string | null>(null);
    const [timelineAudioUrl, setTimelineAudioUrl] = useState<string | null>(null);
    const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);


    const dragItemIndex = useRef<number | null>(null);
    const ffmpegPromiseRef = useRef<Promise<any> | null>(null);
    const audioFileInputRef = useRef<HTMLInputElement | null>(null);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    useEffect(() => {
        if (initialScenes) {
            const scenesWithUniqueIds = initialScenes.map(scene => ({
                ...scene,
                uniqueId: `${scene.id}-${Date.now()}-${Math.random()}`
            }));
            setTimelineScenes(scenesWithUniqueIds);
        }
        setIsLoading(false);
    }, [initialScenes]);

    useEffect(() => {
        if (!jsonError) {
            setJsonString(JSON.stringify(timelineScenes, null, 2));
        }
    }, [timelineScenes, jsonError]);

    useEffect(() => {
        let currentUrl = timelineAudioUrl;
        return () => {
            if (currentUrl && currentUrl.startsWith('blob:')) {
                URL.revokeObjectURL(currentUrl);
            }
        }
    }, [timelineAudioUrl]);

    const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newJsonString = e.target.value;
        setJsonString(newJsonString);
        try {
            const parsedScenes = JSON.parse(newJsonString);
            if (Array.isArray(parsedScenes)) {
                const scenesWithIds = parsedScenes.map(scene => ({
                    ...scene,
                    uniqueId: scene.uniqueId || `${scene.id}-${Date.now()}-${Math.random()}`
                }));
                setTimelineScenes(scenesWithIds);
                setJsonError(null);
            } else {
                setJsonError("Invalid format: The root must be an array of scene objects.");
            }
        } catch (err) {
            setJsonError((err as Error).message);
        }
    };
    
    const loadFfmpeg = useCallback(() => {
        if (ffmpegStatus === 'loading' || ffmpegStatus === 'loaded' || !window.FFmpeg) return;

        console.log("Loading FFmpeg video converter...");
        setFfmpegStatus('loading');
        const { FFmpeg } = window.FFmpeg;
        const ffmpegInstance = new FFmpeg();
        ffmpegInstance.on('log', () => {});

        const promise = new Promise(async (resolve, reject) => {
            try {
                await ffmpegInstance.load({
                    coreURL: "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.js"
                });
                console.log("FFmpeg loaded successfully.");
                setFfmpegStatus('loaded');
                resolve(ffmpegInstance);
            } catch (e) {
                console.error("Failed to load FFmpeg:", e);
                setFfmpegStatus('failed');
                ffmpegPromiseRef.current = null;
                reject(e);
            }
        });
        ffmpegPromiseRef.current = promise;
    }, [ffmpegStatus]);

    useEffect(() => {
        if (ffmpegStatus === 'idle') {
            if (window.FFmpeg) {
                loadFfmpeg();
            } else {
                const intervalId = setInterval(() => {
                    if (window.FFmpeg) {
                        clearInterval(intervalId);
                        loadFfmpeg();
                    }
                }, 100);
                return () => clearInterval(intervalId);
            }
        }
    }, [ffmpegStatus, loadFfmpeg]);
    
    const handleRetryLoadFfmpeg = () => {
        setFfmpegStatus('idle');
    };

    const validateScene = (scene: SceneData): string[] => {
        const errors: string[] = [];
        if (!scene.narration?.trim()) {
            errors.push("Narration is missing");
        }
        if (!scene.navTitle?.trim()) {
            errors.push("Navigation title is missing");
        }
        switch (scene.component) {
            case 'Scene_Hero':
            case 'SceneIntro':
                if (scene.layout === 'split' && !scene.media?.src) errors.push("Media source is missing for split layout");
                if (!scene.title?.trim()) errors.push("Title is missing");
                break;
            case 'Scene_ProductScreenshot':
            case 'SceneInboxMockup':
            case 'SceneScheduling':
            case 'Scene_FeatureShowcase':
            case 'SceneVideo':
            case 'Scene_VideoPlayer':
                if (!scene.media?.src) errors.push("Media source (image/video) is missing");
                break;
            case 'Scene_CardGrid':
            case 'SceneUseCases':
            case 'Scene_FormSlider':
                if (!scene.cardSetId || !cardSets[scene.cardSetId]) errors.push(`Invalid or missing Card Set ID: "${scene.cardSetId}"`);
                break;
            case 'Scene_CaseStudy':
            case 'Scene5c':
            case 'Scene5d':
                if (!scene.caseStudy) errors.push("Case study data is missing");
                break;
            case 'Scene_Table':
            case 'Scene_Steps':
            case 'Scene_Chart':
            case 'Scene_Diagram':
            case 'Scene_ContactCard':
            case 'Scene_TwoColumnLayout':
            case 'SceneColumns':
                if (!scene.data) errors.push("Required 'data' property is missing");
                break;
        }
        return errors;
    };

    useEffect(() => {
        const validateAllScenes = () => {
            const errors: SceneError[] = [];
            timelineScenes.forEach((scene) => {
                const validationErrors = validateScene(scene);
                if (validationErrors.length > 0) {
                    errors.push({
                        uniqueId: scene.uniqueId!,
                        sceneId: scene.id,
                        component: scene.component,
                        errors: validationErrors,
                    });
                }
            });
            setSceneErrors(errors);
        };
        validateAllScenes();
    }, [timelineScenes]);

    const createSilentAudioBuffer = (): AudioBuffer => {
        const fullNarration = timelineScenes.map(s => s.narration || '').join(' ');
        const words = fullNarration.split(/\s+/).filter(Boolean).length;
        const wpm = 150; 
        const durationInSeconds = (words > 0) ? (words / wpm) * 60 : timelineScenes.length * 4;
        
        const finalDuration = durationInSeconds > 0 ? durationInSeconds : 5;

        const sampleRate = 24000;
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate });
        const frameCount = audioContext.sampleRate * finalDuration;
        const silentBuffer = audioContext.createBuffer(1, Math.ceil(frameCount), audioContext.sampleRate);
        
        audioContext.close();

        return silentBuffer;
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        
        if (!dropIndicator) { 
            dragItemIndex.current = null;
            setDropIndicator(null);
            return;
        }
    
        const source = e.dataTransfer.getData("source");
        const dragIndex = dragItemIndex.current;
        
        let dropIndex = dropIndicator.index;
        if (dropIndicator.position === 'after') {
            dropIndex++;
        }
    
        if (source === 'timeline' && dragIndex !== null) {
            if (dragIndex === dropIndex || dragIndex === dropIndex - 1) {
                 dragItemIndex.current = null;
                 setDropIndicator(null);
                 return;
            }
    
            const newTimeline = [...timelineScenes];
            const [draggedItem] = newTimeline.splice(dragIndex, 1);
            const finalDropIndex = dragIndex < dropIndex ? dropIndex - 1 : dropIndex;
            newTimeline.splice(finalDropIndex, 0, draggedItem);
            setTimelineScenes(newTimeline);
        }
    
        dragItemIndex.current = null;
        setDropIndicator(null);
    };

    const handleRemoveFromTimeline = (uniqueId: string) => {
        setTimelineScenes(prev => prev.filter(s => s.uniqueId !== uniqueId));
    };

    const handleDuplicateScene = (index: number) => {
        const sceneToDuplicate = timelineScenes[index];
        if (!sceneToDuplicate) return;

        const newScene = {
            ...JSON.parse(JSON.stringify(sceneToDuplicate)),
            uniqueId: `${sceneToDuplicate.id}-${Date.now()}-${Math.random()}`
        };

        const newTimeline = [...timelineScenes];
        newTimeline.splice(index + 1, 0, newScene);
        
        setTimelineScenes(newTimeline);
        setAudioBuffer(null); 
    };

    const handleGenerateNarration = async () => {
        if (timelineScenes.length === 0 || sceneErrors.length > 0) return;
        setTimelineAudioUrl(null);
        setIsProcessingAudio(true);
        setAudioBuffer(null);
        setGeneratedAudioBase64(null);
        
        const fullNarration = timelineScenes.map(s => s.narration).join(' ');
        const prompt = ttsStyle ? `Say ${ttsStyle}: ${fullNarration}` : fullNarration;

        try {
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash-preview-tts",
                contents: [{ parts: [{ text: prompt }] }],
                config: {
                    responseModalities: [Modality.AUDIO],
                    speechConfig: {
                        voiceConfig: { prebuiltVoiceConfig: { voiceName: ttsVoice } },
                    },
                },
            });
            const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (base64Audio) {
                const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
                const decodedBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
                setAudioBuffer(decodedBuffer);
                
                setGeneratedAudioBase64(base64Audio);
                setIsSaveAudioModalOpen(true);
            }
        } catch (error) {
            console.error("Error generating audio:", error);
        } finally {
            setIsProcessingAudio(false);
        }
    };

    const handleEditScene = (scene: SceneData, index: number) => {
        setEditingScene({ scene, index });
    };

    const handleCloseEditor = () => {
        setEditingScene(null);
    };

    const handleSaveScene = (updatedScene: SceneData) => {
        if (editingScene === null) return;

        const newTimeline = [...timelineScenes];
        newTimeline[editingScene.index] = updatedScene;
        setTimelineScenes(newTimeline);
        setEditingScene(null);
        setAudioBuffer(null);
    };

    const handleAIUpdate = (updatedScenes: SceneData[]) => {
        const scenesWithIds = updatedScenes.map((scene, index) => ({
            ...scene,
            uniqueId: timelineScenes[index]?.uniqueId || `${scene.id}-${Date.now()}-${Math.random()}`
        }));
        setTimelineScenes(scenesWithIds);
        setAudioBuffer(null);
    };

    const handleStartRecording = (device: 'desktop' | 'tablet' | 'mobile') => {
        if (timelineScenes.length === 0 || sceneErrors.length > 0 || isProcessingAudio) return;
        if (timelineAudioUrl && !audioBuffer) return;

        setIsRecordingOptionsOpen(false);

        if (!audioBuffer) {
            setSilentAudioBuffer(createSilentAudioBuffer());
        } else {
            setSilentAudioBuffer(null);
        }
        setViewType(device);
        setIsRecording(true);
    };

    const handleStartPlayback = (device: 'desktop' | 'tablet' | 'mobile') => {
        if (timelineScenes.length === 0 || sceneErrors.length > 0 || isProcessingAudio) return;
        if (timelineAudioUrl && !audioBuffer) return;

        setIsPlaybackOptionsOpen(false);
    
        if (!audioBuffer) {
            setSilentAudioBuffer(createSilentAudioBuffer());
        } else {
            setSilentAudioBuffer(null);
        }
        setViewType(device);
        setIsPlaying(true);
    };
    
    const handleUpdateTemplate = async () => {
        if (!editingTemplate || !editingTemplate.id) return;

        setIsUpdating(true);
        setUpdateSuccess(false);
        setUpdateError(null);

        try {
            const scenesToSave = timelineScenes.map(({ uniqueId, ...rest }: any) => rest);

            const payload = {
                title_about: editingTemplate.title,
                industry: editingTemplate.industry,
                objective: editingTemplate.objective,
                scenes: JSON.stringify(scenesToSave, null, 2),
            };

            const url = `https://web.waflow.in/api/resource/Smarty%20Presentation/${encodeURIComponent(editingTemplate.id)}`;

            const response = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Authorization': 'token 3addeebe5506fc4:b2d0ffcdf8744e4',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const serverMessage = errorData._server_messages ? JSON.parse(errorData._server_messages)[0] : `Server responded with status ${response.status}`;
                const finalMessage = typeof serverMessage === 'object' ? serverMessage.message : serverMessage;
                throw new Error(finalMessage);
            }

            setUpdateSuccess(true);
            setTimeout(() => {
                setUpdateSuccess(false);
            }, 2000);

        } catch (e) {
            console.error("Error updating template:", e);
            setUpdateError((e as Error).message || "An unknown error occurred while updating.");
        } finally {
            setIsUpdating(false);
        }
    };

    const handleSaveSceneAsNew = (scene: SceneData) => {
        setSceneToSave(scene);
        setIsSaveSceneModalOpen(true);
    };
    
    const handleConfirmSaveScene = async (title: string) => {
        if (!sceneToSave) return;
        
        const { uniqueId, ...sceneDataToSave } = sceneToSave as any;
    
        const payload = {
            title_about: title,
            industry: "General",
            language: availableLanguages[language] || 'English',
            component: sceneDataToSave.component,
            scenes: JSON.stringify([sceneDataToSave])
        };
        
        const BASE_URL = 'https://web.waflow.in';
        const POST_AUTH_TOKEN = 'token 3addeebe5506fc4:b2d0ffcdf8744e4';
    
        const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes`, {
            method: 'POST',
            headers: { 'Authorization': POST_AUTH_TOKEN, 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            let serverMessage = `Server responded with status ${response.status}`;
            if(errorData._server_messages) {
                const parsedMessage = JSON.parse(errorData._server_messages)[0];
                serverMessage = typeof parsedMessage === 'object' ? parsedMessage.message : parsedMessage;
            }
            throw new Error(serverMessage);
        }
    };
    
    const openSceneSelector = (index: number) => {
        setInsertionIndex(index);
        setIsSceneSelectorOpen(true);
    };
    
    const handleAudioSelect = (url: string) => {
        setIsMediaLibraryOpen(false);
        setError(null);
        setAudioBuffer(null);
        setGeneratedAudioBase64(null);
    
        if (timelineAudioUrl && timelineAudioUrl.startsWith('blob:')) {
            URL.revokeObjectURL(timelineAudioUrl);
        }
        
        setTimelineAudioUrl(url);
    };

    const handleLocalAudioUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (!file.type.startsWith('audio/')) {
                setError('Invalid file type. Please select an audio file.');
                return;
            }
            setIsProcessingAudio(true); 
            setError(null);
            setGeneratedAudioBase64(null); 
            setAudioBuffer(null);

            if (timelineAudioUrl && timelineAudioUrl.startsWith('blob:')) {
                URL.revokeObjectURL(timelineAudioUrl);
            }
            
            try {
                const objectUrl = URL.createObjectURL(file);
                setTimelineAudioUrl(objectUrl);
                
                const arrayBuffer = await file.arrayBuffer();
                const tempAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
                const decodedBuffer = await tempAudioContext.decodeAudioData(arrayBuffer);
                await tempAudioContext.close();
                setAudioBuffer(decodedBuffer);
            } catch (e) {
                setError("Failed to load or decode the selected audio file. Please try a different file.");
                console.error(e);
                setTimelineAudioUrl(null);
                setAudioBuffer(null);
            } finally {
                setIsProcessingAudio(false);
            }
            if (event.target) event.target.value = '';
        }
    };

    const handleDownloadLibraryAudio = async () => {
        if (!timelineAudioUrl || timelineAudioUrl.startsWith('blob:')) return;
    
        setIsProcessingAudio(true);
        setError(null);
        try {
            const response = await fetch(timelineAudioUrl);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const audioBlob = await response.blob();
            const arrayBuffer = await audioBlob.arrayBuffer();
            
            const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
            const decodedBuffer = await audioContext.decodeAudioData(arrayBuffer);
            await audioContext.close();
    
            const newBlobUrl = URL.createObjectURL(audioBlob);
            
            setAudioBuffer(decodedBuffer);
            setTimelineAudioUrl(newBlobUrl);
    
        } catch (e) {
            console.error("Error processing library audio:", e);
            setError("Failed to load or decode the selected audio file. Please try a different file.");
            setTimelineAudioUrl(null);
            setAudioBuffer(null);
        } finally {
            setIsProcessingAudio(false);
        }
    };

    const triggerAudioUpload = () => {
        audioFileInputRef.current?.click();
    };

    const addScenesToTimeline = (scenesToAdd: ApiSceneDoc[]) => {
      const newScenesWithUniqueIds = scenesToAdd.map(scene => ({
        ...scene,
        uniqueId: `${scene.id}-${Date.now()}-${Math.random()}`
      }));
    
      setTimelineScenes(prev => {
        const newTimeline = [...prev];
        newTimeline.splice(insertionIndex, 0, ...newScenesWithUniqueIds);
        return newTimeline;
      });
      setIsSceneSelectorOpen(false);
    };
    
    const isAudioPending = !!timelineAudioUrl && !audioBuffer;

    if (isSceneSelectorOpen) {
        return (
            <ScenesPage
                isModalMode={true}
                onAddScenes={addScenesToTimeline}
                onClose={() => setIsSceneSelectorOpen(false)}
            />
        );
    }

    if (isLoading) {
        return <div className="h-full w-full flex items-center justify-center bg-slate-100 dark:bg-slate-900"><p className="text-slate-500">Loading Video Studio...</p></div>
    }

    return (
        <div className="h-full w-full flex flex-col bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in">
            <header className="flex-shrink-0 bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 p-3 flex items-center justify-between flex-wrap gap-3 shadow-sm">
                 <div className="flex items-center gap-3">
                    <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        <span className="hidden sm:inline">{t('backToStart')}</span>
                    </button>
                    <h1 className="text-lg sm:text-xl font-bold">{t('videoEditorTitle')}</h1>
                </div>
                <div className="flex items-center gap-2 justify-end">
                     <button
                        onClick={onGenerateWithAI}
                        disabled={isProcessingAudio}
                        className="px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors flex items-center gap-2 disabled:bg-emerald-300 disabled:cursor-not-allowed"
                    >
                        <SparklesIcon className="w-5 h-5" />
                        <span className="hidden md:inline">Generate New</span>
                    </button>
                    <button
                        onClick={() => setIsAIUpdateModalOpen(true)}
                        disabled={timelineScenes.length === 0}
                        className="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2 disabled:bg-blue-300 disabled:cursor-not-allowed"
                        >
                        <SparklesIcon className="w-5 h-5" />
                        <span className="hidden md:inline">Update with AI</span>
                    </button>
                    <button
                        onClick={handleGenerateNarration}
                        disabled={isProcessingAudio || timelineScenes.length === 0 || sceneErrors.length > 0 || !!timelineAudioUrl}
                        className={`px-4 py-2 rounded-lg text-white font-semibold transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed w-44 ${
                            audioBuffer && !timelineAudioUrl
                                ? 'bg-green-500 hover:bg-green-600'
                                : 'bg-slate-500 hover:bg-slate-600 dark:bg-slate-600 dark:hover:bg-slate-500'
                        } disabled:bg-slate-400 dark:disabled:bg-slate-500`}
                    >
                        {audioBuffer && !timelineAudioUrl ? (
                            <VolumeUpIcon className="w-5 h-5" />
                        ) : (
                            <SparklesIcon className={`w-5 h-5 ${isProcessingAudio ? 'animate-spin' : ''}`} />
                        )}
                        <span className="hidden md:inline">{t('narration')}</span>
                    </button>
                    <button onClick={() => setIsPlaybackOptionsOpen(true)} disabled={timelineScenes.length === 0 || sceneErrors.length > 0 || isProcessingAudio || isAudioPending} className="px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors flex items-center gap-2 disabled:bg-emerald-300 disabled:cursor-not-allowed">
                        <PlayIcon className="w-5 h-5" />
                        <span className="hidden md:inline">{t('playVideo')}</span>
                    </button>
                     {editingTemplate ? (
                        <button
                            onClick={handleUpdateTemplate}
                            disabled={isUpdating || updateSuccess || timelineScenes.length === 0 || sceneErrors.length > 0}
                            className={`px-4 py-2 rounded-lg text-white font-semibold transition-colors flex items-center gap-2 disabled:cursor-not-allowed ${
                                updateSuccess ? 'bg-green-500' : 'bg-violet-500 hover:bg-violet-600 disabled:bg-violet-300'
                            }`}
                        >
                            {isUpdating ? (
                                <SparklesIcon className="w-5 h-5 animate-spin" />
                            ) : updateSuccess ? (
                                <CheckCircleIcon className="w-5 h-5" />
                            ) : (
                                <SaveIcon className="w-5 h-5" />
                            )}
                            <span className="hidden md:inline">
                                {isUpdating ? t('updating') : updateSuccess ? 'Updated!' : t('update')}
                            </span>
                        </button>
                    ) : (
                        <button onClick={() => setIsSaveModalOpen(true)} disabled={timelineScenes.length === 0 || sceneErrors.length > 0} className="px-4 py-2 rounded-lg bg-violet-500 text-white font-semibold hover:bg-violet-700 transition-colors flex items-center gap-2 disabled:bg-violet-300 disabled:cursor-not-allowed">
                            <SaveIcon className="w-5 h-5" />
                            <span className="hidden md:inline">{t('saveAsTemplate')}</span>
                        </button>
                    )}
                    <div className="flex items-center gap-2">
                         <button onClick={() => setIsRecordingOptionsOpen(true)} disabled={timelineScenes.length === 0 || isProcessingAudio || sceneErrors.length > 0 || ffmpegStatus === 'loading' || isAudioPending} className="px-4 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors flex items-center gap-2 disabled:bg-red-300 disabled:cursor-not-allowed">
                            <RecordIcon className="w-5 h-5" />
                            <span className="hidden md:inline">Record</span>
                        </button>
                        <div className="flex-shrink-0 text-right" style={{minWidth: '100px'}}>
                            {ffmpegStatus === 'loading' && <span className="text-xs text-slate-500 dark:text-slate-400 animate-pulse">MP4 converter...</span>}
                            {ffmpegStatus === 'loaded' && <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1" title="MP4 converter ready"><CheckCircleIcon className="w-4 h-4" /> Ready</span>}
                        </div>
                    </div>
                    <button onClick={() => setIsSettingsOpen(true)} className="p-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors" aria-label={t('ttsSettings')}>
                        <SettingsGearIcon className="w-5 h-5" />
                    </button>
                </div>
            </header>
            
            {updateError && (
                <div className="bg-red-100 dark:bg-red-900/50 border-b-2 border-red-500 p-3 text-sm text-red-800 dark:text-red-200 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <ExclamationIcon className="w-5 h-5" />
                        <span className="font-bold">Update Failed:</span> {updateError}
                    </div>
                    <button onClick={() => setUpdateError(null)} className="text-red-800 dark:text-red-200 font-bold">&times;</button>
                </div>
            )}

            {ffmpegStatus === 'failed' && (
                <div className="bg-yellow-100 dark:bg-yellow-900/50 border-l-4 border-yellow-500 p-4 mx-4 my-2 rounded-r-lg flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <ExclamationIcon className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                        <div>
                            <p className="font-bold text-yellow-800 dark:text-yellow-200">MP4 Converter Failed to Load</p>
                            <p className="text-sm text-yellow-700 dark:text-yellow-300">Recordings will be saved as .WEBM files.</p>
                        </div>
                    </div>
                    <button 
                        onClick={handleRetryLoadFfmpeg} 
                        className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-md bg-yellow-200 dark:bg-yellow-800/70 text-yellow-800 dark:text-yellow-100 font-semibold hover:bg-yellow-300 dark:hover:bg-yellow-800 transition-colors flex-shrink-0"
                    >
                        <ReloadIcon className="w-4 h-4" />
                        Retry
                    </button>
                </div>
            )}

            {sceneErrors.length > 0 && (
                <div className="bg-red-100 dark:bg-red-900/50 border-b-2 border-red-500 p-3 text-sm text-red-800 dark:text-red-200">
                    <h3 className="font-bold flex items-center gap-2">
                        <ExclamationIcon className="w-5 h-5" />
                        {sceneErrors.reduce((acc, curr) => acc + curr.errors.length, 0)} Error{sceneErrors.reduce((acc, curr) => acc + curr.errors.length, 0) > 1 ? 's' : ''} Found
                    </h3>
                    <ul className="list-disc pl-5 mt-2 space-y-1 max-h-24 overflow-y-auto">
                        {sceneErrors.map((error) => {
                            const sceneIndex = timelineScenes.findIndex(s => s.uniqueId === error.uniqueId);
                            return (
                                <li key={error.uniqueId} className="pr-2 flex justify-between items-start gap-4">
                                    <span className="flex-grow">
                                        <strong className="font-bold">Scene {sceneIndex + 1} ({error.component}):</strong> {error.errors.join(', ')}
                                    </span>
                                    <button
                                        onClick={() => {
                                            if (sceneIndex !== -1) {
                                                handleEditScene(timelineScenes[sceneIndex], sceneIndex);
                                            }
                                        }}
                                        className="flex-shrink-0 mt-0.5 flex items-center gap-1 px-2 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:hover:bg-blue-900"
                                        title="Fix this error"
                                    >
                                        <EditIcon className="w-3 h-3" />
                                        Fix
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
            
            <main className="flex-1 p-4 overflow-hidden">
                <div className="h-full flex flex-col bg-white dark:bg-slate-800 rounded-lg shadow">
                    <div className="flex-shrink-0 border-b border-slate-200 dark:border-slate-700 px-4">
                        <div className="flex -mb-px">
                            <button
                                onClick={() => setActiveTab('timeline')}
                                className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${activeTab === 'timeline' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                            >
                                <span>{t('timeline')}</span>
                                <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-mono px-2 py-0.5 rounded-full">
                                    {timelineScenes.length}
                                </span>
                            </button>
                            <button
                                onClick={() => setActiveTab('audio')}
                                className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${activeTab === 'audio' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                            >
                                Audio
                            </button>
                            <button
                                onClick={() => setActiveTab('json')}
                                className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${activeTab === 'json' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                            >
                                JSON
                            </button>
                        </div>
                    </div>

                     <div className="flex-1 p-4 overflow-hidden">
                        {activeTab === 'timeline' && (
                            <div 
                                onDrop={handleDrop} 
                                onDragOver={e => e.preventDefault()}
                                onDragLeave={() => setDropIndicator(null)}
                                className="h-full bg-slate-100 dark:bg-slate-800/50 rounded-lg p-4 flex flex-wrap content-start items-start gap-4 overflow-y-auto border-2 border-dashed border-slate-300 dark:border-slate-600"
                            >
                                {timelineScenes.map((scene, index) => {
                                    const isBeingDragged = dragItemIndex.current === index;
                                    const hasError = sceneErrors.some(err => err.uniqueId === scene.uniqueId);
                                    
                                    return (
                                        <React.Fragment key={scene.uniqueId}>
                                             {dropIndicator?.index === index && dropIndicator.position === 'before' && <div className="w-2 self-stretch bg-violet-500 rounded-full" />}
                                            <div
                                                draggable
                                                onDragStart={(e) => {
                                                    dragItemIndex.current = index;
                                                    e.dataTransfer.setData("source", "timeline");
                                                    e.dataTransfer.setData("text/plain", index.toString());
                                                }}
                                                onDragEnd={() => { dragItemIndex.current = null; setDropIndicator(null); }}
                                                onDragOver={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation(); // Stop propagation to container
                                                    const target = e.currentTarget as HTMLDivElement;
                                                    const rect = target.getBoundingClientRect();
                                                    const isAfter = e.clientX > rect.left + rect.width / 2;
                                                    
                                                    const newPosition = isAfter ? 'after' : 'before';
                                                    if (dropIndicator?.index !== index || dropIndicator?.position !== newPosition) {
                                                        setDropIndicator({ index, position: newPosition });
                                                    }
                                                }}
                                                className={`relative w-80 h-36 bg-white dark:bg-slate-700 rounded-lg p-3 flex flex-col justify-between shadow cursor-grab active:cursor-grabbing transition-opacity ${isBeingDragged ? 'opacity-30' : 'opacity-100'} ${hasError ? 'border-2 border-red-500' : ''}`}
                                            >
                                                <div>
                                                    <p className="font-semibold text-sm pr-5">{scene.navTitle || scene.component}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 mt-1">{scene.narration}</p>
                                                </div>
                                                <div className="flex justify-end gap-1 items-center mt-2 flex-wrap">
                                                    <button onClick={() => setPreviewingScene(scene)} className="w-6 h-6 bg-slate-200 dark:bg-slate-600 rounded-full flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-500"><EyeIcon className="w-4 h-4" /></button>
                                                    <button onClick={() => handleEditScene(scene, index)} className="w-6 h-6 bg-slate-200 dark:bg-slate-600 rounded-full flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-500"><EditIcon className="w-4 h-4" /></button>
                                                    <button onClick={() => handleDuplicateScene(index)} className="w-6 h-6 bg-slate-200 dark:bg-slate-600 rounded-full flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-500"><DuplicateIcon className="w-4 h-4" /></button>
                                                    <button onClick={() => handleSaveSceneAsNew(scene)} className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600"><SaveIcon className="w-4 h-4" /></button>
                                                    <button onClick={() => handleRemoveFromTimeline(scene.uniqueId!)} className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"><TrashIcon className="w-4 h-4" /></button>
                                                </div>
                                                 {hasError && <div className="absolute top-2 right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center shadow" title={sceneErrors.find(err => err.uniqueId === scene.uniqueId)?.errors.join('\n')}><ExclamationIcon className="w-3 h-3" /></div>}
                                            </div>
                                            {dropIndicator?.index === index && dropIndicator.position === 'after' && <div className="w-2 self-stretch bg-violet-500 rounded-full" />}
                                        </React.Fragment>
                                    );
                                })}
                                <div
                                  className="flex items-center justify-center"
                                  onDragOver={(e) => {
                                    e.preventDefault();
                                    if (timelineScenes.length === 0) {
                                        setDropIndicator({ index: 0, position: 'before' });
                                    }
                                  }}
                                >
                                  <button onClick={() => openSceneSelector(timelineScenes.length)} className="w-80 h-36 flex flex-col items-center justify-center bg-slate-200 dark:bg-slate-700/50 rounded-lg border-2 border-dashed border-slate-400 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:border-violet-500 hover:text-violet-500 transition-colors">
                                      <PlusIcon className="w-8 h-8" />
                                      <span className="mt-2 font-semibold">Add Scene</span>
                                  </button>
                                </div>
                            </div>
                        )}
                        {activeTab === 'audio' && (
                            <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                                {isProcessingAudio && <div className="flex items-center justify-center text-slate-500 mb-4"><SparklesIcon className="w-6 h-6 animate-spin text-violet-500" /> <span className="ml-2">Processing audio...</span></div>}
                                {error && <p className="text-red-500 bg-red-100 dark:bg-red-900/50 p-3 rounded-md text-sm mb-4">{error}</p>}
                                
                                {isAudioPending ? (
                                    <div className="flex flex-col items-center gap-4 w-full max-w-sm">
                                        <p className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 font-medium px-4 py-2 rounded-lg text-sm">Selected: <span className="font-bold">{timelineAudioUrl?.split('/').pop()}</span></p>
                                        <button onClick={handleDownloadLibraryAudio} disabled={isProcessingAudio} className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors disabled:bg-violet-400">
                                            {isProcessingAudio ? <SparklesIcon className="w-5 h-5 animate-spin" /> : <DownloadIcon className="w-5 h-5" />}
                                            {isProcessingAudio ? 'Preparing Audio...' : 'Prepare Audio for Video'}
                                        </button>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Audio must be prepared before it can be used in the video.</p>
                                        <button onClick={() => setTimelineAudioUrl(null)} className="text-sm font-semibold text-red-500 hover:text-red-700">Cancel</button>
                                    </div>
                                ) : audioBuffer ? (
                                    <div className="flex flex-col items-center gap-4 w-full max-w-sm">
                                        <p className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 font-medium px-4 py-2 rounded-lg text-sm">Audio ready: <span className="font-bold">{timelineAudioUrl?.startsWith('blob:') ? 'Local Audio File' : timelineAudioUrl?.split('/').pop()}</span></p>
                                        <audio src={timelineAudioUrl || ''} controls className="w-full rounded-lg"></audio>
                                        <button onClick={() => { setTimelineAudioUrl(null); setAudioBuffer(null); }} className="text-sm font-semibold text-red-500 hover:text-red-700">Remove Audio</button>
                                    </div>
                                ) : (
                                    <>
                                        <MusicIcon className="w-16 h-16 text-slate-400 dark:text-slate-500 mb-4" />
                                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Custom Audio</h3>
                                        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-2 mb-6">Attach an audio file to use as narration. This will override AI-generated narration.</p>
                                        <input type="file" ref={audioFileInputRef} onChange={handleLocalAudioUpload} style={{ display: 'none' }} accept="audio/*" />
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button onClick={() => setIsMediaLibraryOpen(true)} className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                                                <FolderIcon className="w-5 h-5" /> Select from Library
                                            </button>
                                            <button onClick={triggerAudioUpload} className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-slate-600 text-white font-semibold hover:bg-slate-700 transition-colors">
                                                <UploadIcon className="w-5 h-5" /> Upload from Computer
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                        {activeTab === 'json' && (
                            <div className="h-full flex flex-col gap-2">
                                <textarea
                                    value={jsonString}
                                    onChange={handleJsonChange}
                                    className={`w-full flex-1 bg-slate-100 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 p-4 font-mono text-xs focus:outline-none resize-none rounded-lg border ${jsonError ? 'border-red-500 ring-2 ring-red-300' : 'border-slate-200 dark:border-slate-700'}`}
                                    spellCheck="false"
                                />
                                {jsonError && (
                                    <div className="flex-shrink-0 p-2 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-200 text-xs font-mono rounded-md">
                                        <strong>JSON Error:</strong> {jsonError}
                                    </div>
                                )}
                            </div>
                        )}
                     </div>
                </div>
            </main>
            {isPlaying && (audioBuffer || silentAudioBuffer) && (
                <VideoPlayer 
                    scenes={timelineScenes}
                    audioBuffer={audioBuffer || silentAudioBuffer!}
                    onClose={() => {
                        setIsPlaying(false);
                        setSilentAudioBuffer(null);
                    }}
                    viewType={viewType}
                />
            )}
             {isRecording && (audioBuffer || silentAudioBuffer) && (
                <VideoRecorder
                    scenes={timelineScenes}
                    audioBuffer={audioBuffer || silentAudioBuffer!}
                    onClose={() => {
                        setIsRecording(false);
                        setSilentAudioBuffer(null);
                    }}
                    viewType={viewType}
                    ffmpegPromise={ffmpegPromiseRef.current}
                />
            )}
            {editingScene && (
                <SceneEditorModal
                    isOpen={!!editingScene}
                    scene={editingScene.scene}
                    onClose={handleCloseEditor}
                    onSave={handleSaveScene}
                    allCaseStudies={allCaseStudies}
                />
            )}
            <TtsSettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
             {previewingScene && (
                <ScenePreviewModal
                    isOpen={!!previewingScene}
                    scene={previewingScene}
                    onClose={() => setPreviewingScene(null)}
                    initialViewType={viewType}
                />
            )}
            <RecordingOptionsModal
                isOpen={isRecordingOptionsOpen}
                onClose={() => setIsRecordingOptionsOpen(false)}
                onSelectDevice={handleStartRecording}
            />
            <RecordingOptionsModal
                isOpen={isPlaybackOptionsOpen}
                onClose={() => setIsPlaybackOptionsOpen(false)}
                onSelectDevice={handleStartPlayback}
                title="Select Playback Format"
            />
            <SavePresentationModal
                isOpen={isSaveModalOpen}
                onClose={() => setIsSaveModalOpen(false)}
                scenes={timelineScenes}
                editingTemplate={editingTemplate}
            />
             {isAIUpdateModalOpen && (
                <AIUpdateModal
                    isOpen={isAIUpdateModalOpen}
                    onClose={() => setIsAIUpdateModalOpen(false)}
                    onUpdate={handleAIUpdate}
                    currentScenes={timelineScenes}
                    editingTemplate={editingTemplate}
                />
            )}
            <SaveSceneModal 
                isOpen={isSaveSceneModalOpen}
                onClose={() => {
                    setIsSaveSceneModalOpen(false);
                    setSceneToSave(null);
                }}
                onSave={handleConfirmSaveScene}
            />
            <SaveAudioModal
                isOpen={isSaveAudioModalOpen}
                onClose={() => setIsSaveAudioModalOpen(false)}
                base64Audio={generatedAudioBase64 || ''}
            />
            <MediaLibraryModal
                isOpen={isMediaLibraryOpen}
                onClose={() => setIsMediaLibraryOpen(false)}
                onSelect={handleAudioSelect}
                initialTypeFilter="audio"
            />
        </div>
    );
};

export default VideoEditorPage;
