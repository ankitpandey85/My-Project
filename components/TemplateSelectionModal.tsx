
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SceneData } from '../data/sceneData';
import { SearchIcon } from './icons/SearchIcon';
import { LayersIcon } from './icons/LayersIcon';
import { MenuIcon } from './icons/MenuIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface Template {
    name: string;
    industry: string;
    scenes: string; // JSON string
    displayTitle: string;
    objective?: string;
    title_about?: string;
}

interface TemplateSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (scenes: SceneData[]) => void;
}

const TemplateSelectionModal: React.FC<TemplateSelectionModalProps> = ({ isOpen, onClose, onSelect }) => {
    const { language, availableLanguages } = useLanguage();
    const [templates, setTemplates] = useState<Template[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [view, setView] = useState<'table' | 'card'>('table');
    const [searchTerm, setSearchTerm] = useState('');

    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const pageSize = 10;

    const fetchTemplates = useCallback(async (page: number, query: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const langName = availableLanguages[language] || 'English';
            
            const baseFilters = [["language", "=", langName]];
            if (query) {
                // Assuming title_about, industry, or objective can be searched
                baseFilters.push(["title_about", "like", `%${query}%`]);
            }
            const filters = JSON.stringify(baseFilters);

            // Fetch total count for new searches or first load
            if (page === 1) {
                const countUrl = `/api/method/frappe.desk.reportview.get_count?doctype=Smarty%20Presentation&filters=${encodeURIComponent(filters)}`;
                 const countResponse = await fetch(countUrl, { headers: { "Authorization": "token 3addeebe5506fc4:b2d0ffcdf8744e4" } });
                 if (!countResponse.ok) throw new Error('Failed to fetch total template count.');
                 const countResult = await countResponse.json();
                 setTotalRecords(countResult.message || 0);
            }

            const limit_start = (page - 1) * pageSize;
            const url = `/api/resource/Smarty%20Presentation?fields=["name","industry","scenes","objective","title_about"]&filters=${encodeURIComponent(filters)}&order_by=modified desc&limit_page_length=${pageSize}&limit_start=${limit_start}`;

            const response = await fetch(url, {
                headers: {
                    "Authorization": "token 3addeebe5506fc4:b2d0ffcdf8744e4",
                    "Content-Type": "application/json",
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch templates. Status: ${response.status}`);
            }

            const result = await response.json();
            const fetchedTemplates: Omit<Template, 'displayTitle'>[] = result.data || [];
            
            const augmentedTemplates = fetchedTemplates.map(t => ({
                ...t,
                displayTitle: t.title_about?.trim() ? t.title_about.trim() : t.name
            }));
            
            setTemplates(augmentedTemplates);

        } catch (e) {
            console.error("Error fetching templates:", e);
            setError("Could not load templates. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    }, [language, availableLanguages, pageSize]);

    useEffect(() => {
        if (!isOpen) return;
        const handler = setTimeout(() => {
            if (searchTerm !== debouncedSearchTerm) {
                setDebouncedSearchTerm(searchTerm);
                setCurrentPage(1);
            }
        }, 300);
        return () => clearTimeout(handler);
    }, [searchTerm, debouncedSearchTerm, isOpen]);

    useEffect(() => {
        if (isOpen) {
            if (debouncedSearchTerm.length === 0 || debouncedSearchTerm.length >= 3) {
                fetchTemplates(currentPage, debouncedSearchTerm);
            }
        }
    }, [isOpen, currentPage, debouncedSearchTerm, language, fetchTemplates]);
    
    const handleSelectTemplate = (template: Template) => {
        try {
            const scenes = JSON.parse(template.scenes);
            if (Array.isArray(scenes)) {
                onSelect(scenes);
            } else {
                throw new Error("Template scenes are not in a valid format.");
            }
        } catch (e) {
            console.error("Error parsing template scenes:", e);
            setError(`Could not load template "${template.name}". The data might be corrupted.`);
        }
    };

    if (!isOpen) return null;

    const totalPages = Math.ceil(totalRecords / pageSize);
    const startRecord = totalRecords > 0 ? (currentPage - 1) * pageSize + 1 : 0;
    const endRecord = Math.min(currentPage * pageSize, totalRecords);

    return (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div
                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-4xl w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col h-[85vh]"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex-shrink-0 mb-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Select a Template</h2>
                        <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close dialog">&times;</button>
                    </div>
                     <div className="mt-4 flex flex-col sm:flex-row gap-4 items-center">
                        <div className="relative flex-grow w-full">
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
                        <div className="flex-shrink-0 bg-slate-200 dark:bg-slate-700 p-1 rounded-lg flex items-center">
                             <button onClick={() => setView('table')} className={`p-2 rounded-md transition-colors ${view === 'table' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''}`} aria-label="Table View">
                                <MenuIcon className="w-5 h-5" />
                            </button>
                             <button onClick={() => setView('card')} className={`p-2 rounded-md transition-colors ${view === 'card' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''}`} aria-label="Card View">
                                <LayersIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </header>

                <main className="flex-grow overflow-y-auto pr-2 scrollbar-hide">
                    {isLoading && templates.length === 0 ? (
                        <div className="flex items-center justify-center h-full">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-500"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div>
                    ) : (searchTerm.length > 0 && searchTerm.length < 3) ? (
                        <div className="text-center p-8 text-slate-500">Please enter at least 3 characters to search.</div>
                    ) : templates.length > 0 ? (
                        view === 'table' ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-100 dark:bg-slate-700/50 sticky top-0">
                                    <tr>
                                        <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300 w-2/5">Title</th>
                                        <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300 w-1/5">Industry</th>
                                        <th className="p-3 text-sm font-semibold text-slate-600 dark:text-slate-300 w-2/5">Objective</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {templates.map(template => (
                                        <tr key={template.name} onClick={() => handleSelectTemplate(template)} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer">
                                            <td className="p-3 font-semibold text-slate-800 dark:text-slate-100">{template.displayTitle}</td>
                                            <td className="p-3 text-slate-500 dark:text-slate-400">{template.industry || 'General'}</td>
                                            <td className="p-3 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{template.objective}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {templates.map(template => (
                                <button
                                    key={template.name}
                                    onClick={() => handleSelectTemplate(template)}
                                    className="p-4 rounded-lg bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 h-full flex flex-col justify-between"
                                >
                                    <div>
                                        <h3 className="font-bold text-slate-800 dark:text-slate-100 line-clamp-3">{template.displayTitle}</h3>
                                        {template.objective && <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">{template.objective}</p>}
                                    </div>
                                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-4">{template.industry || 'General'}</p>
                                </button>
                            ))}
                        </div>
                    )
                    ) : (
                         <div className="text-center p-8 text-slate-500">No templates found.</div>
                    )}
                </main>

                {totalRecords > 0 && (
                    <footer className="mt-6 flex-shrink-0 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Showing <span className="font-semibold text-slate-900 dark:text-slate-100">{startRecord}</span> to <span className="font-semibold text-slate-900 dark:text-slate-100">{endRecord}</span> of <span className="font-semibold text-slate-900 dark:text-slate-100">{totalRecords}</span> templates
                        </p>
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1 || isLoading}
                                className="px-4 py-2 text-sm font-semibold rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>
                            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 px-2">
                                Page {currentPage} of {totalPages}
                            </span>
                            <button 
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages || isLoading || totalRecords === 0}
                                className="px-4 py-2 text-sm font-semibold rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Next
                            </button>
                        </div>
                    </footer>
                )}
            </div>
        </div>
    );
};

export default TemplateSelectionModal;
