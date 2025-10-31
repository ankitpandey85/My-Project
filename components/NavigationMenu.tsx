import React, { useMemo } from 'react';
import { usePresentation } from '../context/PresentationContext';
import { useLanguage } from '../context/LanguageContext';

interface NavigationMenuProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (index: number) => void;
}

const NavigationMenu: React.FC<NavigationMenuProps> = ({ isOpen, onClose, onNavigate }) => {
    const { state } = usePresentation();
    const { scenes, activeSceneIndex } = state;
    const { t } = useLanguage();

    const navItems = useMemo(() => 
        scenes
            .map((scene, index) => ({ ...scene, originalIndex: index }))
            .filter(scene => scene.navTitle),
        [scenes]
    );

    const activeNavIndex = useMemo(() => {
        const currentNavScene = [...navItems].reverse().find(item => activeSceneIndex >= item.originalIndex);
        return currentNavScene ? navItems.indexOf(currentNavScene) : -1;
    }, [activeSceneIndex, navItems]);

    const handleNavigate = (index: number) => {
        onNavigate(index);
        onClose();
    };
    
    if (!isOpen) return null;

    return (
        <div className="menu-backdrop fixed inset-0 z-[100] bg-slate-900/50" onClick={onClose} aria-modal="true" role="dialog">
            <div
                className="menu-panel fixed top-0 right-0 h-full w-[90%] max-w-sm bg-white dark:bg-slate-800 shadow-2xl flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{t('presentationMenu')}</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label={t('closeMenu')}>&times;</button>
                </header>
                
                <nav className="p-4 space-y-2 overflow-y-auto flex-1">
                    {navItems.map((item, index) => (
                        <button
                            key={item.id}
                            onClick={() => handleNavigate(item.originalIndex)}
                            className={`w-full text-left p-3 rounded-lg font-semibold transition-colors duration-200 ${
                                index === activeNavIndex
                                    ? 'bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                            }`}
                        >
                            {item.navTitle}
                        </button>
                    ))}
                </nav>
            </div>
        </div>
    );
};

export default NavigationMenu;