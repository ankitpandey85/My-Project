
import React from 'react';
import { WorkflowIcon } from '../icons/WorkflowIcon';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { FormIcon } from '../icons/FormIcon';
import SceneHeader from '../SceneHeader';
import { AnimatedCheckmarkIcon } from '../icons/AnimatedCheckmarkIcon';
import { AnimatedConnector } from '../AnimatedConnector';
import { SceneData } from '../../data/sceneData';

interface SceneProps {
  isActive: boolean;
  media?: SceneData['media'];
  isPreview?: boolean;
}

const AnimatedListItem: React.FC<{ isActive: boolean; delay: string; children: React.ReactNode; }> = ({ isActive, delay, children }) => (
    <li className={`flex items-start space-x-3 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: delay }}>
        <AnimatedCheckmarkIcon isActive={isActive} delay={delay} className="w-6 h-6 text-amber-500 dark:text-pink-400 mt-1 flex-shrink-0" />
        <span>{children}</span>
    </li>
);

const SceneFlowBuilder: React.FC<SceneProps & Partial<Omit<SceneData, 'id' | 'component'>>> = ({ isActive, isPreview, media }) => {
  const imageUrl = media?.src || "/files/6.png";
  const imageAlt = media?.alt || "JCAF Automation Example";
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex items-start justify-center pt-24 sm:pt-32 bg-gradient-to-br from-slate-50 via-gray-100 to-zinc-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900 p-4 sm:p-8 overflow-hidden`}>
        <SceneHeader isActive={isActive} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto z-10 px-4">
            <div className="text-left">
                <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: '150ms'}}>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight">
                    अपना पूरा <span className="text-amber-500 dark:text-pink-400">वर्कफ़्लो ऑटोमेट करें।</span>
                    </h2>
                    <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-md">
                    पावरफुल वर्कफ़्लोज़ बनाएं, मैनेज करें और ट्रिगर करें, बिना उन ऐप्स को छोड़े जिन्हें आप हर दिन इस्तेमाल करते हैं।
                    </p>
                </div>
                <ul className="mt-8 space-y-4 text-slate-700 dark:text-slate-300 text-lg sm:text-xl max-w-md">
                    <AnimatedListItem isActive={isActive} delay="250ms">अपने CRM या स्प्रेडशीट से फ़्लोज़ ट्रिगर करें।</AnimatedListItem>
                    <AnimatedListItem isActive={isActive} delay="500ms">सीधे अपने डेस्कटॉप पर नोटिफ़िकेशन्स पाएं।</AnimatedListItem>
                    <AnimatedListItem isActive={isActive} delay="750ms">पावरफुल इंटीग्रेशन के साथ किसी भी ऐप से कनेक्ट करें।</AnimatedListItem>
                </ul>
            </div>
            
            <div className={`relative w-full h-auto flex items-center justify-center transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: '400ms'}}>
                <img
                    src={imageUrl}
                    alt={imageAlt}
                    className="w-full h-auto max-w-lg rounded-lg shadow-2xl border border-slate-200 dark:border-slate-700"
                />
            </div>
        </div>
    </section>
  );
};

export default SceneFlowBuilder;