

import React, { useEffect, useRef } from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const SceneVideo: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle, media }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play().catch(error => {
          console.log("Video autoplay was prevented:", error);
        });
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isActive]);
  
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} text-slate-800 dark:text-slate-200 p-4 sm:p-8 text-center overflow-hidden pt-16`}>
      <WhiteGlow />
        
      <div className="relative z-10 flex flex-col items-center px-4 w-full max-w-4xl">
        {title && (
            <AnimatedTitle
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight max-w-4xl text-shadow"
              stagger={80}
              delay={200}
            />
        )}

        {subtitle && (
            <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
                <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl" dangerouslySetInnerHTML={{ __html: subtitle }}></p>
            </div>
        )}
        
        {media?.src && (
             <div className={`mt-8 w-full aspect-video rounded-xl shadow-2xl overflow-hidden border-4 border-white dark:border-slate-700 bg-black transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '600ms' }}>
                <video
                    ref={videoRef}
                    src={media.src}
                    controls
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-contain"
                />
            </div>
        )}
      </div>
    </section>
  );
};

export default SceneVideo;
