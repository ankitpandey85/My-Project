import React from 'react';
import { SceneData } from '../data/sceneData';

interface ClientLogoProps {
  logo?: SceneData['clientLogo'];
  isActive: boolean;
}

const ClientLogo: React.FC<ClientLogoProps> = ({ logo, isActive }) => {
  if (!logo || !logo.src) {
    return null;
  }

  const content = (
    <>
      <img src={logo.src} alt={logo.alt} className="h-8 sm:h-10 w-auto object-contain" />
      {logo.caption && <span className="ml-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{logo.caption}</span>}
    </>
  );

  const wrapperClasses = `fixed top-6 left-6 z-40 flex items-center bg-white/50 dark:bg-slate-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/80 dark:border-slate-700/80 shadow-sm transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'}`;

  if (logo.href) {
    return (
      <a href={logo.href} target="_blank" rel="noopener noreferrer" className={wrapperClasses}>
        {content}
      </a>
    );
  }

  return <div className={wrapperClasses}>{content}</div>;
};

export default ClientLogo;
