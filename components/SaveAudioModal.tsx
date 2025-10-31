
import React, { useState } from 'react';
import { SaveIcon } from './icons/SaveIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { SparklesIcon } from './icons/SparklesIcon';

// Helper functions for WAV conversion
function writeString(view: DataView, offset: number, string: string) {
    for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
    }
}

function pcmToWavBlob(pcmData: Uint8Array, sampleRate: number, numChannels: number, bitsPerSample: number): Blob {
    const dataSize = pcmData.byteLength;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    // RIFF chunk descriptor
    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeString(view, 8, 'WAVE');

    // FMT sub-chunk
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * numChannels * (bitsPerSample / 8), true); // ByteRate
    view.setUint16(32, numChannels * (bitsPerSample / 8), true); // BlockAlign
    view.setUint16(34, bitsPerSample, true);

    // DATA sub-chunk
    writeString(view, 36, 'data');
    view.setUint32(40, dataSize, true);

    // Write PCM data
    const pcmBytes = new Uint8Array(pcmData.buffer);
    for (let i = 0; i < pcmBytes.length; i++) {
        view.setUint8(44 + i, pcmBytes[i]);
    }

    return new Blob([view], { type: 'audio/wav' });
}

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = (reader.result as string)?.split(',')[1];
            if (base64String) resolve(base64String);
            else reject(new Error("Could not convert blob to base64"));
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

interface SaveAudioModalProps {
    isOpen: boolean;
    onClose: () => void;
    base64Audio: string;
}

const SaveAudioModal: React.FC<SaveAudioModalProps> = ({ isOpen, onClose, base64Audio }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Narration');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const handleSave = async () => {
        if (!title.trim()) {
            setError('Title is required.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setSaveSuccess(false);

        try {
            const pcmData = decodeBase64(base64Audio);
            const wavBlob = pcmToWavBlob(pcmData, 24000, 1, 16);
            const wavBase64 = await blobToBase64(wavBlob);

            const fileName = `${title.replace(/[^a-zA-Z0-9]/g, '_')}-${Date.now()}.wav`;
            const payload = { 
                title, 
                category, 
                header_type: "AUDIO", 
                header_file_name: fileName, 
                header_file_data: `data:audio/wav;base64,${wavBase64}` 
            };

            const response = await fetch('https://web.waflow.in/api/method/frappe_whatsapp.canned_messages.create_new_whatsapp_media', {
                method: 'POST', 
                headers: { 
                    'Authorization': 'token 3addeebe5506fc4:b2d0ffcdf8744e4', 
                    'Content-Type': 'application/json' 
                }, 
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const serverMessage = errorData._server_messages ? JSON.parse(errorData._server_messages)[0] : `Server responded with status ${response.status}`;
                const finalMessage = typeof serverMessage === 'object' ? serverMessage.message : serverMessage;
                throw new Error(finalMessage);
            }

            setSaveSuccess(true);
            setTimeout(() => {
                onClose();
                // Reset state for next time
                setSaveSuccess(false);
                setTitle('');
                setCategory('Narration');
            }, 1500);

        } catch (e) {
            setError((e as Error).message || "An unknown error occurred.");
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[102] bg-black/60 backdrop-blur-sm flex items-center justify-center animate-fade-in" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md m-4" onClick={e => e.stopPropagation()}>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Save Narration to Media Library</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Give this generated audio file a title and category to save it for future use.</p>
                <div className="mt-4 space-y-4">
                     <div>
                        <label htmlFor="save-audio-title-input" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Title*</label>
                        <input id="save-audio-title-input" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Intro Narration" className="mt-1 w-full bg-slate-100 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                    </div>
                     <div>
                        <label htmlFor="save-audio-category-input" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Category</label>
                        <input id="save-audio-category-input" type="text" value={category} readOnly className="mt-1 w-full bg-slate-200 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none cursor-not-allowed" />
                    </div>
                </div>
                {error && <p className="mt-2 text-red-500 text-sm bg-red-100 dark:bg-red-900/50 p-2 rounded-md">{error}</p>}
                <div className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold">Cancel</button>
                    <button onClick={handleSave} disabled={isLoading || !title.trim() || saveSuccess} className={`px-4 py-2 rounded-lg text-white font-semibold transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed min-w-[120px] ${saveSuccess ? 'bg-green-500' : 'bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400'}`}>
                        {isLoading ? <SparklesIcon className="w-5 h-5 animate-spin" /> : saveSuccess ? <CheckCircleIcon className="w-5 h-5" /> : <SaveIcon className="w-5 h-5" />}
                        {isLoading ? 'Saving...' : saveSuccess ? 'Saved!' : 'Save'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SaveAudioModal;
