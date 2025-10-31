
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SceneData } from '../data/sceneData';
import { Language } from '../context/LanguageContext';

export const useNarration = (
  isActive: boolean,
  scene: SceneData | undefined,
  narrationAudioRef: React.RefObject<HTMLAudioElement>,
  isMuted: boolean,
  hasInteracted: boolean,
  language: Language,
  presentationAudioUrl?: string
) => {
  const [currentSubtitle, setCurrentSubtitle] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  voicesRef.current = voices;
  
  const subtitleTimeoutIdsRef = useRef<number[]>([]);

  useEffect(() => {
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  const cleanupNarration = useCallback(() => {
    window.speechSynthesis.cancel();
    if (narrationAudioRef.current && !presentationAudioUrl) {
        narrationAudioRef.current.pause();
        narrationAudioRef.current.src = '';
        narrationAudioRef.current.onloadedmetadata = null;
        narrationAudioRef.current.onerror = null;
        narrationAudioRef.current.onended = null;
    }
    subtitleTimeoutIdsRef.current.forEach(id => clearTimeout(id));
    subtitleTimeoutIdsRef.current = [];
    setCurrentSubtitle(null);
  }, [narrationAudioRef, presentationAudioUrl]);

  useEffect(() => {
    if (!isActive || !scene || !narrationAudioRef.current) {
      return cleanupNarration;
    }
    
    // If there is a master presentation audio, handle its subtitles differently.
    if (presentationAudioUrl) {
        // This simplified logic approximates subtitles for a master track.
        // A more robust solution would involve a timed metadata file.
        const narrationText = scene.narration;
        if (!narrationText) {
             setCurrentSubtitle(null);
             return;
        }

        const words = narrationText.split(/\s+/).filter(Boolean);
        const wordCount = words.length;
        if (wordCount === 0) {
             setCurrentSubtitle(null);
             return;
        }
        
        const estimatedDuration = (wordCount / 150) * 60 * 1000; // WPM estimate
        const chunkTime = Math.max(2500, estimatedDuration / Math.ceil(wordCount / 8)); // 8 words per chunk approx

        const finalChunks: string[] = [];
        for (let i = 0; i < words.length; i += 8) {
            finalChunks.push(words.slice(i, i + 8).join(' '));
        }

        finalChunks.forEach((chunk, index) => {
            const timeoutId = window.setTimeout(() => {
                setCurrentSubtitle(chunk);
            }, index * chunkTime);
            subtitleTimeoutIdsRef.current.push(timeoutId);
        });

        const clearSubtitleTimeout = window.setTimeout(() => {
            setCurrentSubtitle(null);
        }, finalChunks.length * chunkTime);
        subtitleTimeoutIdsRef.current.push(clearSubtitleTimeout);

        return cleanupNarration;
    }

    // SCENE-BY-SCENE LOGIC
    const audio = narrationAudioRef.current;
    const narrationText = scene.narration;
    
    if (!narrationText || !hasInteracted || isMuted) {
      return cleanupNarration;
    }

    // Subtitle chunking logic... (simplified for brevity)
    const finalChunks: { text: string; start: number; end: number }[] = [];
    // (This logic could be more complex, similar to what was in PresentationPlayer)
    if(narrationText) finalChunks.push({ text: narrationText, start: 0, end: narrationText.length });

    const playTTS = () => {
        const utterance = new SpeechSynthesisUtterance(narrationText);
        let selectedVoice = voicesRef.current.find(v => v.lang.startsWith(language) && v.name.includes('Google'));
        if (!selectedVoice) selectedVoice = voicesRef.current.find(v => v.lang.startsWith(language));
        if (selectedVoice) utterance.voice = selectedVoice;

        utterance.onboundary = (e) => {
            const currentChunk = finalChunks.find(c => e.charIndex >= c.start && e.charIndex < c.end);
            if (currentChunk) setCurrentSubtitle(currentChunk.text);
        };
        utterance.onend = () => setCurrentSubtitle(null);
        window.speechSynthesis.speak(utterance);
    };
    
    const audioUrl = scene.narrationAudioUrl;
    if (audioUrl) {
        audio.onloadedmetadata = () => {
            setCurrentSubtitle(narrationText); // Show full text for audio files
        };
        audio.onerror = () => { console.error("Audio error, fallback to TTS"); playTTS(); };
        audio.onended = () => setCurrentSubtitle(null);
        audio.src = audioUrl;
        audio.play().catch(err => { console.error("Audio play failed, fallback to TTS:", err); playTTS(); });
    } else {
        playTTS();
    }
    
    return cleanupNarration;
  }, [isActive, scene, narrationAudioRef, isMuted, hasInteracted, language, presentationAudioUrl, cleanupNarration]);

  return { currentSubtitle, stopNarration: cleanupNarration };
};
