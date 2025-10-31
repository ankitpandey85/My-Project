import React, { useState } from 'react';
import { SaveIcon } from './icons/SaveIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface SaveSceneModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (title: string) => Promise<void>;
}

const SaveSceneModal: React.FC<SaveSceneModalProps> = ({ isOpen, onClose, onSave }) => {
    const [title, setTitle] = useState('');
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
            await onSave(title);
            setSaveSuccess(true);
            setTimeout(() => {
                onClose();
                // Reset state for next time
                setSaveSuccess(false);
                setTitle('');
            }, 1500);
        } catch (e) {
            setError((e as Error).message || "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div
                className="bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Save Scene to Library</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                </header>
                <main className="space-y-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Give your new scene a title. It will be added to the main Scene Library.</p>
                    <div>
                        <label htmlFor="scene-title-input" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Scene Title*</label>
                        <input 
                            id="scene-title-input"
                            name="title" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            placeholder="e.g., Hero Section for Healthcare"
                            className="mt-1 w-full bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                    </div>
                    {error && <p className="text-red-500 text-sm text-center bg-red-100 dark:bg-red-900/50 p-3 rounded-lg">{error}</p>}
                </main>
                <footer className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600">Cancel</button>
                    <button onClick={handleSave} disabled={isLoading || !title.trim() || saveSuccess} className={`px-4 py-2 rounded-lg text-white font-semibold transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed min-w-[120px] ${saveSuccess ? 'bg-green-500' : 'bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400'}`}>
                        {isLoading ? <SparklesIcon className="w-5 h-5 animate-spin" /> : saveSuccess ? <CheckCircleIcon className="w-5 h-5" /> : <SaveIcon className="w-5 h-5" />}
                        {isLoading ? 'Saving...' : saveSuccess ? 'Saved!' : 'Save'}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default SaveSceneModal;