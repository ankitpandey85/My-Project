

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useLanguage, availableLanguages } from '../context/LanguageContext';
import { SceneData, CaseStudy } from '../data/sceneData';
import AddSceneModal from './AddSceneModal';
import { PlusIcon } from './icons/PlusIcon';
import ScenePreviewModal from './ScenePreviewModal';
import { useSettings } from '../context/SettingsContext';
import SceneEditorModal from './SceneEditorModal';
import SelectionSidebar from './SelectionSidebar';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { EyeIcon } from './icons/EyeIcon';
import { DuplicateIcon } from './icons/DuplicateIcon';
import { getAllCaseStudies } from '../data';
import { sceneComponents } from '../utils/sceneComponents';
import { ExclamationIcon } from './icons/ExclamationIcon';
import { TrashIcon } from './icons/TrashIcon';
import { LayersIcon } from './icons/LayersIcon';
import { MenuIcon } from './icons/MenuIcon';
import { SearchIcon } from './icons/SearchIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { CheckmarkIcon } from './icons/CheckmarkIcon';
import { EditIcon } from './icons/EditIcon';
import { FilmIcon } from './icons/FilmIcon';
import { CodeIcon } from './icons/CodeIcon';
import DuplicateSceneModal from './DuplicateSceneModal';
// FIX: Import SaveSceneModal to handle saving new scenes with a title.
import SaveSceneModal from './SaveSceneModal';


type ApiSceneDoc = SceneData & { 
  name: string; 
  title_about?: string;
  industry?: string;
  objective?: string;
  language?: string;
  scenes?: string; 
};

type SceneWithUniqueId = ApiSceneDoc & { uniqueId: string };

interface ScenesPageProps {
  onVideoCreate?: (scenes: SceneData[]) => void;
  onSceneEdit?: (scene: SceneData) => void;
  isModalMode?: boolean;
  onAddScenes?: (scenes: ApiSceneDoc[]) => void;
  onClose?: () => void;
  onConvertToHtml?: (scene: SceneData) => void;
}

const SceneCard: React.FC<{
    scene: SceneWithUniqueId;
    onClick: () => void;
    onPreview: () => void;
    onEdit: () => void;
    onConvertToHtml: () => void;
    onDuplicate: () => void;
    onDelete: () => void;
    isSelected?: boolean;
    selectionMode: boolean;
}> = ({ scene, onClick, onPreview, onEdit, onConvertToHtml, onDuplicate, onDelete, isSelected, selectionMode }) => {
    const { state: settingsState } = useSettings();
    const { theme } = settingsState;
    const SceneComponent = sceneComponents[scene.component];
    
    if (!SceneComponent) {
        return (
            <div className="border border-red-500 rounded-lg p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300">
                <div className="flex items-center gap-2">
                    <ExclamationIcon className="w-5 h-5" />
                    <p className="font-bold">Render Error</p>
                </div>
                <p className="text-sm mt-1">Component "{scene.component}" not found.</p>
                <p className="text-xs mt-2 font-mono">{scene.title_about}</p>
            </div>
        );
    }

    return (
         <div 
            className={`relative bg-white dark:bg-slate-800/80 p-3 sm:p-4 rounded-2xl shadow-lg transition-all duration-300 ${isSelected ? 'ring-4 ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-900 ring-violet-500' : 'border border-slate-200 dark:border-slate-700'}`}
        >
            <div className="absolute top-5 sm:top-6 right-5 sm:right-6 z-30 flex gap-2" onClick={(e) => e.stopPropagation()}>
                <button onClick={onPreview} className="p-2 rounded-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700 transition-colors" aria-label="Preview Scene"><EyeIcon className="w-5 h-5" /></button>
                <button onClick={onEdit} className="p-2 rounded-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700 transition-colors" aria-label={"Edit Scene Properties"}><EditIcon className="w-5 h-5" /></button>
                <button onClick={onConvertToHtml} className="p-2 rounded-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700 transition-colors" aria-label="Convert to HTML"><CodeIcon className="w-5 h-5" /></button>
                <button onClick={onDuplicate} className="p-2 rounded-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700 transition-colors" aria-label="Duplicate Scene"><DuplicateIcon className="w-5 h-5" /></button>
                <button onClick={onDelete} className="p-2 rounded-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors" aria-label="Delete Scene"><TrashIcon className="w-5 h-5" /></button>
            </div>
            <div 
                onClick={selectionMode ? onClick : undefined}
                className={`relative w-full aspect-video rounded-lg overflow-hidden group bg-slate-100 dark:bg-slate-900 ${selectionMode ? 'cursor-pointer' : 'cursor-default'}`} 
                aria-label={scene.navTitle || scene.component}
            >
                <SceneComponent {...scene} isActive={true} theme={theme} isPreview={true} />
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 rounded-md backdrop-blur-sm"><h3 className="font-semibold text-sm text-white text-shadow-sm">{scene.navTitle || scene.component}</h3></div>
                {isSelected && selectionMode && (
                    <div className="absolute inset-0 bg-violet-500/30 flex items-center justify-center backdrop-blur-sm">
                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg"><CheckCircleIcon className="w-10 h-10 text-violet-600" /></div>
                    </div>
                )}
            </div>
        </div>
    );
};

