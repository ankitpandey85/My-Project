
import React, { useState } from 'react';
import { SearchIcon } from './icons/SearchIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { VideoIcon } from './icons/VideoIcon';
import { EyeIcon } from './icons/EyeIcon';
import { useMediaLibrary, MediaTypeFilter } from '../hooks/useMediaLibrary';
import { DocumentIcon } from './icons/DocumentIcon';
import { MusicIcon } from './icons/MusicIcon';

interface MediaItem {
    file_name: string;
    file_url: string;
    category: string;
}

interface MediaLibraryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (url: string) => void;
    initialTypeFilter?: MediaTypeFilter;
}

const MediaLibraryModal: React.FC<MediaLibraryModalProps> = ({ isOpen, onClose, onSelect, initialTypeFilter = 'all' }) => {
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
        loaderRef
    } = useMediaLibrary(isOpen, initialTypeFilter);
    
    const [previewingItem, setPreviewingItem] = useState<MediaItem | null>(null);
    
    const handleSelect = (item: MediaItem) => {
        // Use the file_url directly. If it's relative, the browser will resolve it
        // against the current origin, avoiding CORS issues. If it's absolute, it will use that.
        onSelect(item.file_url);
    };
    
    const isVideo = (url: string) => url && /\.(mp4|webm|mov)$/i.test(url);
    const isAudio = (url: string) => url && /\.(mp3|wav|ogg|m4a)$/i.test(url);
    const isDocument = (url: string) => url && /\.(pdf|doc|docx|txt|xls|xlsx)$/i.test(url);

    if (!isOpen) return null;

    return (
        <>
            <div className="editor-backdrop fixed inset-0 z-[101] bg-slate-900/50" onClick={onClose}>
                <div
                    className="editor-panel fixed top-0 right-0 h-full w-[90%] max-w-2xl bg-white dark:bg-slate-800 shadow-2xl flex flex-col"
                    onClick={e => e.stopPropagation()}
                >
                    <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                        <h3 className="text-lg font-bold">Media Library</h3>
                        <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                    </header>

                    <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-grow">
                            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input 
                                type="text"
                                placeholder="Search (3+ characters)..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg pl-10 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                            />
                            {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><XCircleIcon className="w-5 h-5" /></button>}
                        </div>
                        <div className="flex-grow sm:flex-grow-0 sm:w-48">
                            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full h-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                <option value="">All Categories</option>
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <div className="flex-grow sm:flex-grow-0 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg flex">
                            {/* FIX: Add explicit type assertion to satisfy the strict union type of MediaTypeFilter. */}
                            <button onClick={() => setTypeFilter('all' as MediaTypeFilter)} disabled={initialTypeFilter !== 'all'} className={`flex-1 px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='all' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''} disabled:opacity-50 disabled:cursor-not-allowed`}>All</button>
                            {/* FIX: Add explicit type assertion to satisfy the strict union type of MediaTypeFilter. */}
                            <button onClick={() => setTypeFilter('image' as MediaTypeFilter)} disabled={initialTypeFilter !== 'all'} className={`flex-1 px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='image' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''} disabled:opacity-50 disabled:cursor-not-allowed`}>Images</button>
                            {/* FIX: Add explicit type assertion to satisfy the strict union type of MediaTypeFilter. */}
                            <button onClick={() => setTypeFilter('video' as MediaTypeFilter)} disabled={initialTypeFilter !== 'all'} className={`flex-1 px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='video' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''} disabled:opacity-50 disabled:cursor-not-allowed`}>Videos</button>
                             {/* FIX: Add explicit type assertion to satisfy the strict union type of MediaTypeFilter. */}
                            <button onClick={() => setTypeFilter('audio' as MediaTypeFilter)} disabled={initialTypeFilter !== 'all'} className={`flex-1 px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='audio' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''} disabled:opacity-50 disabled:cursor-not-allowed`}>Audio</button>
                            {/* FIX: Add explicit type assertion to satisfy the strict union type of MediaTypeFilter. */}
                            <button onClick={() => setTypeFilter('document' as MediaTypeFilter)} disabled={initialTypeFilter !== 'all'} className={`flex-1 px-3 py-1 rounded-md text-sm font-semibold ${typeFilter==='document' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''} disabled:opacity-50 disabled:cursor-not-allowed`}>Documents</button>
                        </div>
                    </div>

                    <div className="flex-grow overflow-y-auto p-4">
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
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                    {media.map(item => {
                                        const fullUrl = item.file_url;
                                        const isItemVideo = isVideo(item.file_url);
                                        const isItemAudio = isAudio(item.file_url);
                                        const isItemDocument = isDocument(item.file_url);
                                        return (
                                            <div key={item.file_url + item.file_name} onClick={() => handleSelect(item)} className="relative aspect-square bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden cursor-pointer group shadow-sm transition-transform duration-200 hover:scale-105 hover:ring-2 ring-violet-500">
                                                {isItemVideo ? (
                                                    <video src={fullUrl} className="w-full h-full object-cover" muted playsInline />
                                                ) : isItemAudio ? (
                                                     <div className="w-full h-full flex items-center justify-center bg-slate-300 dark:bg-slate-600">
                                                        <MusicIcon className="w-1/2 h-1/2 text-slate-500 dark:text-slate-400" />
                                                    </div>
                                                ) : isItemDocument ? (
                                                    <div className="w-full h-full flex items-center justify-center bg-slate-300 dark:bg-slate-600">
                                                        <DocumentIcon className="w-1/2 h-1/2 text-slate-500 dark:text-slate-400" />
                                                    </div>
                                                ) : (
                                                    <img src={fullUrl} alt={item.file_name} className="w-full h-full object-cover" loading="lazy" />
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                                                {isItemVideo && <div className="absolute top-2 right-2 p-1.5 bg-black/40 rounded-full text-white"><VideoIcon className="w-4 h-4" /></div>}
                                                {isItemAudio && <div className="absolute top-2 right-2 p-1.5 bg-black/40 rounded-full text-white"><MusicIcon className="w-4 h-4" /></div>}
                                                {isItemDocument && <div className="absolute top-2 right-2 p-1.5 bg-black/40 rounded-full text-white"><DocumentIcon className="w-4 h-4" /></div>}
                                                <p className="absolute bottom-2 left-2 right-2 text-xs text-white font-semibold truncate text-shadow-sm">{item.file_name}</p>
                                                <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button 
                                                        onClick={(e) => { e.stopPropagation(); setPreviewingItem(item); }}
                                                        className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70"
                                                        title="Preview media"
                                                    >
                                                        <EyeIcon className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                                <div ref={loaderRef} className="h-10 w-full flex items-center justify-center">
                                    {isLoading && <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-violet-500"></div>}
                                    {!isLoading && !hasMore && <p className="text-sm text-slate-500">End of results.</p>}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {previewingItem && (
                <div className="fixed inset-0 z-[102] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setPreviewingItem(null)}>
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                        <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                            <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate pr-4">{previewingItem.file_name}</h3>
                            <button onClick={() => setPreviewingItem(null)} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                        </header>
                        <main className="flex-1 p-4 flex items-center justify-center bg-slate-100 dark:bg-slate-900 overflow-hidden">
                            {(() => {
                                const fullUrl = previewingItem.file_url;
                                if (isVideo(previewingItem.file_url)) {
                                    return <video src={fullUrl} controls autoPlay className="max-w-full max-h-full" />;
                                } else if (isAudio(previewingItem.file_url)) {
                                     return <audio src={fullUrl} controls autoPlay />;
                                } else if (isDocument(previewingItem.file_url)) {
                                    return (
                                        <div className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
                                            <DocumentIcon className="w-24 h-24" />
                                            <p className="mt-4 font-semibold">{previewingItem.file_name}</p>
                                            <p className="text-sm">Document preview is not available.</p>
                                        </div>
                                    );
                                } else {
                                    return <img src={fullUrl} alt={previewingItem.file_name} className="max-w-full max-h-full object-contain" />;
                                }
                            })()}
                        </main>
                        <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-end flex-shrink-0">
                            <button onClick={() => handleSelect(previewingItem)} className="px-6 py-2 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-colors">
                                Select Media
                            </button>
                        </footer>
                    </div>
                </div>
            )}
        </>
    );
};

export default MediaLibraryModal;
