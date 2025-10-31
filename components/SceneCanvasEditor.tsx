
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SceneData } from '../data/sceneData';
import Scene_Canvas, { CanvasObject } from './scenes/Scene_Canvas';
import PropertiesPanel from './PropertiesPanel';
import { HeadingIcon } from './icons/HeadingIcon';
import { SubheadingIcon } from './icons/SubheadingIcon';
import { ParagraphIcon } from './icons/ParagraphIcon';
import { ListUlIcon } from './icons/ListUlIcon';
import { ListOlIcon } from './icons/ListOlIcon';
import { ImageIcon } from './icons/ImageIcon';
import { VideoIcon } from './icons/VideoIcon';
import { StarIcon } from './icons/StarIcon';
import { useSettings } from '../context/SettingsContext';
import { convertSceneToCanvas } from '../utils/sceneConverter';
// FIX: Removed .tsx extension to resolve "is not a module" error.
import ScenePreviewModal from './ScenePreviewModal';
import { EyeIcon } from './icons/EyeIcon';
import { FilePlusIcon } from './icons/FilePlusIcon';
import { DesktopIcon } from './icons/DesktopIcon';
import { TabletIcon } from './icons/TabletIcon';
import { MobileIcon } from './icons/MobileIcon';
import { TrashIcon } from './icons/TrashIcon';
import { UndoIcon } from './icons/UndoIcon';
import { RedoIcon } from './icons/RedoIcon';
import { MenuIcon } from './icons/MenuIcon';
import { XIcon } from './icons/XIcon';

interface SceneCanvasEditorProps {
    scene: SceneData;
    onSave: (updatedScene: SceneData) => void;
    onBack: () => void;
}

const ToolbarButton: React.FC<{ children: React.ReactNode; onClick: () => void; label: string; }> = ({ children, onClick, label }) => (
    <button onClick={onClick} title={label} className="flex items-center justify-start gap-2 p-2 w-full rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300">
        {children}
        <span className="text-sm font-semibold">{label}</span>
    </button>
);

type HandlePosition = 'tl' | 'tr' | 'bl' | 'br';

const positionClasses: Record<HandlePosition, string> = {
  tl: 'top-0 left-0 cursor-nwse-resize',
  tr: 'top-0 right-0 cursor-nesw-resize',
  bl: 'bottom-0 left-0 cursor-nesw-resize',
  br: 'bottom-0 right-0 cursor-nwse-resize',
};

const ResizeHandle: React.FC<{
  position: HandlePosition;
  onMouseDown: (event: React.MouseEvent) => void;
}> = ({ position, onMouseDown }) => {
  return (
    <div
      onMouseDown={onMouseDown}
      className={`absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-violet-600 border-2 border-white rounded-full ${positionClasses[position]}`}
      style={{ zIndex: 1002 }}
    />
  );
};


