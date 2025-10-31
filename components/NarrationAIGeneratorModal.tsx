
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { SparklesIcon } from './icons/SparklesIcon';

interface NarrationAIGeneratorModalProps {
    isOpen: boolean;
    onClose: () => void;
    onApply: (narration: string) => void;
}

const NarrationAIGeneratorModal: React.FC<NarrationAIGeneratorModalProps> = ({ isOpen, onClose, onApply }) => {
    const [prompt, setPrompt] = useState('');
    const [generatedNarration, setGeneratedNarration] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setError(null);
        try {
            const fullPrompt = `Generate a concise and professional narration script for a presentation scene. The topic is: "${prompt}". The output should be only the narration text, without any labels or quotes.`;
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: fullPrompt
            });
            setGeneratedNarration(response.text.trim());
        } catch (e) {
            setError('Failed to generate narration. Please try again.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[102] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg p-6" onClick={e => e.stopPropagation()}>
                <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-slate-100">Generate Narration with AI</h3>
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Describe the topic for the narration</label>
                        <textarea
                            value={prompt}
                            onChange={e => setPrompt(e.target.value)}
                            rows={2}
                            placeholder="e.g., The benefits of automating customer support"
                            className="mt-1 w-full bg-slate-100 dark:bg-slate-700 p-2 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-1 focus:ring-violet-500 focus:outline-none"
                        />
                    </div>
                    <button onClick={handleGenerate} disabled={isLoading || !prompt.trim()} className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 disabled:bg-emerald-300">
                        {isLoading ? <SparklesIcon className="w-5 h-5 animate-spin" /> : <SparklesIcon className="w-5 h-5" />}
                        {isLoading ? 'Generating...' : 'Generate'}
                    </button>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <div>
                        <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Generated Narration</label>
                        <textarea
                            value={generatedNarration}
                            onChange={e => setGeneratedNarration(e.target.value)}
                            rows={4}
                            className="mt-1 w-full bg-slate-100 dark:bg-slate-700 p-2 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-1 focus:ring-violet-500 focus:outline-none"
                        />
                    </div>
                </div>
                <div className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-600 font-semibold">Cancel</button>
                    <button onClick={() => onApply(generatedNarration)} disabled={!generatedNarration.trim()} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold disabled:bg-violet-300">Apply Narration</button>
                </div>
            </div>
        </div>
    );
};

export default NarrationAIGeneratorModal;
