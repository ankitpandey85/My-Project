import React from 'react';
import { SceneData } from '../../data/sceneData';
import { SparklesIcon } from '../icons/SparklesIcon';
import { EyeIcon } from '../icons/EyeIcon';
import { EditIcon } from '../icons/EditIcon';
import { DuplicateIcon } from '../icons/DuplicateIcon';
import { ExclamationIcon } from '../icons/ExclamationIcon';

interface SceneError {
  uniqueId: string;
  errors: string[];
}

interface TimelinePanelProps {
  scenes: SceneData[];
  sceneErrors: SceneError[];
  isLoadingTemplate: boolean;
  dropIndex: number | null;
  dragItem: React.MutableRefObject<number | null>;
  dragOverItem: React.MutableRefObject<number | null>;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  setDropIndex: (index: number | null) => void;
  onRemove: (uniqueId: string) => void;
  onDuplicate: (index: number) => void;
  onEdit: (scene: SceneData, index: number) => void;
  onPreview: (scene: SceneData) => void;
}

const TimelinePanel: React.FC<TimelinePanelProps> = ({
  scenes,
  sceneErrors,
  isLoadingTemplate,
  dropIndex,
  dragItem,
  dragOverItem,
  onDrop,
  setDropIndex,
  onRemove,
  onDuplicate,
  onEdit,
  onPreview,
}) => {
  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-800 rounded-lg shadow p-4 min-h-[16rem]">
      <h2 className="text-lg font-bold mb-4 border-b border-slate-200 dark:border-slate-700 pb-2 flex items-center gap-2">
        <span>Timeline</span>
        <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-mono px-2 py-0.5 rounded-full">
          {scenes.length}
        </span>
      </h2>
      <div
        onDrop={onDrop}
        onDragOver={e => e.preventDefault()}
        onDragLeave={() => setDropIndex(null)}
        className="flex-1 bg-slate-100 dark:bg-slate-800/50 rounded-lg p-4 overflow-y-auto flex flex-wrap items-start content-start gap-3 border-2 border-dashed border-slate-300 dark:border-slate-600"
      >
        {isLoadingTemplate ? (
          <div className="w-full h-full flex items-center justify-center text-slate-500">
            <SparklesIcon className="w-8 h-8 animate-spin text-violet-500" />
            <span className="ml-2">Loading Template...</span>
          </div>
        ) : scenes.length === 0 ? (
          <div className="w-full h-full flex items-center justify-center text-slate-500"
            onDragOver={e => {
              e.preventDefault();
              const dropPos = 0;
              if (dropIndex !== dropPos) {
                dragOverItem.current = dropPos;
                setDropIndex(dropPos);
              }
            }}
          >
            Drag scenes here to build your video
          </div>
        ) : (
          <>
            {scenes.map((scene, index) => {
              const isBeingDragged = dragItem.current === index;
              const errorInfo = sceneErrors.find(err => err.uniqueId === (scene as any).uniqueId);
              const hasError = !!errorInfo;

              return (
                <React.Fragment key={(scene as any).uniqueId}>
                  {dropIndex === index && (
                    <div className="w-[2rem] h-[8.75rem] rounded-md bg-violet-200/50 dark:bg-violet-900/50 border-2 border-dashed border-violet-500 flex-shrink-0" />
                  )}
                  <div
                    draggable
                    onDragStart={(e) => {
                      dragItem.current = index;
                      e.dataTransfer.setData("source", "timeline");
                    }}
                    onDragEnd={() => {
                      dragItem.current = null;
                      dragOverItem.current = null;
                      setDropIndex(null);
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const target = e.currentTarget as HTMLDivElement;
                      const rect = target.getBoundingClientRect();
                      const isAfter = e.clientX > rect.left + rect.width / 2;
                      const newDropIndex = isAfter ? index + 1 : index;

                      if (dropIndex !== newDropIndex) {
                        setDropIndex(newDropIndex);
                        dragOverItem.current = newDropIndex;
                      }
                    }}
                    className={`relative w-full sm:w-[12.5rem] h-auto sm:h-[8.75rem] bg-white dark:bg-slate-700 rounded-md p-2 flex flex-col justify-between shadow cursor-grab active:cursor-grabbing flex-shrink-0 transition-opacity ${isBeingDragged ? 'opacity-30' : 'opacity-100'} ${hasError ? 'border-2 border-red-500' : ''}`}
                  >
                    <div>
                      <p className="font-semibold text-sm pr-5">{scene.navTitle || scene.component}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">{scene.narration}</p>
                    </div>
                    <div className="flex justify-end gap-2 items-center mt-2">
                      <button title="Preview Scene" onClick={() => onPreview(scene)} className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 shadow"><EyeIcon className="w-4 h-4" /></button>
                      <button title="Edit Scene" onClick={() => onEdit(scene, index)} className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 shadow"><EditIcon className="w-4 h-4" /></button>
                      <button title="Duplicate Scene" onClick={() => onDuplicate(index)} className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center hover:bg-yellow-600 shadow"><DuplicateIcon className="w-4 h-4" /></button>
                      <button onClick={() => onRemove((scene as any).uniqueId)} className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 shadow" aria-label="Remove scene"><span className="text-lg font-bold leading-none -mt-0.5">&times;</span></button>
                    </div>
                    {hasError && <div className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center shadow" title={errorInfo.errors.join('\n')}><ExclamationIcon className="w-3 h-3" /></div>}
                  </div>
                </React.Fragment>
              );
            })}
            {dropIndex === scenes.length && <div className="w-[2rem] h-[8.75rem] rounded-md bg-violet-200/50 dark:bg-violet-900/50 border-2 border-dashed border-violet-500 flex-shrink-0" />}
            <div className="flex-grow h-[8.75rem]" onDragOver={e => { e.preventDefault(); e.stopPropagation(); const dropPos = scenes.length; if (dropIndex !== dropPos) { dragOverItem.current = dropPos; setDropIndex(dropPos); }}} />
          </>
        )}
      </div>
    </div>
  );
};

export default TimelinePanel;