const SceneCanvasEditor: React.FC<SceneCanvasEditorProps> = ({ scene, onSave, onBack }) => {
    const [history, setHistory] = useState<CanvasObject[][]>([[]]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const [tempObjects, setTempObjects] = useState<CanvasObject[] | null>(null);
    
    const objectsFromHistory = history[historyIndex];
    const objects = tempObjects || objectsFromHistory;

    const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
    const [isPropertiesPanelOpen, setIsPropertiesPanelOpen] = useState(false);
    const [isToolbarOpen, setIsToolbarOpen] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [isNewScene, setIsNewScene] = useState(false);
    const [viewType, setViewType] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
    const [clipboard, setClipboard] = useState<CanvasObject | null>(null);
    
    const [dragInfo, setDragInfo] = useState<{
        objectId: string;
        startX: number;
        startY: number;
        startObjectX: number;
        startObjectY: number;
    } | null>(null);

    const [resizeInfo, setResizeInfo] = useState<{
        objectId: string;
        handle: 'tl' | 'tr' | 'bl' | 'br';
        startX: number;
        startY: number;
        startObject: CanvasObject;
    } | null>(null);

    const { state: settingsState } = useSettings();
    const { theme } = settingsState;
    const canvasViewportRef = useRef<HTMLDivElement | null>(null);

    const setObjects = useCallback((updater: CanvasObject[] | ((prev: CanvasObject[]) => CanvasObject[])) => {
        setHistory(currentHistory => {
            const currentObjects = currentHistory[historyIndex];
            const newObjects = typeof updater === 'function' ? updater(currentObjects) : updater;

            if (JSON.stringify(newObjects) === JSON.stringify(currentObjects)) {
                return currentHistory;
            }

            const newHistorySlice = currentHistory.slice(0, historyIndex + 1);
            const newFullHistory = [...newHistorySlice, newObjects];
            setHistoryIndex(newFullHistory.length - 1);
            return newFullHistory;
        });
    }, [historyIndex]);

    const canUndo = historyIndex > 0;
    const canRedo = historyIndex < history.length - 1;

    const handleUndo = useCallback(() => {
        if (canUndo) {
            setHistoryIndex(prevIndex => prevIndex - 1);
        }
    }, [canUndo]);

    const handleRedo = useCallback(() => {
        if (canRedo) {
            // FIX: Redo should go forward in history, so it's +1
            setHistoryIndex(prevIndex => prevIndex + 1);
        }
    }, [canRedo]);

    useEffect(() => {
        let initialObjects: CanvasObject[];
        if (scene.component === 'Scene_Canvas' && scene.data?.objects) {
            initialObjects = scene.data.objects;
        } else {
            initialObjects = convertSceneToCanvas(scene);
        }
        setHistory([initialObjects]);
        setHistoryIndex(0);
        setIsNewScene(false); // Reset when a new scene is loaded
    }, [scene]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
                return;
            }

            const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
            const isCtrlOrCmd = isMac ? e.metaKey : e.ctrlKey;

            if (isCtrlOrCmd && e.key.toLowerCase() === 'z') {
                e.preventDefault();
                if (e.shiftKey) {
                    handleRedo();
                } else {
                    handleUndo();
                }
                return;
            }

            if (isCtrlOrCmd && e.key.toLowerCase() === 'c') {
                if (selectedObjectId) {
                    e.preventDefault();
                    const objectToCopy = objects.find(obj => obj.id === selectedObjectId);
                    if (objectToCopy) {
                        setClipboard(objectToCopy);
                    }
                }
            }

            if (isCtrlOrCmd && e.key.toLowerCase() === 'v') {
                if (clipboard) {
                    e.preventDefault();
                    setObjects(prev => {
                        const newObject: CanvasObject = {
                            ...clipboard,
                            id: `${clipboard.type}-${Date.now()}`,
                            x: clipboard.x + 2,
                            y: clipboard.y + 2,
                            zIndex: Math.max(0, ...prev.map(o => o.zIndex).filter(z => typeof z === 'number')) + 1,
                        };
                        setSelectedObjectId(newObject.id);
                        return [...prev, newObject];
                    });
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedObjectId, objects, clipboard, handleUndo, handleRedo, setObjects]);

    const handleUpdateObject = (id: string, updates: Partial<CanvasObject>) => {
        setObjects(prev => prev.map(obj => obj.id === id ? { ...obj, ...updates } : obj));
    };

    const handleDeleteObject = (id: string) => {
        setObjects(prev => prev.filter(obj => obj.id !== id));
        setSelectedObjectId(null);
        setIsPropertiesPanelOpen(false);
    };
    
    const findAvailablePosition = (
        newObjWidth: number,
        newObjHeight: number,
        startY: number,
        existingObjects: CanvasObject[]
    ): { x: number; y: number } => {
        const x = (100 - newObjWidth) / 2;
        let candidateY = startY;
        let attempts = 0;
        const MAX_ATTEMPTS = 40;
        let triedFromTop = false;

        while (attempts < MAX_ATTEMPTS) {
            const candidateRect = { x, y: candidateY, width: newObjWidth, height: newObjHeight };
            
            const hasCollision = existingObjects.some(obj => {
                const objRect = { x: obj.x, y: obj.y, width: obj.width, height: obj.height };
                return (
                    candidateRect.x < objRect.x + objRect.width &&
                    candidateRect.x + candidateRect.width > objRect.x &&
                    candidateRect.y < objRect.y + objRect.height &&
                    candidateRect.y + candidateRect.height > objRect.y
                );
            });

            if (!hasCollision) {
                return { x, y: candidateY }; // Found a spot!
            }

            candidateY += 5; // Move down

            if (candidateY + newObjHeight > 100 && !triedFromTop) {
                candidateY = 5;
                triedFromTop = true;
            }
            
            attempts++;
        }
        return { x, y: Math.max(0, Math.min(candidateY, 100 - newObjHeight)) };
    };

    const handleAddObject = (type: CanvasObject['type'], defaultOptions: Partial<CanvasObject> = {}) => {
        let baseProperties: Partial<CanvasObject> = {
            width: 40,
            height: 10,
            color: theme === 'dark' ? '#FFFFFF' : '#111827',
        };

        switch (type) {
            case 'text':
                baseProperties = { ...baseProperties, content: 'New Text', fontSize: 1.5, height: 15, width: 50 };
                break;
            case 'image':
                baseProperties = { ...baseProperties, src: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', height: 30, width: 45 };
                break;
            case 'video':
                baseProperties = { ...baseProperties, src: 'https://videos.pexels.com/video-files/3209828/3209828-sd_640_360_30fps.mp4', height: 30, width: 45 };
                break;
            case 'icon':
                baseProperties = { ...baseProperties, iconName: 'StarIcon', height: 15, width: 15, color: theme === 'dark' ? '#FFFFFF' : '#000000' };
                break;
        }

        const options = { ...baseProperties, ...defaultOptions };

        let initialY = 20; // Default for images/videos/icons
        if (options.content === 'Heading') initialY = 15;
        else if (options.content === 'Subheading') initialY = 25;
        else if (options.content?.includes('paragraph')) initialY = 35;
        else if (options.content?.includes('item')) initialY = 40;
        
        const { x, y } = findAvailablePosition(options.width!, options.height!, initialY, objects);
        const { width, height, ...restOfOptions } = options;
        const newObject: CanvasObject = {
            id: `${type}-${Date.now()}`,
            type,
            x,
            y,
            width: width!,
            height: height!,
            zIndex: Math.max(0, ...objects.map(o => o.zIndex).filter(z => typeof z === 'number')) + 1,
            ...restOfOptions,
        };
        
        setObjects(prev => [...prev, newObject]);
        setSelectedObjectId(newObject.id);
        setIsPropertiesPanelOpen(true);
    };
    
    const handleNewScene = () => {
        if (window.confirm("Are you sure you want to create a new scene? Any unsaved changes on the current canvas will be lost.")) {
            setHistory([[]]);
            setHistoryIndex(0);
            setSelectedObjectId(null);
            setIsNewScene(true);
        }
    };

    const handleSave = () => {
        let updatedScene: SceneData;
        const currentObjects = history[historyIndex];
        if (isNewScene) {
            updatedScene = {
                id: `canvas-${Date.now()}`,
                component: 'Scene_Canvas',
                data: { objects: currentObjects },
                narration: 'A new custom scene created in the canvas editor.',
                navTitle: 'Custom Scene',
                gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            };
        } else {
            updatedScene = {
                ...scene,
                component: 'Scene_Canvas', // Convert the edited scene to a canvas scene
                data: { objects: currentObjects },
            };
        }
        onSave(updatedScene);
    };
    
    const handleDragStart = (e: React.MouseEvent, obj: CanvasObject) => {
        e.preventDefault();
        e.stopPropagation();
        setDragInfo({
            objectId: obj.id,
            startX: e.clientX,
            startY: e.clientY,
            startObjectX: obj.x,
            startObjectY: obj.y,
        });
    };

    const handleResizeStart = (
        event: React.MouseEvent,
        objectId: string,
        handle: 'tl' | 'tr' | 'bl' | 'br'
    ) => {
        event.preventDefault();
        event.stopPropagation();
        const startObject = objects.find(o => o.id === objectId);
        if (!startObject) return;
        setResizeInfo({
            objectId,
            handle,
            startX: event.clientX,
            startY: event.clientY,
            startObject,
        });
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!canvasViewportRef.current) return;
            const canvasRect = canvasViewportRef.current.getBoundingClientRect();

            const baseObjects = history[historyIndex];

            if (dragInfo) {
                const dx = e.clientX - dragInfo.startX;
                const dy = e.clientY - dragInfo.startY;
                const dxPercent = (dx / canvasRect.width) * 100;
                const dyPercent = (dy / canvasRect.height) * 100;
                const newX = dragInfo.startObjectX + dxPercent;
                const newY = dragInfo.startObjectY + dyPercent;
                setTempObjects(baseObjects.map(obj => obj.id === dragInfo.objectId ? { ...obj, x: newX, y: newY } : obj));
            }

            if (resizeInfo) {
                const dx = e.clientX - resizeInfo.startX;
                const dy = e.clientY - resizeInfo.startY;
                const dxPercent = (dx / canvasRect.width) * 100;
                const dyPercent = (dy / canvasRect.height) * 100;
                const { startObject, handle } = resizeInfo;
                let { x, y, width, height } = startObject;

                switch (handle) {
                    case 'br': width = Math.max(2, startObject.width + dxPercent); height = Math.max(2, startObject.height + dyPercent); break;
                    case 'bl': width = Math.max(2, startObject.width - dxPercent); height = Math.max(2, startObject.height + dyPercent); x = startObject.x + dxPercent; break;
                    case 'tr': width = Math.max(2, startObject.width + dxPercent); height = Math.max(2, startObject.height - dyPercent); y = startObject.y + dyPercent; break;
                    case 'tl': width = Math.max(2, startObject.width - dxPercent); height = Math.max(2, startObject.height - dyPercent); x = startObject.x + dxPercent; y = startObject.y + dyPercent; break;
                }
                
                if (width < 2) { x = startObject.x + startObject.width - 2; width = 2; }
                if (height < 2) { y = startObject.y + startObject.height - 2; height = 2; }
                
                setTempObjects(baseObjects.map(obj => obj.id === resizeInfo.objectId ? { ...obj, x, y, width, height } : obj));
            }
        };

        const handleMouseUp = () => {
            if (dragInfo || resizeInfo) {
                setTempObjects(currentTempObjects => {
                    if (currentTempObjects) {
                        setObjects(currentTempObjects);
                    }
                    return null;
                });
            }
            setDragInfo(null);
            setResizeInfo(null);
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [dragInfo, resizeInfo, history, historyIndex, setObjects]);

    const selectedObject = objects.find(obj => obj.id === selectedObjectId) || null;

    const previewScene: SceneData = {
      ...scene,
      id: 'preview-' + scene.id,
      component: 'Scene_Canvas',
      data: { objects },
      gradient: scene.gradient || 'bg-slate-100 dark:bg-slate-900',
    };

    return (
        <>
            <div className="h-full w-full flex flex-col bg-slate-200 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200">
                <header className="flex-shrink-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 p-2 flex items-center justify-between shadow-sm">
                    <button onClick={onBack} className="flex items-center gap-2 px-3 py-1.5 rounded-md font-semibold hover:bg-slate-200 dark:hover:bg-slate-700">
                         &larr; Back
                    </button>
                    <div className="flex items-center gap-4">
                        <h1 className="text-md font-bold hidden sm:block">Canvas Editor</h1>
                         <div className="flex items-center gap-1 p-1 rounded-full bg-slate-200 dark:bg-slate-700">
                            <button onClick={handleUndo} disabled={!canUndo} className="p-2 rounded-full transition-colors hover:bg-white/50 dark:hover:bg-slate-600/50 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Undo" title="Undo (Cmd+Z)">
                                <UndoIcon className="w-5 h-5" />
                            </button>
                            <button onClick={handleRedo} disabled={!canRedo} className="p-2 rounded-full transition-colors hover:bg-white/50 dark:hover:bg-slate-600/50 disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Redo" title="Redo (Cmd+Shift+Z)">
                                <RedoIcon className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex items-center gap-1 p-1 rounded-full bg-slate-200 dark:bg-slate-700">
                            <button onClick={() => setViewType('desktop')} className={`p-2 rounded-full transition-colors ${viewType === 'desktop' ? 'bg-white dark:bg-slate-600' : 'hover:bg-white/50 dark:hover:bg-slate-600/50'}`} aria-label="Desktop view" title="Desktop View"><DesktopIcon className="w-5 h-5" /></button>
                            <button onClick={() => setViewType('tablet')} className={`p-2 rounded-full transition-colors ${viewType === 'tablet' ? 'bg-white dark:bg-slate-600' : 'hover:bg-white/50 dark:hover:bg-slate-600/50'}`} aria-label="Tablet view" title="Tablet View"><TabletIcon className="w-5 h-5" /></button>
                            <button onClick={() => setViewType('mobile')} className={`p-2 rounded-full transition-colors ${viewType === 'mobile' ? 'bg-white dark:bg-slate-600' : 'hover:bg-white/50 dark:hover:bg-slate-600/50'}`} aria-label="Mobile view" title="Mobile View"><MobileIcon className="w-5 h-5" /></button>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setIsPreviewOpen(true)} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-200 dark:bg-slate-700 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600">
                            <EyeIcon className="w-5 h-5" />
                            <span className="hidden md:inline">Preview</span>
                        </button>
                        <button onClick={handleSave} className="px-5 py-1.5 rounded-md bg-violet-600 text-white font-semibold hover:bg-violet-700">
                            Save
                        </button>
                    </div>
                </header>
                <div className="flex-1 flex overflow-hidden">
                    {/* Toolbar */}
                    <div className="w-52 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-2 flex flex-col gap-1">
                        <ToolbarButton onClick={handleNewScene} label="New Scene">
                           <FilePlusIcon className="w-5 h-5" />
                        </ToolbarButton>
                        <div className="border-b border-slate-200 dark:border-slate-700 my-2"></div>
                        <ToolbarButton onClick={() => handleAddObject('text', { content: 'Heading', fontSize: 3.5, fontWeight: '700', height: 12 })} label="Heading"><HeadingIcon className="w-5 h-5" /></ToolbarButton>
                        <ToolbarButton onClick={() => handleAddObject('text', { content: 'Subheading', fontSize: 2.5, fontWeight: '700', height: 10 })} label="Subheading"><SubheadingIcon className="w-5 h-5" /></ToolbarButton>
                        <ToolbarButton onClick={() => handleAddObject('text', { content: 'This is a paragraph of body text. You can edit it by double-clicking.', fontSize: 1.5, height: 15, width: 50 })} label="Paragraph"><ParagraphIcon className="w-5 h-5" /></ToolbarButton>
                        <ToolbarButton onClick={() => handleAddObject('text', { content: '• First item<br/>• Second item', fontSize: 1.5, height: 12, width: 40 })} label="Bullet List"><ListUlIcon className="w-5 h-5" /></ToolbarButton>
                        <ToolbarButton onClick={() => handleAddObject('text', { content: '1. First item<br/>2. Second item', fontSize: 1.5, height: 12, width: 40 })} label="Numbered List"><ListOlIcon className="w-5 h-5" /></ToolbarButton>
                        <div className="border-b border-slate-200 dark:border-slate-700 my-2"></div>
                        <ToolbarButton onClick={() => handleAddObject('image')} label="Image"><ImageIcon className="w-5 h-5" /></ToolbarButton>
                        <ToolbarButton onClick={() => handleAddObject('video')} label="Video"><VideoIcon className="w-5 h-5" /></ToolbarButton>
                        <ToolbarButton onClick={() => handleAddObject('icon')} label="Icon"><StarIcon className="w-5 h-5" /></ToolbarButton>
                    </div>

                    {/* Canvas */}
                    <main className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-slate-200/50 dark:bg-slate-900/50" onClick={() => { setSelectedObjectId(null); setIsPropertiesPanelOpen(false); }}>
                         <div
                            ref={canvasViewportRef}
                            className={`relative shadow-lg transition-all duration-300 ease-in-out flex-shrink-0
                                ${viewType === 'desktop' ? 'w-full aspect-video rounded-md bg-white dark:bg-slate-800' : ''}
                                ${viewType === 'tablet' ? 'w-[450px] h-[600px] rounded-2xl border-8 border-slate-700 dark:border-slate-600 bg-white dark:bg-slate-800' : ''}
                                ${viewType === 'mobile' ? 'w-[300px] h-[533px] rounded-[2rem] border-8 border-slate-700 dark:border-slate-600 bg-white dark:bg-slate-800' : ''}
                            `}
                        >
                            <div className={`w-full h-full overflow-hidden relative ${viewType === 'tablet' ? 'rounded-lg' : ''} ${viewType === 'mobile' ? 'rounded-[1.5rem]' : ''}`}>
                                <Scene_Canvas isActive={true} gradient={scene.gradient || ''} data={{ objects }} narration={scene.narration || ''} />
                                {/* Interactive overlay for selection and drag/drop */}
                                {objects.map(obj => (
                                    <div
                                        key={obj.id}
                                        onMouseDown={(e) => {
                                            e.stopPropagation();
                                            setSelectedObjectId(obj.id);
                                            setIsPropertiesPanelOpen(true);
                                            handleDragStart(e, obj);
                                        }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                        }}
                                        onDoubleClick={(e) => {
                                            e.stopPropagation();
                                            if(obj.type === 'text') {
                                                const input = document.getElementById('object-content-input') as HTMLTextAreaElement;
                                                if(input) {
                                                    input.focus();
                                                    input.select();
                                                }
                                            }
                                        }}
                                        style={{
                                            position: 'absolute', left: `${obj.x}%`, top: `${obj.y}%`, width: `${obj.width}%`, height: `${obj.height}%`,
                                            zIndex: obj.zIndex + 1000,
                                            border: selectedObjectId === obj.id ? '2px solid #8b5cf6' : '1px dashed transparent',
                                            cursor: 'grab',
                                            boxSizing: 'border-box',
                                        }}
                                        className="hover:border-violet-500/50 hover:border-dashed"
                                    >
                                    {selectedObjectId === obj.id && (
                                        <>
                                            <ResizeHandle position="tl" onMouseDown={(e) => handleResizeStart(e, obj.id, 'tl')} />
                                            <ResizeHandle position="tr" onMouseDown={(e) => handleResizeStart(e, obj.id, 'tr')} />
                                            <ResizeHandle position="bl" onMouseDown={(e) => handleResizeStart(e, obj.id, 'bl')} />
                                            <ResizeHandle position="br" onMouseDown={(e) => handleResizeStart(e, obj.id, 'br')} />
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteObject(obj.id);
                                                }}
                                                onMouseDown={(e) => e.stopPropagation()}
                                                className="absolute -top-2 -right-2 transform translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                                style={{ zIndex: 1003 }}
                                                title="Delete Element"
                                                aria-label="Delete Element"
                                            >
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        </>
                                    )}
                                    </div>
                                ))}
                            </div>
                             {viewType === 'mobile' && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-700 dark:bg-slate-600 rounded-b-lg z-10"></div>
                            )}
                        </div>
                    </main>

                    {/* Properties Panel */}
                    {isPropertiesPanelOpen && selectedObject && (
                        <div className="w-72 bg-white dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700 flex-shrink-0">
                            <PropertiesPanel 
                                selectedObject={selectedObject} 
                                onUpdate={handleUpdateObject} 
                                onDelete={handleDeleteObject}
                                onClose={() => {
                                    setIsPropertiesPanelOpen(false);
                                    setSelectedObjectId(null);
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
            {isPreviewOpen && (
                <ScenePreviewModal
                    isOpen={isPreviewOpen}
                    onClose={() => setIsPreviewOpen(false)}
                    scene={previewScene}
                    initialViewType={viewType}
                />
            )}
        </>
    );
};

export default SceneCanvasEditor;
