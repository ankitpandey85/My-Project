
import React from 'react';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { VolumeUpIcon } from './icons/VolumeUpIcon';
import { VolumeOffIcon } from './icons/VolumeOffIcon';
import { MenuIcon } from './icons/MenuIcon';
import { useLanguage } from '../context/LanguageContext';
import { DesktopIcon } from './icons/DesktopIcon';
import { TabletIcon } from './icons/TabletIcon';
import { MobileIcon } from './icons/MobileIcon';
import { ExpandIcon } from './icons/ExpandIcon';

interface ControlsProps {
    onNext: () => void;
    onPrev: () => void;
    activeSceneIndex: number;
    sceneCount: number;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    isMuted: boolean;
    onToggleMute: () => void;
    onOpenMenu: () => void;
    viewType: 'fullscreen' | 'desktop' | 'tablet' | 'mobile';
    onViewChange: (view: 'fullscreen' | 'desktop' | 'tablet' | 'mobile') => void;
}

const ControlButton: React.FC<{
    onClick: () => void;
    children: React.ReactNode;
    ariaLabel: string;
    disabled?: boolean;
    title?: string;
    isActive?: boolean;
}> = ({ onClick, children, ariaLabel, disabled, title, isActive }) => (
    <button
        onClick={onClick}
        aria-label={ariaLabel}
        disabled={disabled}
        title={title}
        className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-opacity-75
        ${isActive ? 'bg-white/90 dark:bg-slate-700/90 ring-2 ring-violet-500' : 'bg-white/50 dark:bg-slate-800/50 hover:bg-white/80 dark:hover:bg-slate-700/80'}
        text-slate-700 dark:text-slate-300 focus:ring-slate-500 dark:focus:ring-slate-400
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white/50 dark:disabled:hover:bg-slate-800/50`}
    >
        {children}
    </button>
);


const Controls: React.FC<ControlsProps> = ({ onNext, onPrev, activeSceneIndex, sceneCount, theme, onToggleTheme, isMuted, onToggleMute, onOpenMenu, viewType, onViewChange }) => {
    const { t } = useLanguage();
    
    const themeToggleTitle = theme === 'light' ? t('switchToDarkMode') : t('switchToLightMode');
    const muteToggleTitle = isMuted ? t('unmuteAudio') : t('muteAudio');
    
    const isFirstScene = activeSceneIndex === 0;
    const isLastScene = activeSceneIndex === sceneCount - 1;

    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center flex-wrap gap-2 sm:gap-4 p-2 bg-white/30 rounded-full backdrop-blur-lg border border-slate-200 dark:bg-slate-800/30 dark:border-slate-700">
            
            <div className="absolute right-[calc(100%+0.5rem)] hidden sm:flex items-center space-x-2">
                 <ControlButton onClick={() => onViewChange('fullscreen')} ariaLabel={'Fullscreen View'} title={'Fullscreen View'} isActive={viewType === 'fullscreen'}>
                    <ExpandIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                </ControlButton>
                <ControlButton onClick={() => onViewChange('desktop')} ariaLabel={'Desktop View'} title={'Desktop View'} isActive={viewType === 'desktop'}>
                    <DesktopIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                </ControlButton>
                <ControlButton onClick={() => onViewChange('tablet')} ariaLabel={'Tablet View'} title={'Tablet View'} isActive={viewType === 'tablet'}>
                    <TabletIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                </ControlButton>
                <ControlButton onClick={() => onViewChange('mobile')} ariaLabel={'Mobile View'} title={'Mobile View'} isActive={viewType === 'mobile'}>
                    <MobileIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                </ControlButton>
            </div>

            <ControlButton onClick={onPrev} ariaLabel={t('prevScene')} title={t('prevScene')} disabled={isFirstScene}>
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </ControlButton>

             <ControlButton 
                onClick={onToggleTheme} 
                ariaLabel={themeToggleTitle}
                title={themeToggleTitle}
             >
                {theme === 'light' ? <MoonIcon className="w-5 h-5 sm:w-6 sm:h-6" /> : <SunIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
            </ControlButton>

            <ControlButton onClick={onToggleMute} ariaLabel={muteToggleTitle} title={muteToggleTitle}>
                {isMuted ? <VolumeOffIcon className="w-5 h-5 sm:w-6 sm:h-6" /> : <VolumeUpIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
            </ControlButton>

            <ControlButton onClick={onNext} ariaLabel={t('nextScene')} title={t('nextScene')} disabled={isLastScene}>
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </ControlButton>

            <div className="absolute left-[calc(100%+0.5rem)]">
                <ControlButton onClick={onOpenMenu} ariaLabel={t('openNavMenu')} title={t('openNavMenu')}><MenuIcon className="w-5 h-5 sm:w-6 sm:h-6" /></ControlButton>
            </div>
        </div>
    );
};

export default Controls;