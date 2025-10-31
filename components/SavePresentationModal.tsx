
import React, { useState, useEffect } from 'react';
import { SceneData } from '../data/sceneData';
import { SaveIcon } from './icons/SaveIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { SparklesIcon } from './icons/SparklesIcon'; // For loading state

interface SavePresentationModalProps {
    isOpen: boolean;
    onClose: () => void;
    scenes: SceneData[];
    editingTemplate?: { id: string; title: string; industry: string; objective: string; } | null;
}

const comprehensiveIndustries = [
    "Astrology", "Automotive", "Banks & Financial Services", "BFSI", "CA Firms", "Compliance & Regulation", 
    "Corporate Law & CS", "Education", "E-commerce", "Entertainment, Social Media & Gaming", "Finance", 
    "Fitness & Wellness", "Government", "Government & Agencies", "Healthcare", "Insurance", 
    "Litigation & Court Practice", "Logistics", "Manufacturing & IMPEX", "Marketing", "Marketing Agencies", 
    "NGOs & Non-Profits", "Operations", "Professional Services", "Public Utilities & Non Profits", "Real Estate", 
    "Restaurants", "Retail", "Sales", "Support", "Technology", "Travel & Hospitality", "General"
].filter((value, index, self) => self.indexOf(value) === index).sort();


const SavePresentationModal: React.FC<SavePresentationModalProps> = ({ isOpen, onClose, scenes, editingTemplate }) => {
    const [formData, setFormData] = useState({
        title_about: '',
        industry: 'General',
        objective: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [saveSuccess, setSaveSuccess] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData({
                title_about: editingTemplate?.title || '',
                industry: editingTemplate?.industry || 'General',
                objective: editingTemplate?.objective || '',
            });
            setSaveSuccess(false);
            setError(null);
        }
    }, [isOpen, editingTemplate]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!formData.title_about.trim()) {
            setError('Title is required.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setSaveSuccess(false);

        try {
            const scenesToSave = scenes.map(({ uniqueId, ...rest }: any) => rest);

            const payload = {
                ...formData,
                scenes: JSON.stringify(scenesToSave, null, 2),
            };

            const isUpdate = !!editingTemplate?.id;
            const url = isUpdate
                ? `https://web.waflow.in/api/resource/Smarty%20Presentation/${encodeURIComponent(editingTemplate.id)}`
                : 'https://web.waflow.in/api/resource/Smarty%20Presentation';
            
            const method = isUpdate ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Authorization': 'token 3addeebe5506fc4:b2d0ffcdf8744e4',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const serverMessage = errorData._server_messages ? JSON.parse(errorData._server_messages)[0] : `Server responded with status ${response.status}`;
                const finalMessage = typeof serverMessage === 'object' ? serverMessage.message : serverMessage;
                throw new Error(finalMessage);
            }

            setSaveSuccess(true);
            setTimeout(() => {
                onClose();
                setSaveSuccess(false);
                setFormData({ title_about: '', industry: 'General', objective: '' });
            }, 2000);

        } catch (e) {
            console.error("Error saving presentation:", e);
            setError((e as Error).message || "An unknown error occurred while saving.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const isSaveDisabled = isLoading || !formData.title_about.trim() || saveSuccess;

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div
                className="bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-lg w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col max-h-[90vh]"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Save Presentation</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                </header>

                <main className="space-y-4 overflow-y-auto pr-2">
                    <div>
                        <label htmlFor="title_about" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Title*</label>
                        <input 
                            id="title_about"
                            name="title_about" 
                            value={formData.title_about} 
                            onChange={handleInputChange} 
                            placeholder="e.g., Q4 Marketing Kickoff"
                            className="mt-1 w-full bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                    </div>
                    
                    <div>
                        <label htmlFor="industry" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Industry / Function</label>
                        <select id="industry" name="industry" value={formData.industry} onChange={handleInputChange} className="mt-1 w-full bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                            {comprehensiveIndustries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="objective" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Objective</label>
                        <textarea 
                            id="objective"
                            name="objective" 
                            value={formData.objective} 
                            onChange={handleInputChange} 
                            rows={3} 
                            placeholder="A brief description of this presentation's goal..."
                            className="mt-1 w-full bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                    </div>

                    {error && <p className="text-red-500 text-sm text-center bg-red-100 dark:bg-red-900/50 p-3 rounded-lg">{error}</p>}
                </main>

                <footer className="mt-6 flex justify-end gap-3 flex-shrink-0">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleSave} disabled={isSaveDisabled} className={`px-4 py-2 rounded-lg text-white font-semibold transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed min-w-[120px]
                        ${saveSuccess ? 'bg-green-500' : 'bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400'}`}>
                        {isLoading ? (
                            <>
                                <SparklesIcon className="w-5 h-5 animate-spin" />
                                Saving...
                            </>
                        ) : saveSuccess ? (
                            <>
                                <CheckCircleIcon className="w-5 h-5" />
                                Saved!
                            </>
                        ) : (
                            <>
                                <SaveIcon className="w-5 h-5" />
                                {editingTemplate ? 'Update' : 'Save'}
                            </>
                        )}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default SavePresentationModal;
