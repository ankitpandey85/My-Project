import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { MoonIcon } from './icons/MoonIcon';
import { SunIcon } from './icons/SunIcon';

interface PdfViewerProps {
    url: string;
    onBack: () => void;
}

const PdfViewer: React.FC<PdfViewerProps> = ({ url, onBack }) => {
    const { t } = useLanguage();
    const { state: settingsState, dispatch: settingsDispatch } = useSettings();
    const { theme } = settingsState;

    return (
        <div className="h-full w-full flex flex-col bg-slate-200 dark:bg-slate-900 animate-fade-in">
            <header className="flex-shrink-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-3 flex items-center justify-between shadow-sm">
                <button 
                    onClick={onBack} 
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    {t('backToIndustries')}
                </button>
                
                <button
                    onClick={() => settingsDispatch({ type: 'TOGGLE_THEME' })}
                    className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                    aria-label={t('toggleTheme')}
                >
                    {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
                </button>

                <a 
                    href={url} 
                    download="brochure.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors flex items-center gap-2"
                >
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    {t('downloadPdf')}
                </a>
            </header>
            <div className="flex-1 p-4">
                <iframe
                    src={url}
                    title="PDF Brochure Viewer"
                    className="w-full h-full border-0 rounded-lg shadow-inner"
                />
            </div>
        </div>
    );
};

export default PdfViewer;