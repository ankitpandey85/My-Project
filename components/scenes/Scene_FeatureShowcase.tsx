import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import MediaDisplay from '../MediaDisplay';
import { AnimatedListItem } from '../AnimatedListItem';
import { FeatureListCard, Feature } from '../FeatureListCard';

interface SceneProps {
  isActive: boolean;
  media?: { src: string; alt?: string; type?: 'image' | 'video' };
  data?: {
    features: Feature[];
    bullets?: {
        title: string;
        points: string[];
    }
  };
}

const Scene_FeatureShowcase: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, gradient, title, data, media }) => {
  return (
    <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} p-6 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <div className="relative z-10 w-full max-w-4xl mx-auto">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-12 text-center"
            stagger={80}
            delay={200}
        />
        
        <div className="flex flex-col items-center gap-12">
            {data?.features && (
                <div className="w-full max-w-2xl">
                    <FeatureListCard features={data.features} isActive={isActive} />
                </div>
            )}
            
            {media?.src ? (
                 <div className={`relative z-0 aspect-video w-full max-w-2xl h-auto rounded-2xl shadow-2xl overflow-hidden transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '300ms' }}>
                    <MediaDisplay media={media} isActive={isActive} layout="split" />
                </div>
            ) : data?.bullets && (
                <div className={`transition-all duration-700 ease-out max-w-2xl w-full ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: '400ms'}}>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">{data.bullets.title}</h3>
                    <ul className="space-y-4">
                        {data.bullets.points.map((point, index) => (
                            <AnimatedListItem key={index} isActive={isActive} delay={`${600 + index * 150}ms`} iconClassName="text-violet-500">
                               {point}
                            </AnimatedListItem>
                        ))}
                    </ul>
                </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default Scene_FeatureShowcase;