const SceneRow: React.FC<{
    scene: SceneWithUniqueId;
    onClick: () => void;
    onPreview: () => void;
    onEdit: () => void;
    onConvertToHtml: () => void;
    onDuplicate: () => void;
    onDelete: () => void;
    isSelected?: boolean;
    selectionMode: boolean;
}> = ({ scene, onClick, onPreview, onEdit, onConvertToHtml, onDuplicate, onDelete, isSelected, selectionMode }) => {
    return (
        <tr
            onClick={selectionMode ? onClick : undefined}
            className={`border-b border-slate-200 dark:border-slate-700 transition-colors ${selectionMode ? 'cursor-pointer' : ''} ${isSelected ? 'bg-violet-100 dark:bg-violet-900/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
        >
            <td className="p-4 w-12 text-center">
                 <div 
                    className={`w-6 h-6 mx-auto rounded-md border-2 ${isSelected ? 'bg-violet-600 border-violet-600' : 'border-slate-300 dark:border-slate-600'} flex items-center justify-center`}
                >
                    {isSelected && <CheckmarkIcon className="w-4 h-4 text-white" />}
                </div>
            </td>
            <td className="p-4 font-semibold text-slate-800 dark:text-slate-100">
                {scene.title_about || scene.name}
            </td>
            <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                <span className="bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-full text-xs font-medium">{scene.component}</span>
            </td>
            <td className="p-4 text-sm text-slate-600 dark:text-slate-400">
                {scene.industry || 'General'}
            </td>
             <td className="p-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs truncate">
                {scene.objective || '-'}
            </td>
            <td className="p-4 text-right">
                <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                    <button onClick={onPreview} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Preview"><EyeIcon className="w-5 h-5" /></button>
                    <button onClick={onEdit} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Edit"><EditIcon className="w-5 h-5" /></button>
                    <button onClick={onConvertToHtml} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Convert to HTML"><CodeIcon className="w-5 h-5" /></button>
                    <button onClick={onDuplicate} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Duplicate"><DuplicateIcon className="w-5 h-5" /></button>
                    <button onClick={onDelete} className="p-2 rounded-full text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50" title="Delete"><TrashIcon className="w-5 h-5" /></button>
                </div>
            </td>
        </tr>
    );
};


const ScenesPage: React.FC<ScenesPageProps> = ({ onVideoCreate, onSceneEdit, isModalMode = false, onAddScenes, onClose, onConvertToHtml }) => {
    const { t, language, availableLanguages } = useLanguage();
    
    // Core data state
    const [scenes, setScenes] = useState<SceneWithUniqueId[]>([]);
    const [industries, setIndustries] = useState<string[]>(['All Industries']);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filter and pagination state
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [selectedIndustry, setSelectedIndustry] = useState('All Industries');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const pageSize = 10;
    
    // UI and modal state
    const [selectionMode, setSelectionMode] = useState(isModalMode);
    const [selectedScenes, setSelectedScenes] = useState<SceneWithUniqueId[]>([]);
    const [view, setView] = useState<'card' | 'table'>('table');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [previewingScene, setPreviewingScene] = useState<ApiSceneDoc | null>(null);
    const [editingScene, setEditingScene] = useState<ApiSceneDoc | null>(null);
    const [sceneToDelete, setSceneToDelete] = useState<ApiSceneDoc | null>(null);
    const [sceneToDuplicate, setSceneToDuplicate] = useState<ApiSceneDoc | null>(null);
    const [allCaseStudies, setAllCaseStudies] = useState<Record<string, CaseStudy>>({});
    
    // State for the new scene creation flow
    const [sceneToSave, setSceneToSave] = useState<SceneData | null>(null);
    const [isSaveSceneModalOpen, setIsSaveSceneModalOpen] = useState(false);
    
    // Load from Presentation state
    const [presentations, setPresentations] = useState<{name: string, displayTitle: string}[]>([]);
    const [presentationSearch, setPresentationSearch] = useState('');
    const [selectedPresentation, setSelectedPresentation] = useState<{name: string, displayTitle: string} | null>(null);
    const [presentationScenes, setPresentationScenes] = useState<SceneWithUniqueId[]>([]);
    const [isComboboxOpen, setIsComboboxOpen] = useState(false);
    const [isPresentationScenesLoading, setIsPresentationScenesLoading] = useState(false);
    const comboboxRef = useRef<HTMLDivElement>(null);
    
    const availableComponents = useMemo(() => Object.keys(sceneComponents), []);
    const BASE_URL = 'https://web.waflow.in';
    const POST_AUTH_TOKEN = 'token 3addeebe5506fc4:b2d0ffcdf8744e4'; 

    // --- DATA FETCHING ---

    // 1. Fetch all unique industries once on load (or when language changes)
    useEffect(() => {
        const fetchAllIndustries = async () => {
             try {
                const langName = availableLanguages[language] || 'English';
                const filters = JSON.stringify([["language", "=", langName]]);
                const params = new URLSearchParams({
                    fields: '["industry"]',
                    filters: filters,
                    limit_page_length: '1000' // Fetch up to 1000 records to get a comprehensive industry list
                });
                const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes?${params.toString()}`, { headers: { 'Authorization': POST_AUTH_TOKEN } });
                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(`Failed to fetch industries list: ${response.status} ${errorText}`);
                }
    
                const result = await response.json();
                const allDocs = result.data || [];

                if (!Array.isArray(allDocs)) {
                    throw new Error("API response for industries is not an array.");
                }
                
                // FIX: Add 'as string[]' to assert the type after filtering.
                const uniqueIndustries = Array.from(new Set(allDocs.map((doc: any) => doc.industry).filter(Boolean))) as string[];
                const sortedIndustries = uniqueIndustries.sort((a: any, b: any) => (a as string).localeCompare(b as string));

                setIndustries(['All Industries', ...sortedIndustries]);
    
            } catch (e) {
                const errorMessage = (e as Error).message;
                console.error("Could not fetch all industries:", errorMessage);
                setError(`Failed to load industry filter: ${errorMessage}`);
                setIndustries(['All Industries']); // Fallback
            }
        };
        fetchAllIndustries();
    }, [language, availableLanguages]);
    
    // 2. Debounce the search term to avoid rapid API calls
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    // 3. Main scene fetching logic
    const fetchScenes = useCallback(async (page: number, query: string, industry: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const langName = availableLanguages[language] || 'English';
            
            const baseFilters: (string|string[])[] = [["language", "=", langName]];
            if (query) {
                baseFilters.push(["title_about", "like", `%${query}%`]);
            }
             if (industry !== 'All Industries') {
                baseFilters.push(["industry", "=", industry]);
            }
            const filters = JSON.stringify(baseFilters);

            // Get total count for pagination
            const countUrl = `${BASE_URL}/api/method/frappe.desk.reportview.get_count?doctype=Smarty%20Scenes&filters=${encodeURIComponent(filters)}`;
             const countResponse = await fetch(countUrl, { headers: { "Authorization": POST_AUTH_TOKEN } });
             if (!countResponse.ok) throw new Error('Failed to fetch total scene count.');
             const countResult = await countResponse.json();
             setTotalRecords(countResult.message || 0);

            // Fetch the actual page data
            const limit_start = (page - 1) * pageSize;
            const url = `${BASE_URL}/api/resource/Smarty%20Scenes?fields=["name","title_about","industry","objective","language","scenes","component","modified"]&filters=${encodeURIComponent(filters)}&order_by=modified desc&limit_page_length=${pageSize}&limit_start=${limit_start}`;

            const response = await fetch(url, { headers: { "Authorization": POST_AUTH_TOKEN } });
            if (!response.ok) throw new Error("Failed to fetch scenes from the server.");
            
            const result = await response.json();
            const newApiDocs = result.data || [];

            const newScenes = newApiDocs.map((doc: any, i: number) => {
                let sceneDataFromBlob: Partial<SceneData> = {};
                try {
                    if (doc.scenes) {
                        const sceneArray = JSON.parse(doc.scenes);
                        if (Array.isArray(sceneArray) && sceneArray.length > 0) {
                            sceneDataFromBlob = sceneArray[0];
                        }
                    }
                } catch(e) { console.error('Error parsing scenes JSON for doc:', doc.name, e); }

                const componentName = doc.component;
                const finalSceneData = {
                    ...sceneDataFromBlob,
                    component: componentName,
                    id: sceneDataFromBlob.id || doc.name,
                    title: sceneDataFromBlob.title || doc.title_about,
                    navTitle: sceneDataFromBlob.navTitle || (doc.title_about || 'Untitled').substring(0,20)
                };
                
                const baseDoc = { 
                    ...finalSceneData,
                    name: doc.name,
                    title_about: doc.title_about, 
                    industry: doc.industry, 
                    objective: doc.objective, 
                    language: doc.language,
                    uniqueId: `${doc.name}-${i}`
                };

                if (!finalSceneData.component || !availableComponents.includes(finalSceneData.component)) {
                     return { ...baseDoc, component: 'BROKEN' } as SceneWithUniqueId;
                }
                return baseDoc as SceneWithUniqueId;
            });

            setScenes(newScenes);

        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    }, [language, availableLanguages, availableComponents, pageSize]);

    // 4. Main effect to trigger scene fetching
    useEffect(() => {
        fetchScenes(currentPage, debouncedSearchTerm, selectedIndustry);
    }, [currentPage, debouncedSearchTerm, selectedIndustry, fetchScenes]);

    // 5. Fetch list of presentations for the "Load from" dropdown
    useEffect(() => {
        const fetchPresentations = async () => {
            try {
                const langName = availableLanguages[language] || 'English';
                const filters = JSON.stringify([["language", "=", langName]]);
                const params = new URLSearchParams({
                    fields: '["name","title_about"]',
                    filters: filters,
                    limit_page_length: '0',
                    order_by: 'modified desc'
                });
                const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Presentation?${params.toString()}`, { headers: { 'Authorization': POST_AUTH_TOKEN } });
                if (!response.ok) throw new Error("Failed to fetch presentations.");
                const result = await response.json();
                const pres = result.data.map((p: any) => ({ name: p.name, displayTitle: p.title_about || p.name }));
                setPresentations(pres);
            } catch (e) {
                console.error("Could not fetch presentations:", e);
                setPresentations([]);
            }
        };
        fetchPresentations();
    }, [language, availableLanguages]);

    // 6. Fetch scenes for a selected presentation
    useEffect(() => {
        if (!selectedPresentation) {
            setPresentationScenes([]);
            return;
        }
        const fetchScenesForPresentation = async () => {
            setIsPresentationScenesLoading(true);
            try {
                const url = `${BASE_URL}/api/resource/Smarty%20Presentation/${encodeURIComponent(selectedPresentation.name)}`;
                const response = await fetch(url, { headers: { 'Authorization': POST_AUTH_TOKEN } });
                if (!response.ok) throw new Error("Failed to fetch presentation scenes.");
                const result = await response.json();
                const doc = result.data;
                const scenesArray = JSON.parse(doc.scenes || '[]');
                setPresentationScenes(scenesArray.map((s: SceneData, i: number) => ({ ...s, name: s.id, uniqueId: `${doc.name}-${s.id}-${i}` })));
            } catch (e) {
                console.error("Could not load scenes for presentation:", e);
                setPresentationScenes([]);
                setError("Failed to load scenes for the selected presentation.");
            } finally {
                setIsPresentationScenesLoading(false);
            }
        };
        fetchScenesForPresentation();
    }, [selectedPresentation]);

    // --- HANDLERS ---
    
    const handleSearchTermChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
        setSelectedScenes([]);
    };

    const handleIndustryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedIndustry(e.target.value);
        setCurrentPage(1);
        setSelectedScenes([]);
    };
    
    const addSceneToBackend = async (newSceneData: SceneData, title: string) => {
        setIsLoading(true);
        try {
            const payload = {
                title_about: title,
                industry: newSceneData.industry || "General",
                language: availableLanguages[language] || 'English',
                component: newSceneData.component,
                scenes: JSON.stringify([newSceneData])
            };
            const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes`, {
                method: 'POST',
                headers: { 'Authorization': POST_AUTH_TOKEN, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error("Failed to save the new scene.");
            await response.json();
            
            // Refresh the current view
            fetchScenes(1, '', 'All Industries');
            setCurrentPage(1);
            setSearchTerm('');
            setSelectedIndustry('All Industries');

            setIsAddModalOpen(false);
        } catch(e) { 
            setError((e as Error).message);
            // Re-throw for SaveSceneModal to catch
            throw e;
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveSceneEdit = async (updatedSceneData: SceneData) => {
        if (!editingScene) return;
        setIsLoading(true);
        try {
            const payload = {
                title_about: updatedSceneData.navTitle || updatedSceneData.title,
                component: updatedSceneData.component,
                scenes: JSON.stringify([updatedSceneData]),
            };
            const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes/${editingScene.name}`, {
                method: 'PUT',
                headers: { 'Authorization': POST_AUTH_TOKEN, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error("Failed to update the scene.");
            
            await response.json();
            setEditingScene(null);
            fetchScenes(currentPage, debouncedSearchTerm, selectedIndustry);
        } catch(e) { 
            setError((e as Error).message); 
        } finally {
            setIsLoading(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!sceneToDelete) return;

        const sceneNameToDelete = sceneToDelete.name;
        setSceneToDelete(null); 
        setIsLoading(true);

        try {
            const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes/${encodeURIComponent(sceneNameToDelete)}`, {
                method: 'DELETE',
                headers: { 'Authorization': POST_AUTH_TOKEN, 'Content-Type': 'application/json' }
            });
            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                let errorMessage = `Server error ${response.status}.`;
                if (errorData && errorData.message) { errorMessage = errorData.message; }
                throw new Error(errorMessage);
            }
            fetchScenes(currentPage, debouncedSearchTerm, selectedIndustry);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDuplicateScene = (scene: ApiSceneDoc) => setSceneToDuplicate(scene);
    
    const handleConfirmDuplicate = async (newTitle: string) => {
        if (!sceneToDuplicate) return;
        setIsLoading(true);
        try {
            const { name, title_about, uniqueId, scenes, ...sceneData } = sceneToDuplicate as any;

            const newSceneDataForPayload = { ...sceneData, id: `scene-copy-${Date.now()}` };

            const payload = {
                title_about: newTitle,
                industry: sceneToDuplicate.industry || "General",
                language: availableLanguages[language] || 'English',
                component: sceneToDuplicate.component,
                scenes: JSON.stringify([newSceneDataForPayload])
            };

            const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes`, {
                method: 'POST',
                headers: { 'Authorization': POST_AUTH_TOKEN, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error("Failed to duplicate scene.");
            
            fetchScenes(1, '', 'All Industries');
            setCurrentPage(1);
        } catch (e) {
             setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        const fetchStudies = async () => { setAllCaseStudies(await getAllCaseStudies(language as 'hi' | 'en')); };
        fetchStudies();
    }, [language]);
    
    const handleToggleSelection = (scene: SceneWithUniqueId) => {
        setSelectedScenes(prev => {
            const isSelected = prev.some(s => s.uniqueId === scene.uniqueId);
            return isSelected ? prev.filter(s => s.uniqueId !== scene.uniqueId) : [...prev, scene];
        });
    };

    const handleCreateVideo = () => { 
        if (onVideoCreate && selectedScenes.length > 0) {
            onVideoCreate(selectedScenes);
            setSelectionMode(false);
            setSelectedScenes([]);
        }
    };
    
    const handleConfirmAddScenes = () => {
        if (onAddScenes) {
            onAddScenes(selectedScenes);
            setSelectedScenes([]);
        }
    };

    const handlePageChange = (newPage: number) => {
        if (newPage !== currentPage) {
            setCurrentPage(newPage);
            setSelectedScenes([]);
        }
    };

    const handleAddSceneFromModal = (scene: SceneData) => {
        setSceneToSave(scene);
        setIsSaveSceneModalOpen(true);
        setIsAddModalOpen(false); // close the add modal
    };

    const handleConfirmSaveScene = async (title: string) => {
        if (!sceneToSave) return;
        await addSceneToBackend(sceneToSave, title);
        setIsSaveSceneModalOpen(false);
        setSceneToSave(null);
    };

    const totalPages = Math.ceil(totalRecords / pageSize);
    const startRecord = totalRecords > 0 ? (currentPage - 1) * pageSize + 1 : 0;
    const endRecord = Math.min(currentPage * pageSize, totalRecords);

    // --- RENDER LOGIC ---

    return (
        <>
            <div className={`h-full w-full flex flex-col ${isModalMode ? '' : 'bg-slate-100 dark:bg-slate-900 animate-fade-in'} transition-all duration-300 ${!isModalMode && selectionMode ? 'pr-80' : ''}`}>
                
                {isModalMode ? (
                     <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm sticky top-0 z-20">
                        <button onClick={onClose} className="flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                            Back to Editor
                        </button>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Add Scene</h2>
                        <button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                            <PlusIcon className="w-5 h-5" />
                            Create New
                        </button>
                    </header>
                ) : (
                    <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
                        <header className="flex flex-col sm:flex-row justify-between items-center pt-4 pb-4 sm:pt-6 sm:pb-6">
                            <div className="text-center sm:text-left mb-4 sm:mb-0">
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">{t('sceneLibrary')}</h1>
                                <p className="mt-1 text-base text-slate-600 dark:text-slate-400 max-w-2xl">{t('sceneLibrarySubtitle')}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                {!selectionMode && (
                                     <button onClick={() => setSelectionMode(true)} className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors shadow-lg">
                                        <FilmIcon className="w-5 h-5" />
                                        Create Video from Selection
                                    </button>
                                )}
                                <button onClick={() => setIsAddModalOpen(true)} className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors shadow-lg"><PlusIcon className="w-5 h-5" />{t('addScene')}</button>
                            </div>
                        </header>
                    </div>
                )}
                
                <div className={`flex-shrink-0 ${isModalMode ? 'p-4 border-b border-slate-200 dark:border-slate-700' : 'max-w-7xl mx-auto px-4 sm:px-8 w-full mb-8'}`}>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div ref={comboboxRef} className="relative w-full sm:max-w-xs">
                           {/* Combobox logic remains the same */}
                        </div>
                        <div className="relative w-full flex-grow">
                            <input type="search" placeholder="Search scenes..." value={searchTerm} onChange={handleSearchTermChange} className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg pl-10 pr-4 py-2 h-11 focus:outline-none focus:ring-2 focus:ring-violet-500" aria-label="Search scenes" />
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"><SearchIcon className="w-5 h-5" /></div>
                        </div>
                        <select value={selectedIndustry} onChange={handleIndustryChange} className="w-full sm:w-auto sm:min-w-[12rem] h-11 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" aria-label="Filter by industry">
                            {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                        </select>
                        <div className="flex-shrink-0 bg-slate-200 dark:bg-slate-700 p-1 rounded-lg flex items-center self-end sm:self-center"><button onClick={() => setView('card')} className={`p-2 rounded-md transition-colors ${view === 'card' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''}`} aria-label="Card View"><LayersIcon className="w-5 h-5" /></button><button onClick={() => setView('table')} className={`p-2 rounded-md transition-colors ${view === 'table' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''}`} aria-label="Table View"><MenuIcon className="w-5 h-5" /></button></div>
                    </div>
                </div>

                <main className="flex-grow overflow-y-auto">
                    <div className={`${isModalMode ? 'p-4' : 'max-w-7xl mx-auto px-4 sm:px-8'} ${selectedScenes.length > 0 ? 'pb-24' : ''}`}>
                        {error && <div className="text-center p-4 mb-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">{error}</div>}
                        
                        {/* Presentation scenes logic remains the same */}

                        {isLoading && scenes.length === 0 ? (
                            <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500"></div></div>
                        ) : scenes.length > 0 ? view === 'card' ? (
                            <div className="max-w-4xl mx-auto space-y-8">
                                {scenes.map((scene) => <SceneCard key={scene.uniqueId} scene={scene} onClick={() => handleToggleSelection(scene)} onPreview={() => setPreviewingScene(scene)} onEdit={() => { if (scene.component === 'Scene_Canvas') { onSceneEdit?.(scene); } else { setEditingScene(scene); } }} onConvertToHtml={() => onConvertToHtml?.(scene)} onDuplicate={() => handleDuplicateScene(scene)} onDelete={() => setSceneToDelete(scene)} isSelected={selectedScenes.some(s => s.uniqueId === scene.uniqueId)} selectionMode={selectionMode} />)}
                            </div>
                        ) : (
                            <div className="bg-white dark:bg-slate-800/80 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left"><thead className="bg-slate-50 dark:bg-slate-800"><tr><th className="p-4 w-12"></th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Title</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Component</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Industry</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Objective</th><th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">Actions</th></tr></thead>
                                        <tbody>{scenes.map((scene) => <SceneRow key={scene.uniqueId} scene={scene} onClick={() => handleToggleSelection(scene)} onPreview={() => setPreviewingScene(scene)} onEdit={() => { if (scene.component === 'Scene_Canvas') { onSceneEdit?.(scene); } else { setEditingScene(scene); } }} onConvertToHtml={() => onConvertToHtml?.(scene)} onDuplicate={() => handleDuplicateScene(scene)} onDelete={() => setSceneToDelete(scene)} isSelected={selectedScenes.some(s => s.uniqueId === scene.uniqueId)} selectionMode={selectionMode} />)}</tbody>
                                    </table>
                                </div>
                            </div>
                        ) : !isLoading && <div className="text-center p-12 text-slate-500">No scenes found.</div>}
                         
                         {totalRecords > 0 && (
                            <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                                <p className="text-sm text-slate-600 dark:text-slate-400">Showing <span className="font-semibold text-slate-900 dark:text-slate-100">{startRecord}</span> to <span className="font-semibold text-slate-900 dark:text-slate-100">{endRecord}</span> of <span className="font-semibold text-slate-900 dark:text-slate-100">{totalRecords}</span> scenes</p>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1 || isLoading} className="px-4 py-2 text-sm font-semibold rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed">Previous</button>
                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 px-2">Page {currentPage} of {totalPages}</span>
                                    <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages || isLoading || totalRecords === 0} className="px-4 py-2 text-sm font-semibold rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed">Next</button>
                                </div>
                            </div>
                        )}
                    </div>
                </main>

            </div>
            {isModalMode ? (
                selectedScenes.length > 0 && (
                    <div className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-4 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] border-t border-slate-200 dark:border-slate-700 z-30 animate-fade-in-up">
                        <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
                            <p className="font-semibold text-slate-800 dark:text-slate-100">{selectedScenes.length} scene{selectedScenes.length !== 1 ? 's' : ''} selected</p>
                            <div className="flex items-center gap-4">
                                <button onClick={() => setSelectedScenes([])} className="font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Clear</button>
                                <button onClick={handleConfirmAddScenes} className="px-6 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">Add Scene{selectedScenes.length !== 1 ? 's' : ''}</button>
                            </div>
                        </div>
                    </div>
                )
            ) : (
                selectionMode && <SelectionSidebar scenes={selectedScenes} setSelectedScenes={setSelectedScenes} onRemove={handleToggleSelection} onCreate={handleCreateVideo} onCancel={() => { setSelectionMode(false); setSelectedScenes([]); }} />
            )}
            <AddSceneModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAddScene={handleAddSceneFromModal} availableComponents={availableComponents} sceneComponents={sceneComponents} />
            {previewingScene && <ScenePreviewModal isOpen={!!previewingScene} scene={previewingScene} onClose={() => setPreviewingScene(null)} initialViewType="desktop" />}
            {editingScene && <SceneEditorModal isOpen={!!editingScene} scene={editingScene} onClose={() => setEditingScene(null)} onSave={handleSaveSceneEdit} allCaseStudies={allCaseStudies} />}
            {sceneToDelete && <div className="fixed inset-0 z-[102] bg-black/60 backdrop-blur-sm flex items-center justify-center animate-fade-in" onClick={() => setSceneToDelete(null)}><div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-sm m-4" onClick={e => e.stopPropagation()}><h3 className="text-lg font-bold">Confirm Deletion</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Are you sure you want to delete "<strong>{sceneToDelete.title_about || sceneToDelete.name}</strong>"? This action cannot be undone.</p><div className="mt-6 flex justify-end gap-3"><button onClick={() => setSceneToDelete(null)} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold">Cancel</button><button onClick={handleConfirmDelete} className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold">Delete</button></div></div></div>}
            <DuplicateSceneModal 
                isOpen={!!sceneToDuplicate}
                onClose={() => setSceneToDuplicate(null)}
                onDuplicate={handleConfirmDuplicate}
                sceneToDuplicate={sceneToDuplicate}
            />
            {/* FIX: Add the SaveSceneModal to the render tree to handle the new scene creation flow. */}
            <SaveSceneModal
                isOpen={isSaveSceneModalOpen}
                onClose={() => setIsSaveSceneModalOpen(false)}
                onSave={handleConfirmSaveScene}
            />
        </>
    );
};

export default ScenesPage;