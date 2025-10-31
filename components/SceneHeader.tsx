
import React from 'react';
import { Logo } from './icons/Logo';
import { PlusIcon } from './icons/PlusIcon';
import { useSettings } from '../context/SettingsContext';

interface SceneHeaderProps {
  isActive: boolean;
  theme?: 'light' | 'dark';
}

const SceneHeader: React.FC<SceneHeaderProps> = ({ isActive }) => {
  const { state: settingsState } = useSettings();
  const { websiteUrl } = settingsState;

  const logoContent = (
    <div className="flex items-center space-x-3 sm:space-x-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md px-4 py-2.5 rounded-full border border-slate-200/80 dark:border-slate-700/80 shadow-sm">
      <Logo className="h-7 sm:h-9" />
      <PlusIcon className="h-5 sm:h-6 text-slate-400 dark:text-slate-500" />
      <img src="/files/wa.png" alt="WhatsApp Logo" className="h-7 sm:h-9" />
    </div>
  );

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-20 p-4 sm:p-6 transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'}`}
      aria-hidden={!isActive}
    >
      <div className="max-w-7xl mx-auto flex justify-center lg:justify-start">
        {websiteUrl ? (
          <a href={websiteUrl} target="_blank" rel="noopener noreferrer" aria-label="Home">
            {logoContent}
          </a>
        ) : (
          logoContent
        )}
      </div>
    </header>
  );
};

export default SceneHeader;