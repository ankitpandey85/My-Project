import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { FormIcon } from '../icons/FormIcon';
import { WorkflowIcon } from '../icons/WorkflowIcon';
import { ChatIcon } from '../icons/ChatIcon';
import { AIIcon } from '../icons/AIIcon';
import { AnimatedConnector } from '../AnimatedConnector';
import { Logo } from '../icons/Logo';
import { AnimatedListItem } from '../AnimatedListItem';
import { UserIcon } from '../icons/UserIcon';
import { BuildingIcon } from '../icons/BuildingIcon';
import { LayersIcon } from '../icons/LayersIcon';

interface SceneProps {
  isActive: boolean;
  data?: {
    nodes: { title: string; icon: string }[];
    centerNode?: { title: string; icon: string };
    bullets?: { title: string; points: string[] };
  };
  viewType?: 'fullscreen' | 'desktop' | 'tablet' | 'mobile';
}

const iconComponents: { [key: string]: React.FC<any> } = {
    FormIcon: (props) => <FormIcon {...props} className="w-14 h-14 sm:w-20 sm:h-20 text-red-500 dark:text-red-400" />,
    WorkflowIcon: (props) => <WorkflowIcon {...props} className="w-14 h-14 sm:w-20 sm:h-20 text-sky-500 dark:text-sky-400" />,
    ChatIcon: (props) => <ChatIcon {...props} className="w-14 h-14 sm:w-20 sm:h-20 text-teal-500 dark:text-teal-400" />,
    AIIcon: (props) => <AIIcon {...props} className="w-14 h-14 sm:w-20 sm:h-20 text-purple-500 dark:text-purple-400" />,
    UserIcon: (props) => <UserIcon {...props} className="w-14 h-14 sm:w-20 sm:h-20 text-violet-500 dark:text-violet-400" />,
    BuildingIcon: (props) => <BuildingIcon {...props} className="w-14 h-14 sm:w-20 sm:h-20 text-violet-500 dark:text-violet-400" />,
    LayersIcon: (props) => <LayersIcon {...props} className="w-14 h-14 sm:w-20 sm:h-20 text-violet-500 dark:text-violet-400" />,
    Logo: (props) => <Logo {...props} className="h-10 dark:invert" />,
};

const defaultNodes = [
    { icon: 'FormIcon', title: 'Forms', position: 'top-0 left-1/2 -translate-x-1/2', delay: '500ms' },
    { icon: 'WorkflowIcon', title: 'Flows', position: 'right-0 top-1/2 -translate-y-1/2', delay: '700ms' },
    { icon: 'ChatIcon', title: 'Team Inbox', position: 'bottom-0 left-1/2 -translate-x-1/2', delay: '900ms' },
    { icon: 'AIIcon', title: 'AI Chatbot', position: 'left-0 top-1/2 -translate-y-1/2', delay: '1100ms' },
];

