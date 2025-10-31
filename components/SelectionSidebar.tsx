
import React, { useRef, useState } from 'react';
import { SceneData } from '../data/sceneData';
import { FilmIcon } from './icons/FilmIcon';
import { MenuIcon } from './icons/MenuIcon';
import { TrashIcon } from './icons/TrashIcon';

interface SelectionSidebarProps {
    scenes: (SceneData & { uniqueId: string })[];
    setSelectedScenes: React.Dispatch<React.SetStateAction<(SceneData & { uniqueId: string })[]>>;
    onRemove: (scene: SceneData & { uniqueId: string }) => void;
    onCreate: () => void;
    onCancel: () => void;
}

const SelectionSidebar: React.FC<SelectionSidebarProps> = ({ scenes, setSelectedScenes, onRemove, onCreate, onCancel }) => {
    const dragItem = useRef<number | null>(null);
    const dragOverItem = useRef<number | null>(null);
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        dragItem.current = index;
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        dragOverItem.current = index;
    };

    const handleDragEnd = () => {
        if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
            const newScenes = [...scenes];
            const draggedItemContent = newScenes.splice(dragItem.current, 1)[0];
            newScenes.splice(dragOverItem.current, 0, draggedItemContent);
            setSelectedScenes(newScenes);
        }
        dragItem.current = null;
        dragOverItem.current = null;
        setDraggedIndex(null);
    };

    return (
        <aside className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-800 shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-700 animate-slide-in z-30">
            <style>{`
                @keyframes slideInFromRight {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in {
                    animation: slideInFromRight 0.4s cubic-bezier(0.2, 1, 0.3, 1) forwards;
                }
            `}</style>
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Selected Scenes ({scenes.length})</h3>
            </div>
            <div className="flex-grow overflow-y-auto p-4 space-y-2">
                {scenes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4">
                           <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </div>
                        <p className="font-semibold">No scenes selected</p>
                        <p className="text-sm">Click on scenes in the library to add them to your video.</p>
                    </div>
                ) : (
                    scenes.map((scene, index) => (
                        <div
                            key={scene.uniqueId}
                            draggable
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragEnter={(e) => handleDragEnter(e, index)}
                            onDragEnd={handleDragEnd}
                            onDragOver={(e) => e.preventDefault()}
                            className={`flex items-center justify-between p-2 rounded-md bg-slate-100 dark:bg-slate-700 cursor-grab active:cursor-grabbing transition-opacity ${draggedIndex === index ? 'opacity-50' : ''}`}
                        >
                            <div className="flex items-center gap-2 overflow-hidden">
                                <MenuIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                <p className="text-sm font-medium truncate text-slate-700 dark:text-slate-200">{scene.navTitle || scene.component}</p>
                            </div>
                            <button onClick={() => onRemove(scene)} className="w-6 h-6 flex-shrink-0 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900" aria-label={`Remove ${scene.navTitle || scene.component}`}>
                                <TrashIcon className="w-4 h-4"/>
                            </button>
                        </div>
                    ))
                )}
            </div>
            <div className="p-4 mt-auto border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                <button
                    onClick={onCreate}
                    disabled={scenes.length === 0}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors disabled:bg-violet-300 disabled:cursor-not-allowed"
                >
                    <FilmIcon className="w-5 h-5" />
                    Create Video ({scenes.length})
                </button>
                <button
                    onClick={onCancel}
                    className="w-full mt-2 px-4 py-2 text-center text-sm text-slate-600 dark:text-slate-300 hover:underline"
                >
                    Cancel Selection
                </button>
            </div>
        </aside>
    );
};

export default SelectionSidebar;
