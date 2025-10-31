
import React, { useState } from 'react';
import { SearchIcon } from './icons/SearchIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { VideoIcon } from './icons/VideoIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { EditIcon } from './icons/EditIcon';
// FIX: "Module has no default export" error fixed by using a named import.
import { AIGenerationEditor } from './AIGenerationEditor';
import { EyeIcon } from './icons/EyeIcon';
import { useMediaLibrary } from '../hooks/useMediaLibrary';
import { DocumentIcon } from './icons/DocumentIcon';

interface MediaItem {
    file_name: string;
    file_url: string;
    category: string;
}

const MediaLibraryPage: React.FC = () => {
    const {
        media,
        isLoading,
        hasMore,
        categories,
        searchTerm,
        setSearchTerm,
        category,
        setCategory,
        typeFilter,
        setTypeFilter,
        loaderRef,
        fetchMedia
    } = useMediaLibrary(true);

    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [editingImage, setEditingImage] = useState<MediaItem | null>(null);
    const [previewingItem, setPreviewingItem] = useState<MediaItem | null>(null);

    const isVideo = (url: string) => url && /\.(mp4|webm|mov)$/i.test(url);
    const isDocument = (url: string) => url && /\.(pdf|doc|docx|txt|xls|xlsx)$/i.test(url);

    const handleSaveSuccess = () => {
        setIsEditorOpen(false);
        setEditingImage(null);
        fetchMedia(false, true); // Refetch media to show the new item
    };

    return (
        <>
            <div className="h-full w-full flex flex-col bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in">
                <header className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <h1 className="text-2xl font-bold">Media Library</h1>
                </header>
                
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row gap-3 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input type="text" placeholder="Search (3+ characters)..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg pl-10 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                        {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><XCircleIcon className="w-5 h-5" /></button>}
                    </div>
                    
                    <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3 items-center">
                        <div className="flex w-full sm:w-auto gap-3">
                            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full sm:w-48 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                <option value="">All Categories</option>
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                            <div className="bg-white dark:bg-slate-800 p-1 rounded-lg flex border border-slate-300 dark:border-slate-600">
                                <button onClick={() => setTypeFilter('all')} className={`px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='all' ? 'bg-slate-200 dark:bg-slate-700' : ''}`}>All</button>
                                <button onClick={() => setTypeFilter('image')} className={`px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='image' ? 'bg-slate-200 dark:bg-slate-700' : ''}`}>Images</button>
                                <button onClick={() => setTypeFilter('video')} className={`px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='video' ? 'bg-slate-200 dark:bg-slate-700' : ''}`}>Videos</button>
                                <button onClick={() => setTypeFilter('document')} className={`px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='document' ? 'bg-slate-200 dark:bg-slate-700' : ''}`}>Documents</button>
                            </div>
                        </div>
                         <button onClick={() => { setEditingImage(null); setIsEditorOpen(true); }} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                            <SparklesIcon className="w-5 h-5" />
                            Create with AI
                        </button>
                    </div>
                </div>
                
                <main className="flex-grow overflow-y-auto p-4">
                    {searchTerm.length > 0 && searchTerm.length < 3 ? (
                        <div className="text-center p-12 text-slate-500 dark:text-slate-400">Please enter at least 3 characters to search.</div>
                    ) : isLoading && media.length === 0 ? (
                        <div className="flex items-center justify-center h-full">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500"></div>
                        </div>
                    ) : media.length === 0 ? (
                        <div className="text-center p-12 text-slate-500 dark:text-slate-400">No media found.</div>
                    ) : (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {media.map(item => {
                                    const fullUrl = item.file_url.startsWith('http') || item.file_url.startsWith('data:') ? item.file_url : `https://web.waflow.in${item.file_url}`;
                                    const isItemVideo = isVideo(item.file_url);
                                    const isItemDocument = isDocument(item.file_url);
                                    return (
                                        <div key={item.file_url + item.file_name} className="relative aspect-square bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden group shadow-sm">
                                            {isItemVideo ? (
                                                <video src={fullUrl} className="w-full h-full object-cover" muted playsInline />
                                            ) : isItemDocument ? (
                                                <div className="w-full h-full flex items-center justify-center bg-slate-300 dark:bg-slate-600">
                                                    <DocumentIcon className="w-1/2 h-1/2 text-slate-500 dark:text-slate-400" />
                                                </div>
                                            ) : (
                                                <img src={fullUrl} alt={item.file_name} className="w-full h-full object-cover" loading="lazy" />
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {isItemVideo && <div className="absolute top-2 right-2 p-1.5 bg-black/40 rounded-full text-white"><VideoIcon className="w-4 h-4" /></div>}
                                            {isItemDocument && <div className="absolute top-2 right-2 p-1.5 bg-black/40 rounded-full text-white"><DocumentIcon className="w-4 h-4" /></div>}
                                            <p className="absolute bottom-2 left-2 right-2 text-xs text-white font-semibold truncate text-shadow-sm">{item.file_name}</p>
                                            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={(e) => { e.stopPropagation(); setPreviewingItem(item); }}
                                                    className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70"
                                                    title="Preview"
                                                >
                                                    <EyeIcon className="w-5 h-5" />
                                                </button>
                                                {!isItemVideo && !isItemDocument && (
                                                    <button onClick={(e) => { e.stopPropagation(); setEditingImage(item); setIsEditorOpen(true); }} className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70" title="Edit with AI">
                                                        <EditIcon className="w-5 h-5" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div ref={loaderRef} className="h-10 w-full flex items-center justify-center">
                                {isLoading && <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-violet-500"></div>}
                                {!isLoading && !hasMore && <p className="text-sm text-slate-500">End of results.</p>}
                            </div>
                        </>
                    )}
                </main>
            </div>
            {isEditorOpen && (
                <AIGenerationEditor 
                    isOpen={isEditorOpen}
                    onClose={() => setIsEditorOpen(false)}
                    initialImage={editingImage}
                    onSave={handleSaveSuccess}
                />
            )}
            {previewingItem && (
                <div className="fixed inset-0 z-[102] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setPreviewingItem(null)}>
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                        <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                            <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate pr-4">{previewingItem.file_name}</h3>
                            <button onClick={() => setPreviewingItem(null)} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                        </header>
                        <main className="flex-1 p-4 flex items-center justify-center bg-slate-100 dark:bg-slate-900 overflow-hidden">
                            {(() => {
                                const fullUrl = previewingItem.file_url.startsWith('http') || previewingItem.file_url.startsWith('data:') ? previewingItem.file_url : `https://web.waflow.in${previewingItem.file_url}`;
                                if (isVideo(previewingItem.file_url)) {
                                    return <video src={fullUrl} controls autoPlay className="max-w-full max-h-full" />;
                                } else if (isDocument(previewingItem.file_url)) {
                                    return (
                                        <div className="flex flex-col items-center justify-center text-center text-slate-500 dark:text-slate-400 p-8">
                                            <DocumentIcon className="w-24 h-24" />
                                            <p className="mt-4 font-semibold">{previewingItem.file_name}</p>
                                            <p className="text-sm">Document preview is not available.</p>
                                            <a href={fullUrl} target="_blank" rel="noopener noreferrer" className="mt-4 px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                                                Open in New Tab
                                            </a>
                                        </div>
                                    );
                                } else {
                                    return <img src={fullUrl} alt={previewingItem.file_name} className="max-w-full max-h-full object-contain" />;
                                }
                            })()}
                        </main>
                    </div>
                </div>
            )}
        </>
    );
};

export default MediaLibraryPage;