const EngineNode: React.FC<{ icon: React.ReactNode; title: string; delay: string; isActive: boolean, className?: string }> = ({ icon, title, delay, isActive, className }) => {
    return (
        <div className={`absolute flex flex-col items-center transition-all duration-1000 ease-out ${className} ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: delay}}>
            <div className="w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center bg-white/50 dark:bg-slate-800/50 backdrop-blur-md rounded-full shadow-lg border-2 border-slate-200 dark:border-slate-700">
                {icon}
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200">{title}</h3>
        </div>
    );
}

const Scene_Diagram: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, gradient, title, subtitle, data, viewType = 'desktop' }) => {
    
    const isCustom = !!data;
    const isForcedMobile = viewType === 'mobile' || viewType === 'tablet';

    const nodes = isCustom ? data.nodes.map((node, i) => {
        const positions = [
            'top-0 left-1/2 -translate-x-1/2', // top
            'right-0 top-1/2 -translate-y-1/2', // right
            'bottom-0 left-1/2 -translate-x-1/2', // bottom
            'left-0 top-1/2 -translate-y-1/2', // left
        ];
        return { ...node, position: positions[i % 4], delay: `${500 + i * 200}ms` };
    }) : defaultNodes;

    const CenterIconComponent = data?.centerNode?.icon ? iconComponents[data.centerNode.icon] : null;

    const renderTextContent = () => (
        <div className={isCustom && !isForcedMobile ? 'lg:text-left' : 'text-center'}>
            <AnimatedTitle 
                as="h2"
                isActive={isActive}
                text={title || ''}
                className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
                stagger={80}
                delay={200}
            />
            <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
              <p className={`mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed ${isCustom && !isForcedMobile ? 'lg:mx-0' : ''}`}>
                {subtitle}
              </p>
            </div>
            {isCustom && data.bullets && (
                 <ul className={`mt-8 space-y-3 text-slate-700 dark:text-slate-300 text-left text-lg sm:text-xl max-w-md mx-auto ${!isForcedMobile ? 'lg:mx-0' : ''} ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                    <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 mb-4">{data.bullets.title}</h3>
                    {data.bullets.points.map((bullet, index) => (
                        <AnimatedListItem key={index} isActive={isActive} delay={`${500 + index * 150}ms`} iconClassName="text-violet-500 dark:text-violet-400">
                            {bullet}
                        </AnimatedListItem>
                    ))}
                </ul>
            )}
        </div>
    );

    const renderMobileDiagram = () => (
        <div className="grid grid-cols-2 gap-x-4 gap-y-12">
            {nodes.map(node => {
                const IconComponent = iconComponents[node.icon];
                return (
                    <div key={node.title} className={`flex flex-col items-center transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: node.delay}}>
                        <div className="w-28 h-28 flex items-center justify-center bg-white/50 dark:bg-slate-800/50 backdrop-blur-md rounded-full shadow-lg border-2 border-slate-200 dark:border-slate-700">
                            {IconComponent && <IconComponent />}
                        </div>
                        <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-slate-200 text-center">{node.title}</h3>
                    </div>
                );
            })}
        </div>
    );

    const renderDesktopDiagram = () => (
        <div className={`relative flex items-center justify-center ${isCustom ? 'h-full' : 'h-96 sm:h-[30rem]'}`}>
            <div className={`absolute w-16 h-16 bg-violet-400/50 rounded-full blur-xl transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-125' : 'opacity-0 scale-0'}`} style={{transitionDelay: '1200ms'}}></div>
            <div className={`absolute w-40 h-40 bg-violet-500/10 dark:bg-violet-400/10 rounded-full transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{transitionDelay: '800ms'}}></div>

            {CenterIconComponent ? (
                <div className={`absolute w-32 h-32 bg-white dark:bg-slate-800 rounded-full flex flex-col items-center justify-center text-center shadow-lg transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: '600ms'}}>
                    <CenterIconComponent />
                    {data.centerNode?.title && <p className="text-xs font-bold text-violet-500 dark:text-violet-400 mt-1 tracking-wider">{data.centerNode.title}</p>}
                </div>
            ) : (
                <div className={`absolute w-8 h-8 bg-violet-300 rounded-full transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{transitionDelay: '1000ms'}}></div>
            )}
            
            {nodes.map(node => {
                const IconComponent = iconComponents[node.icon];
                return (
                    <EngineNode 
                        key={node.title} 
                        isActive={isActive} 
                        delay={node.delay} 
                        icon={IconComponent && <IconComponent />} 
                        title={node.title} 
                        className={node.position} 
                    />
                );
            })}
            
            <div className="absolute inset-0 z-[-1] flex items-center justify-center transform scale-75 sm:scale-100">
                <div className="relative w-full h-full">
                    {nodes.map((node, index) => {
                        const angle = (360 / nodes.length) * index - 90;
                        return (
                            <div key={node.title} className="absolute top-1/2 left-1/2 w-1/2 h-0.5 origin-left" style={{ transform: `rotate(${angle}deg)`}}>
                                <AnimatedConnector isActive={isActive} delay={`${1000 + index * 100}ms`} orientation="horizontal" color="rgba(156, 163, 175, 0.3)" />
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );

    return (
    <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden pt-24 sm:pt-32`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className={`relative z-10 flex flex-col items-center w-full text-center max-w-7xl mx-auto ${isCustom && !isForcedMobile ? 'grid grid-cols-1 lg:grid-cols-2 gap-y-16 lg:gap-16 lg:items-center' : 'gap-y-12'}`}>
        {renderTextContent()}
        <div className="mt-12 w-full lg:mt-0">
          <div className={isForcedMobile ? '' : 'lg:hidden'}>{renderMobileDiagram()}</div>
          <div className={isForcedMobile ? 'hidden' : 'hidden lg:block'}>{renderDesktopDiagram()}</div>
        </div>
      </div>
    </section>
  );
};

export default Scene_Diagram;