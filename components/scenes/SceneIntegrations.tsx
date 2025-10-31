

import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { HubspotIcon } from '../icons/HubspotIcon';
import { SalesforceIcon } from '../icons/SalesforceIcon';
import { N8nIcon } from '../icons/N8nIcon';
import { GoogleSheetsIcon } from '../icons/GoogleSheetsIcon';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const integrations = [
    { name: 'Salesforce', icon: <SalesforceIcon className="h-12 w-12 sm:h-16 sm:w-16" /> },
    { name: 'Hubspot', icon: <HubspotIcon className="h-12 w-12 sm:h-16 sm:w-16" /> },
    { name: 'n8n', icon: <N8nIcon className="h-12 w-12 sm:h-16 sm:w-16" /> },
    { name: 'Google Sheets', icon: <GoogleSheetsIcon className="h-12 w-12 sm:h-16 sm:w-16" /> },
    { name: '350+ Apps', icon: <div className="text-3xl sm:text-4xl font-bold text-slate-600 dark:text-slate-300">350+</div>, isText: true },
];

const Scene_IntegrationLogos: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';
  
  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 text-center overflow-hidden pt-16`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto px-4">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
            stagger={80}
            delay={200}
        />
        <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
        </div>
        
        <div className="mt-12 sm:mt-16 w-full">
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                {integrations.map((integration, index) => (
                    <div 
                        key={integration.name} 
                        className={`flex flex-col items-center transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                        style={{ transitionDelay: `${400 + index * 100}ms` }}
                        title={integration.name}
                    >
                        <div className={`w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm rounded-full shadow-lg border border-slate-200 dark:border-slate-700`}>
                            {integration.icon}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_IntegrationLogos;
