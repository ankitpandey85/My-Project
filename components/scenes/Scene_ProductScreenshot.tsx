import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import MediaDisplay from '../MediaDisplay';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  media?: {
      type: 'image' | 'video';
      src: string;
      alt?: string;
  };
  viewType?: 'fullscreen' | 'desktop' | 'tablet' | 'mobile';
}

const Scene_ProductScreenshot: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, gradient, title, subtitle, media, viewType = 'desktop' }) => {
  const isForcedMobile = viewType === 'mobile' || viewType === 'tablet';

  return (
    <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden pt-24 sm:pt-32`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className={`grid ${isForcedMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-y-12 gap-x-16 items-center max-w-7xl mx-auto z-10 px-4`}>
        <div className={isForcedMobile ? 'text-center' : 'text-center md:text-left'}>
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight break-words"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-md mx-auto md:mx-0 leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
          </div>
        </div>
        
        <div className={`relative w-full max-w-lg lg:max-w-2xl mx-auto h-auto transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: '150ms'}}>
            {media && media.src && (
                <div className="w-full h-auto rounded-xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 dark:brightness-90 dark:contrast-125">
                    <MediaDisplay media={media} isActive={isActive} layout="split" />
                </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default Scene_ProductScreenshot;