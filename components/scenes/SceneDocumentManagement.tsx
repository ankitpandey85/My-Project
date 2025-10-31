
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { DocumentIcon } from '../icons/DocumentIcon';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const DocumentRow: React.FC<{ name: string, type: string, size: string, delay: string, isActive: boolean }> = ({ name, type, size, delay, isActive }) => (
    <div className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-500 ease-out bg-white/40 dark:bg-slate-700/40 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: delay }}>
        <DocumentIcon className="w-6 h-6 text-cyan-500 dark:text-sky-400 flex-shrink-0" />
        <p className="flex-1 font-medium text-slate-800 dark:text-slate-100 truncate">{name}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">{type}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{size}</p>
    </div>
);

const SceneDocumentManagement: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';
  
  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-24 sm:pt-32 ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className="flex flex-col items-center gap-12 md:gap-16 max-w-7xl mx-auto z-10 px-4 w-full">
        <div className="text-center">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
          </div>
        </div>

        <div className={`w-full max-w-md lg:max-w-lg mx-auto bg-white/20 dark:bg-slate-800/20 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-lg border border-slate-200 dark:border-slate-700 transition-all duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '300ms'}}>
            <div className="space-y-3">
                <DocumentRow isActive={isActive} delay="500ms" name="Patient_Report_AB123.pdf" type="PDF" size="1.2MB" />
                <DocumentRow isActive={isActive} delay="600ms" name="ID_Proof_Aadhaar.jpg" type="JPEG" size="850KB" />
                <DocumentRow isActive={isActive} delay="700ms" name="Invoice_March_2024.docx" type="DOCX" size="45KB" />
                <DocumentRow isActive={isActive} delay="800ms" name="Client_Agreement_Final.pdf" type="PDF" size="2.5MB" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default SceneDocumentManagement;
