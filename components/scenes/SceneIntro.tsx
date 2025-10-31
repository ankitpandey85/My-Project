

import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import DecorativeBlobs from '../DecorativeBlobs';
import MediaDisplay from '../MediaDisplay';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
  media?: {
      type: 'image' | 'video';
      src: string;
      alt?: string;
  };
  secondarySubtitle?: string;
  theme?: 'light' | 'dark';
}

const Scene_Hero: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, media, title, subtitle, secondarySubtitle, gradient, theme }) => {
  const hasMedia = media?.src;
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} text-center overflow-hidden px-8 sm:px-12 md:px-16 ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Always render media as a full-screen background if it exists */}
      {hasMedia && <MediaDisplay media={media} isActive={isActive} layout="background" />}
      
      <WhiteGlow />
      {/* Only show decorative blobs if there's no background media to avoid visual clutter */}
      {!hasMedia && <DecorativeBlobs isActive={isActive} />}
      
      {/* Always render text content on top */}
      <div className="relative z-10 flex flex-col items-center w-full">
         {title && (
            <AnimatedTitle
              as="h1"
              isActive={isActive}
              text={title}
              className={`text-4xl sm:text-5xl md:text-6xl font-black leading-tight max-w-4xl text-shadow break-words ${hasMedia ? 'text-white' : 'text-slate-900 dark:text-slate-50'}`}
              stagger={80}
              delay={200}
            />
        )}
        {subtitle && (
            <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
                <p className={`mt-6 text-lg sm:text-xl max-w-2xl ${hasMedia ? 'text-slate-200 text-shadow-sm' : 'text-slate-600 dark:text-slate-400'}`} dangerouslySetInnerHTML={{ __html: subtitle }}></p>
            </div>
        )}
        {secondarySubtitle && (
           <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '600ms' }}>
              <p className={`mt-4 text-md sm:text-lg max-w-2xl ${hasMedia ? 'text-slate-300 text-shadow-sm' : 'text-slate-500 dark:text-slate-500'}`} dangerouslySetInnerHTML={{ __html: secondarySubtitle }}></p>
           </div>
        )}
      </div>
    </section>
  );
};

export default Scene_Hero;
