
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { LayersIcon } from './icons/LayersIcon';
import { EditIcon } from './icons/EditIcon';

interface VideoCreationChoiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerateWithAI: () => void;
    onUseTemplate: () => void;
    onStartFromScratch: () => void;
}

const ChoiceButton: React.FC<{
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick: () => void;
}> = ({ icon, title, description, onClick }) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center p-4 rounded-lg bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-left focus:outline-none focus:ring-2 focus:ring-violet-500"
    >
        <div className="p-3 bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 rounded-lg mr-4">
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
        </div>
    </button>
);

const VideoCreationChoiceModal: React.FC<VideoCreationChoiceModalProps> = ({
    isOpen,
    onClose,
    onGenerateWithAI,
    onUseTemplate,
    onStartFromScratch
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div
                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-lg w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">How would you like to start?</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close dialog">&times;</button>
                </header>

                <main className="space-y-4">
                    <ChoiceButton
                        icon={<SparklesIcon className="w-6 h-6" />}
                        title="Generate with AI"
                        description="Describe your video, and let AI create the scenes for you."
                        onClick={onGenerateWithAI}
                    />
                    <ChoiceButton
                        icon={<LayersIcon className="w-6 h-6" />}
                        title="Use a Template"
                        description="Start with a pre-built presentation from our library."
                        onClick={onUseTemplate}
                    />
                    <ChoiceButton
                        icon={<EditIcon className="w-6 h-6" />}
                        title="Start from Scratch"
                        description="Begin with a blank timeline and build your own story."
                        onClick={onStartFromScratch}
                    />
                </main>
            </div>
        </div>
    );
};

export default VideoCreationChoiceModal;
