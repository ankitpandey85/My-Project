
import React from 'react';
import { Logo } from './icons/Logo';
import { PresentationIcon } from './icons/PresentationIcon';
import { BrochureIcon } from './icons/BrochureIcon';
import { VideoIcon } from './icons/VideoIcon';
import { useLanguage } from '../context/LanguageContext';
import { CaseStudyIcon } from './icons/CaseStudyIcon';
import { useSettings } from '../context/SettingsContext';
import { MoonIcon } from './icons/MoonIcon';
import { SunIcon } from './icons/SunIcon';
import { FilmIcon } from './icons/FilmIcon';
import { LayersIcon } from './icons/LayersIcon';
import { ImageIcon } from './icons/ImageIcon';
import { XIcon } from './icons/XIcon';

type ViewMode = 'presentation' | 'brochure' | 'product_demos' | 'case_studies' | 'video_editor' | 'scenes' | 'media_library' | 'video_templates' | 'case_study_page';

interface SidebarProps {
    currentView: ViewMode;
    onViewChange: (view: ViewMode) => void;
    isOpen: boolean;
    onClose: () => void;
    onLogoClick?: () => void;
}

const NavButton: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`flex items-center w-full px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                isActive
                ? 'bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
            }`}
        >
            <div className="mr-3">{icon}</div>
            <span className="font-semibold">{label}</span>
        </button>
    );
}

const ThemeSwitcher: React.FC = () => {
    const { state: { theme }, dispatch } = useSettings();
    const { t } = useLanguage();

    return (
        <button
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            className="w-full flex items-center px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label={theme === 'light' ? t('switchToDarkMode') : t('switchToLightMode')}
        >
            {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            <span className="ml-3 font-semibold text-sm">{theme === 'light' ? t('switchToDarkMode') : t('switchToLightMode')}</span>
        </button>
    );
}


const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isOpen, onClose, onLogoClick }) => {
    const { t } = useLanguage();

    const handleViewChangeAndClose = (view: ViewMode) => {
        onViewChange(view);
        onClose();
    };

    return (
        <>
            {/* Mobile overlay */}
            <div 
                className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>

            <aside className={`
                w-4/5 max-w-md sm:w-96 h-screen bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 
                flex flex-col p-4 flex-shrink-0
                transform transition-transform duration-300 ease-in-out
                fixed inset-y-0 left-0 z-50 md:relative md:translate-x-0
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-2 mb-6 flex justify-between items-center">
                    <button 
                        onClick={onLogoClick}
                        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md"
                        aria-label="Back to language selection"
                    >
                        <Logo className="h-9" />
                    </button>
                    <button onClick={onClose} className="md:hidden p-2 rounded-full text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700" aria-label="Close menu">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <nav className="flex flex-col space-y-2">
                    <NavButton
                        label={t('presentations')}
                        icon={<PresentationIcon className="w-6 h-6" />}
                        isActive={currentView === 'presentation'}
                        onClick={() => handleViewChangeAndClose('presentation')}
                    />
                    <NavButton
                        label={t('landingPages')}
                        icon={<BrochureIcon className="w-6 h-6" />}
                        isActive={currentView === 'brochure'}
                        onClick={() => handleViewChangeAndClose('brochure')}
                    />
                    <NavButton
                        label={t('productDemos')}
                        icon={<VideoIcon className="w-6 h-6" />}
                        isActive={currentView === 'product_demos'}
                        onClick={() => handleViewChangeAndClose('product_demos')}
                    />
                    <NavButton
                        label={t('caseStudies')}
                        icon={<CaseStudyIcon className="w-6 h-6" />}
                        isActive={currentView === 'case_studies' || currentView === 'case_study_page'}
                        onClick={() => handleViewChangeAndClose('case_studies')}
                    />
                     <NavButton
                        label={t('scenes')}
                        icon={<LayersIcon className="w-6 h-6" />}
                        isActive={currentView === 'scenes'}
                        onClick={() => handleViewChangeAndClose('scenes')}
                    />
                    <NavButton
                        label={t('videoTemplates')}
                        icon={<LayersIcon className="w-6 h-6" />}
                        isActive={currentView === 'video_templates'}
                        onClick={() => handleViewChangeAndClose('video_templates')}
                    />
                     <NavButton
                        label={t('videoEditor')}
                        icon={<FilmIcon className="w-6 h-6" />}
                        isActive={currentView === 'video_editor'}
                        onClick={() => handleViewChangeAndClose('video_editor')}
                    />
                     <NavButton
                        label={t('mediaLibrary')}
                        icon={<ImageIcon className="w-6 h-6" />}
                        isActive={currentView === 'media_library'}
                        onClick={() => handleViewChangeAndClose('media_library')}
                    />
                </nav>
                <div className="mt-auto pt-4 space-y-2">
                    <ThemeSwitcher />
                </div>
            </aside>
        </>
    );
};

export default Sidebar;