

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SceneData } from '../data/sceneData';
import { useLanguage, availableLanguages } from '../context/LanguageContext';
import { SearchIcon } from './icons/SearchIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { VideoIcon } from './icons/VideoIcon';
import { EyeIcon } from './icons/EyeIcon';
import { useMediaLibrary } from '../hooks/useMediaLibrary';
import { DocumentIcon } from './icons/DocumentIcon';
// FIX: Import useSettings to access theme state.
import { useSettings } from '../context/SettingsContext';
// FIX: Import sceneComponents map to dynamically render scene previews.
import { sceneComponents } from '../utils/sceneComponents';
// FIX: Import ScenePreviewModal component.
import ScenePreviewModal from './ScenePreviewModal';

interface MediaItem {
    file_name: string;
    file_url: string;
    category: string;
}

interface SceneBrowserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (scene: SceneData) => void;
}

type ApiSceneDoc = SceneData & { 
    name: string; 
    title_about?: string;
    industry?: string;
};

const SceneCard: React.FC<{ scene: ApiSceneDoc; onSelect: () => void; onPreview: (e: React.MouseEvent) => void; }> = ({ scene, onSelect, onPreview }) => {
    const { state: settingsState } = useSettings();
    const { theme } = settingsState;
    const SceneComponent = sceneComponents[scene.component];

    return (
        <div className="relative group cursor-pointer" onClick={onSelect}>
            <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={onPreview} className="p-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70" aria-label="Preview Scene"><EyeIcon className="w-5 h-5" /></button>
            </div>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 shadow-sm group-hover:ring-2 ring-violet-500">
                {SceneComponent ? <SceneComponent {...scene} isActive={true} theme={theme} isPreview={true} /> : <div className="flex items-center justify-center h-full text-xs text-slate-500">Preview not available</div>}
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200 truncate" title={scene.title_about}>{scene.title_about || scene.name}</p>
        </div>
    );
};

