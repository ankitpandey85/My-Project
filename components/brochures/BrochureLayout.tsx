import React from 'react';
import { Logo } from '../icons/Logo';
import { useSettings } from '../../context/SettingsContext';
import { MoonIcon } from '../icons/MoonIcon';
import { SunIcon } from '../icons/SunIcon';
import Footer from '../Footer';

interface BrochureLayoutProps {
    children: React.ReactNode;
    onBack: () => void;
}

const BrochureLayout: React.FC<BrochureLayoutProps> = ({ children, onBack }) => {
    const { state: settingsState, dispatch: settingsDispatch } = useSettings();
    const { theme } = settingsState;

    return (
        <div className="h-full w-full flex flex-col bg-white dark:bg-slate-900 animate-fade-in brochure-body overflow-y-auto">
             <header className="no-print sticky top-0 z-50 flex-shrink-0 bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 p-3 flex items-center justify-between shadow-sm">
                <button 
                    onClick={onBack} 
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Back
                </button>
                <div className="flex items-center gap-4">
                    <Logo className="h-8 dark:invert" />
                    <button
                        onClick={() => settingsDispatch({ type: 'TOGGLE_THEME' })}
                        className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        aria-label="Toggle theme"
                    >
                        {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
                    </button>
                </div>
            </header>
            <main id="brochure-content" className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default BrochureLayout;