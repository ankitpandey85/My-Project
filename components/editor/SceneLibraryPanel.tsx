import React from 'react';
import { SceneData } from '../../data/sceneData';
import { PlusIcon } from '../icons/PlusIcon';

interface SceneLibraryPanelProps {
  scenes: SceneData[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, id: string) => void;
  onAddSceneClick: () => void;
}

const SceneLibraryPanel: React.FC<SceneLibraryPanelProps> = ({
  scenes,
  searchQuery,
  onSearchChange,
  onDragStart,
  onAddSceneClick
}) => {
  return (
    <div className="w-full lg:w-72 flex-shrink-0 bg-white dark:bg-slate-800 rounded-lg shadow p-4 flex flex-col h-64 lg:h-full">
      <h2 className="text-lg font-bold mb-2 border-b border-slate-200 dark:border-slate-700 pb-2 flex-shrink-0 flex items-center gap-2">
        <span>Scene Library</span>
        <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-mono px-2 py-0.5 rounded-full">
          {scenes.length}
        </span>
      </h2>
      <div className="mb-3 relative flex-shrink-0">
        <input
          type="text"
          placeholder="Search scenes..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md pl-8 pr-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          aria-label="Search scene library"
        />
        <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </div>
      <div className="overflow-y-auto space-y-3 scrollbar-hide flex-grow">
        {scenes.map(scene => (
          <div key={scene.id} draggable onDragStart={(e) => onDragStart(e, scene.id)} className="p-2 border border-slate-200 dark:border-slate-700 rounded-md cursor-grab active:cursor-grabbing hover:bg-slate-50 dark:hover:bg-slate-700/50">
            <p className="font-semibold text-sm">{scene.navTitle || scene.component}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{scene.narration}</p>
          </div>
        ))}
      </div>
      <div className="pt-3 mt-auto flex-shrink-0">
        <button
          onClick={onAddSceneClick}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          Add New Scene
        </button>
      </div>
    </div>
  );
};

export default SceneLibraryPanel;