const SceneBrowserModal: React.FC<SceneBrowserModalProps> = ({ isOpen, onClose, onSelect }) => {
    const { language, availableLanguages } = useLanguage();
    const [scenes, setScenes] = useState<ApiSceneDoc[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [industries, setIndustries] = useState<string[]>(['All']);
    const [selectedIndustry, setSelectedIndustry] = useState('All');
    const [previewingScene, setPreviewingScene] = useState<ApiSceneDoc | null>(null);
    
    const page = useRef(1);
    const isFetching = useRef(false);
    const loaderRef = useRef<HTMLDivElement>(null);

    const BASE_URL = 'https://web.waflow.in';
    const AUTH_TOKEN = 'token 3addeebe5506fc4:b2d0ffcdf8744e4';

    const fetchScenes = useCallback(async (isLoadMore = false, forceReset = false) => {
        if (isFetching.current || (isLoadMore && !hasMore)) return;

        const isNewSearch = !isLoadMore || forceReset;
        if (isNewSearch) page.current = 1;
        
        isFetching.current = true;
        setIsLoading(true);
        setError(null);
        
        try {
            const langName = availableLanguages[language] || 'English';
            const filters = [["language", "=", langName]];
            if(searchTerm) filters.push(["title_about", "like", `%${searchTerm}%`]);
            if (selectedIndustry !== 'All') filters.push(["industry", "=", selectedIndustry]);

            const fields = ["name", "title_about", "industry", "scenes", "component", "modified"];
            const params = new URLSearchParams({
                fields: JSON.stringify(fields),
                filters: JSON.stringify(filters),
                order_by: 'modified desc',
                limit_page_length: '20',
                limit_start: ((page.current - 1) * 20).toString(),
            });

            const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes?${params.toString()}`, { headers: { 'Authorization': AUTH_TOKEN } });
            if (!response.ok) throw new Error("Failed to fetch scenes.");
            
            const result = await response.json();
            const newApiDocs = result.data || [];

            const newScenes = newApiDocs.map((doc: any) => {
                let sceneData: Partial<SceneData> = {};
                try {
                    if (doc.scenes) sceneData = JSON.parse(doc.scenes)[0] || {};
                } catch(e) { console.error('Error parsing scenes JSON for doc:', doc.name, e); }

                return { ...sceneData, ...doc } as ApiSceneDoc;
            });

            setScenes(prev => isNewSearch ? newScenes : [...prev, ...newScenes]);
            setHasMore(newApiDocs.length === 20);
            if(newApiDocs.length > 0) page.current += 1;

        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
            isFetching.current = false;
        }
    }, [language, availableLanguages, searchTerm, selectedIndustry, hasMore]);
    
    useEffect(() => {
        if (!isOpen) return;

        const fetchIndustries = async () => {
             try {
                const langName = availableLanguages[language] || 'English';
                const filters = JSON.stringify([["language", "=", langName]]);
                const params = new URLSearchParams({ fields: '["industry"]', filters, limit_page_length: '0' });
                const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes?${params.toString()}`, { headers: { 'Authorization': AUTH_TOKEN } });
                if (!response.ok) throw new Error("Failed to fetch industries.");
                const result = await response.json();
                // FIX: Explicitly cast the result of `Array.from(new Set(...))` to `string[]` to resolve type errors and ensure proper sorting. Added || [] for safety.
                const uniqueIndustries = Array.from(new Set((result.data || []).map((doc: any) => doc.industry as string).filter(Boolean))) as string[];
                const allIndustries = ['All', ...uniqueIndustries].sort((a,b) => a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b));
                setIndustries(allIndustries);
            } catch (e) { console.error("Could not fetch industries:", e); }
        };
        fetchIndustries();
    }, [isOpen, language, availableLanguages]);

    useEffect(() => {
        if (!isOpen) return;
        const handler = setTimeout(() => {
            fetchScenes(false, true);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchTerm, selectedIndustry, isOpen, fetchScenes]);

    useEffect(() => {
        if (!isOpen) return;
        const observer = new IntersectionObserver(entries => { 
            if (entries[0].isIntersecting && hasMore && !isFetching.current) fetchScenes(true);
        }, { threshold: 1.0 });
        const currentLoader = loaderRef.current;
        if (currentLoader) observer.observe(currentLoader);
        return () => { if (currentLoader) observer.unobserve(currentLoader); };
    }, [fetchScenes, hasMore, isOpen]);

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-md animate-fade-in" onClick={onClose}>
                <div
                    className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-4xl w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col h-[85vh]"
                    onClick={e => e.stopPropagation()}
                >
                    <header className="flex-shrink-0 mb-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Browse Scene Library</h2>
                            <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close dialog">&times;</button>
                        </div>
                        <div className="mt-4 flex flex-col sm:flex-row gap-4 items-center">
                            <div className="relative flex-grow w-full">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input type="text" placeholder="Search scenes..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg pl-10 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><XCircleIcon className="w-5 h-5" /></button>}
                            </div>
                            <select value={selectedIndustry} onChange={(e) => setSelectedIndustry(e.target.value)} className="w-full sm:w-auto sm:min-w-[12rem] bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">{industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}</select>
                        </div>
                    </header>
                    <main className="flex-grow overflow-y-auto pr-2 scrollbar-hide">
                        {error && <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div>}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {scenes.map(scene => (
                                <SceneCard 
                                    key={scene.uniqueId || scene.name} 
                                    scene={scene} 
                                    onSelect={() => onSelect(scene)}
                                    onPreview={(e) => { e.stopPropagation(); setPreviewingScene(scene); }}
                                />
                            ))}
                        </div>
                        <div ref={loaderRef} className="h-20 w-full flex items-center justify-center">
                            {isLoading && <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-500"></div>}
                            {!isLoading && !hasMore && scenes.length > 0 && <p className="text-sm text-slate-500">End of results.</p>}
                            {!isLoading && scenes.length === 0 && <p className="text-sm text-slate-500">No scenes found.</p>}
                        </div>
                    </main>
                </div>
            </div>
            {previewingScene && <ScenePreviewModal isOpen={!!previewingScene} scene={previewingScene} onClose={() => setPreviewingScene(null)} initialViewType="desktop" />}
        </>
    );
};

export default SceneBrowserModal;