
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { AIIcon } from '../icons/AIIcon';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const ChatBubble: React.FC<{
  author: string;
  message: string;
  alignment: 'left' | 'right';
  delay: string;
  isActive: boolean;
  className?: string;
  isAI?: boolean;
}> = ({ author, message, alignment, delay, isActive, className, isAI }) => {
  const isLeft = alignment === 'left';
  
  const bubbleClasses = isLeft
    ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-tr-2xl rounded-tl-2xl rounded-br-2xl'
    : 'bg-purple-500 text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl';

  const transitionClasses = isLeft
    ? `transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}`
    : `transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'}`;

  return (
    <div className={`flex ${isLeft ? 'justify-start' : 'justify-end'} ${transitionClasses}`} style={{ transitionDelay: delay }}>
      <div className={`relative py-2 px-4 shadow-md max-w-[80%] ${bubbleClasses} ${className}`}>
        <p className={`font-bold text-sm flex items-center gap-1.5 ${isLeft ? 'text-slate-600 dark:text-slate-400' : 'text-purple-100'}`}>
          {isAI && <AIIcon className="w-4 h-4 text-purple-200" />}
          {author}
        </p>
        <p>{message}</p>
      </div>
    </div>
  );
};


const Scene_ChatConversation: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';
  
  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-24 sm:pt-32 ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className="flex flex-col items-center gap-12 md:gap-16 max-w-7xl mx-auto z-10 px-4">
        <div className="text-center">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
          </div>
        </div>

        <div className="w-full max-w-sm lg:max-w-md mx-auto">
            <div className="bg-white/30 dark:bg-slate-800/30 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                <div className="space-y-4">
                    <ChatBubble
                        isActive={isActive}
                        delay="500ms"
                        author="Customer"
                        message="हाय, मुझे अपने ऑर्डर #12345 का स्टेटस जानना है।"
                        alignment="left"
                    />
                    <ChatBubble
                        isActive={isActive}
                        delay="800ms"
                        author="वॉटसफॉर्म AI"
                        isAI={true}
                        message="ज़रूर! आपका ऑर्डर #12345 जिसमें 'Pro Widget' है, शिप कर दिया गया है और मंगलवार, 5 PM तक पहुंचने की उम्मीद है।"
                        alignment="right"
                    />
                     <ChatBubble
                        isActive={isActive}
                        delay="1100ms"
                        author="Customer"
                        message="बहुत बढ़िया, धन्यवाद!"
                        alignment="left"
                    />
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_ChatConversation;
