

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useLanguage, availableLanguages } from '../context/LanguageContext';
import { SceneData } from '../data/sceneData';
import { SearchIcon } from './icons/SearchIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { MenuIcon } from './icons/MenuIcon';
import { LayersIcon } from './icons/LayersIcon';
import { EditIcon } from './icons/EditIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { industryCards } from '../data/cardData';

export interface Template {
    name: string;
    industry: string;
    scenes: string; // JSON string
    displayTitle: string;
    objective?: string;
    title_about?: string;
}

interface VideoTemplatesPageProps {
    onSelect: (scenes: SceneData[]) => void;
    onEdit: (template: Template) => void;
    onExport: (template: Template) => void;
}

const TemplateCard: React.FC<{ template: Template; imageUrl?: string; onSelect: () => void; onEdit: () => void; onExport: () => void; }> = ({ template, imageUrl, onSelect, onEdit, onExport }) => (
    <div
        className="relative h-40 w-full rounded-xl shadow-lg group overflow-hidden text-left"
    >
        {imageUrl ? (
            <img src={imageUrl} alt={template.industry} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
            <div className="absolute inset-0 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
        )}
        
        {/* Gradient overlay for text visibility */}
        {imageUrl && <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/50 to-black/70"></div>}

        {/* Content */}
        <div className="relative p-4 h-full flex flex-col justify-between">
            <div>
                <h3 className={`text-lg font-bold line-clamp-2 ${imageUrl ? 'text-white text-shadow' : 'text-slate-900 dark:text-slate-50'}`}>{template.displayTitle}</h3>
                <p className={`mt-1 text-sm line-clamp-1 ${imageUrl ? 'text-slate-200 text-shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}>{template.objective || ''}</p>
            </div>
            <span className={`mt-2 text-xs font-semibold px-2 py-1 rounded-full self-start ${imageUrl ? 'bg-white/20 text-white backdrop-blur-sm' : 'bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400'}`}>{template.industry || 'General'}</span>
        </div>

        {/* Hover overlay with actions */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button onClick={onEdit} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/80 text-slate-800 text-sm font-semibold hover:bg-white backdrop-blur-md">
                <EditIcon className="w-4 h-4" />
                Edit
            </button>
            <button onClick={onSelect} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700">
                Use Template
            </button>
            <button onClick={onExport} className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/80 text-slate-800 text-sm font-semibold hover:bg-white backdrop-blur-md">
                <DownloadIcon className="w-4 h-4" />
                Export
            </button>
        </div>
    </div>
);


const VideoTemplatesPage: React.FC<VideoTemplatesPageProps> = ({ onSelect, onEdit, onExport }) => {
    const { language, t, availableLanguages } = useLanguage();
    const [templates, setTemplates] = useState<Template[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [view, setView] = useState<'table' | 'card'>('card');
    const [industries, setIndustries] = useState<string[]>(['All Industries']);
    const [selectedIndustry, setSelectedIndustry] = useState<string>('All Industries');
    
    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const pageSize = 12; // Adjusted for a 3-col layout

    const industryImageMap = useMemo(() => {
        const map: Record<string, string> = {};
        industryCards.forEach(card => {
            map[card.name] = card.imageUrl;
        });
        // Add aliases and fallbacks
        map['General'] = map['Other'];
        map['CA'] = map['Chartered Accountants'];
        map['CA Firms'] = map['Chartered Accountants'];
        map['Bank'] = map['Banks & Financial Services'];
        map['Banking'] = map['Banks & Financial Services'];
        map['Legal Teams'] = map['Corporate Law & CS'];
        map['Corporate Laws and Legal Compliance'] = map['Corporate Law & CS'];
        map['E-Commerce'] = map['E-commerce'];
        map['Ecommerce'] = map['E-commerce'];
        return map;
    }, []);

    const fetchTemplates = useCallback(async (page: number, query: string, industry: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const langName = availableLanguages[language] || 'English';
            
            const baseFilters: [string, string, string][] = [["language", "=", langName]];
            if (query) {
                baseFilters.push(["title_about", "like", `%${query}%`]);
            }
            if (industry !== 'All Industries') {
                baseFilters.push(["industry", "=", industry]);
            }
            const filters = JSON.stringify(baseFilters);

            const countUrl = `https://web.waflow.in/api/method/frappe.desk.reportview.get_count?doctype=Smarty%20Presentation&filters=${encodeURIComponent(filters)}`;
            const countResponse = await fetch(countUrl, { headers: { "Authorization": "token 3addeebe5506fc4:b2d0ffcdf8744e4" } });
            if (!countResponse.ok) throw new Error('Failed to fetch total template count.');
            const countResult = await countResponse.json();
            setTotalRecords(countResult.message || 0);

            const limit_start = (page - 1) * pageSize;
            const url = `https://web.waflow.in/api/resource/Smarty%20Presentation?fields=["name","industry","scenes","objective","title_about"]&filters=${encodeURIComponent(filters)}&order_by=modified desc&limit_page_length=${pageSize}&limit_start=${limit_start}`;

            const response = await fetch(url, {
                headers: { "Authorization": "token 3addeebe5506fc4:b2d0ffcdf8744e4" }
            });

            if (!response.ok) throw new Error(`Failed to fetch templates. Status: ${response.status}`);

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
        const fetchAllIndustries = async () => {
             try {
                const langName = availableLanguages[language] || 'English';
                const filters = JSON.stringify([["language", "=", langName]]);
                const url = `https://web.waflow.in/api/resource/Smarty%20Presentation?fields=["industry"]&filters=${encodeURIComponent(filters)}&limit_page_length=0`;
                const response = await fetch(url, { headers: { "Authorization": "token 3addeebe5506fc4:b2d0ffcdf8744e4" } });
                if (!response.ok) throw new Error('Failed to fetch industries');
                const result = await response.json();
                const uniqueIndustries = Array.from(new Set((result.data || []).map((t: any) => t.industry as string).filter(Boolean))) as string[];
                const allIndustries = ['All Industries', ...uniqueIndustries];
                setIndustries(allIndustries.sort((a,b) => a === 'All Industries' ? -1 : b === 'All Industries' ? 1 : a.localeCompare(b)));
            } catch (e) {
                console.error("Error fetching industries:", e);
            }
        };
        fetchAllIndustries();
    }, [language, availableLanguages]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setCurrentPage(1); // Reset page on new search/filter
            fetchTemplates(1, searchTerm, selectedIndustry);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchTerm, selectedIndustry, language, fetchTemplates]);

    useEffect(() => {
        fetchTemplates(currentPage, searchTerm, selectedIndustry);
    }, [currentPage, fetchTemplates, searchTerm, selectedIndustry]);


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
    
    const handleEditTemplate = (template: Template) => {
        onEdit(template);
    };

    const totalPages = Math.ceil(totalRecords / pageSize);
    const startRecord = totalRecords > 0 ? (currentPage - 1) * pageSize + 1 : 0;
    const endRecord = Math.min(currentPage * pageSize, totalRecords);

    return (
        <div className="h-full w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in overflow-y-auto">
            <div className="max-w-7xl mx-auto p-4 sm:p-8">
                <header className="text-center pt-8 pb-4 sm:pt-12 sm:pb-8">
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50">Video Templates</h1>
                    <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                        Start creating your video from one of our professionally designed templates.
                    </p>
                </header>
                 <div className="mb-8 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4">
                    <div className="relative flex-grow w-full">
                        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                            type="text"
                            placeholder="Search by title, industry, or objective..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg pl-12 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                        {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><XCircleIcon className="w-5 h-5" /></button>}
                    </div>
                     <select
                        value={selectedIndustry}
                        onChange={(e) => setSelectedIndustry(e.target.value)}
                        className="w-full sm:w-auto bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        aria-label="Filter by industry"
                    >
                        {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                    </select>
                     <div className="flex-shrink-0 bg-slate-200 dark:bg-slate-700 p-1 rounded-lg flex items-center">
                         <button onClick={() => setView('card')} className={`p-2 rounded-md transition-colors ${view === 'card' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''}`} aria-label="Card View">
                            <LayersIcon className="w-5 h-5" />
                        </button>
                        <button onClick={() => setView('table')} className={`p-2 rounded-md transition-colors ${view === 'table' ? 'bg-white dark:bg-slate-600 shadow-sm' : ''}`} aria-label="Table View">
                            <MenuIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                <main className="pb-8">
                    {isLoading && templates.length === 0 ? (
                        <div className="flex items-center justify-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500"></div>
                        </div>
                    ) : error ? (
                        <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg max-w-xl mx-auto">{error}</div>
                    ) : templates.length > 0 ? (
                        <>
                            {view === 'card' ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {templates.map(template => (
                                        <TemplateCard 
                                            key={template.name} 
                                            template={template}
                                            imageUrl={industryImageMap[template.industry] || industryImageMap['General']}
                                            onSelect={() => handleSelectTemplate(template)}
                                            onEdit={() => handleEditTemplate(template)}
                                            onExport={() => onExport(template)}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50 dark:bg-slate-800/50">
                                            <tr>
                                                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-2/5">Title</th>
                                                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-1/5">Industry</th>
                                                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 w-2/5">Objective</th>
                                                <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {templates.map(template => (
                                                <tr key={template.name} className="border-b border-slate-200 dark:border-slate-700 last:border-b-0">
                                                    <td className="p-4 font-semibold text-slate-800 dark:text-slate-100">{template.displayTitle}</td>
                                                    <td className="p-4 text-slate-500 dark:text-slate-400">{template.industry || 'General'}</td>
                                                    <td className="p-4 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{template.objective}</td>
                                                    <td className="p-4 text-right">
                                                        <div className="flex justify-end items-center gap-2">
                                                            <button onClick={() => handleEditTemplate(template)} className="px-3 py-1.5 text-sm font-semibold bg-slate-200 dark:bg-slate-700 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 flex items-center gap-1.5" aria-label={`Edit ${template.displayTitle}`}><EditIcon className="w-4 h-4" /> {t('edit')}</button>
                                                            <button onClick={() => onExport(template)} className="px-3 py-1.5 text-sm font-semibold bg-slate-200 dark:bg-slate-700 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 flex items-center gap-1.5" aria-label={`Export scenes from ${template.displayTitle}`}>
                                                                <DownloadIcon className="w-4 h-4" />
                                                                Export
                                                            </button>
                                                            <button onClick={() => handleSelectTemplate(template)} className="px-3 py-1.5 text-sm font-semibold bg-violet-600 text-white rounded-md hover:bg-violet-700" aria-label={`Select ${template.displayTitle}`}>Select</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                            {totalRecords > pageSize && (
                                <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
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
                                            disabled={currentPage === totalPages || isLoading}
                                            className="px-4 py-2 text-sm font-semibold rounded-md bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center p-12 text-slate-500">No templates found for your criteria.</div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default VideoTemplatesPage;
