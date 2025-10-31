
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';

interface SceneProps {
  isActive: boolean;
  media?: SceneData['media'];
  isPreview?: boolean;
}

const ChatBubble: React.FC<{
  author: string;
  message: string;
  alignment: 'left' | 'right';
  delay: string;
  isActive: boolean;
  className?: string;
}> = ({ author, message, alignment, delay, isActive, className }) => {
  const isLeft = alignment === 'left';
  
  const bubbleClasses = isLeft
    ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-tr-2xl rounded-tl-2xl rounded-br-2xl'
    : 'bg-emerald-500 text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl';

  const transitionClasses = isLeft
    ? `transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}`
    : `transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'}`;

  return (
    <div className={`flex ${isLeft ? 'justify-start' : 'justify-end'} ${transitionClasses}`} style={{ transitionDelay: delay }}>
      <div className={`relative py-2 px-4 shadow-md max-w-[80%] ${bubbleClasses} ${className}`}>
        <p className={`font-bold text-sm ${isLeft ? 'text-slate-600 dark:text-slate-400' : 'text-emerald-100'}`}>{author}</p>
        <p>{message}</p>
      </div>
    </div>
  );
};


const Scene_ProblemStatement: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, media }) => {
  const imageUrl = media?.src || "/files/likegoogle1.png";
  const imageAlt = media?.alt || "वॉटसफॉर्म - Google Forms जैसा, WhatsApp के लिए बनाया गया";
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-24 sm:pt-32 ${gradient} text-center overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className="relative z-10 flex flex-col items-center w-full px-8 sm:px-10 lg:px-16">
        <img
          src={imageUrl}
          alt={imageAlt}
          className={`w-full max-w-lg md:max-w-xl lg:max-w-2xl transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} dark:invert`}
          style={{ transitionDelay: '200ms' }}
        />

        <div className="mt-8 w-full max-w-lg md:max-w-xl lg:max-w-2xl space-y-4">
            <ChatBubble
                isActive={isActive}
                delay="500ms"
                author="आप"
                message="आपकी ज़रूरत क्या है?"
                alignment="left"
            />
            <ChatBubble
                isActive={isActive}
                delay="800ms"
                author="वॉटसफॉर्म"
                message="कृपया एक छोटा सा फ़ॉर्म भरें ताकि हम मदद कर सकें।"
                alignment="right"
            />
        </div>

      </div>
    </section>
  );
};

export default Scene_ProblemStatement;