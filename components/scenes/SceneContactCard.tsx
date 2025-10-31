
import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { AnimatedListItem } from '../AnimatedListItem';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { PhoneIcon } from '../icons/PhoneIcon';
import { EmailIcon } from '../icons/EmailIcon';

interface ContactDetails {
    name: string;
    title: string;
    avatarUrl: string;
    tags: string[];
    details: {
        label: string;
        value: string;
        color: string;
    }[];
}

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
  data: {
    contact: ContactDetails;
    bullets: {
        title: string;
        points: string[];
    }
  };
}

const Tag: React.FC<{ children: React.ReactNode, delay: string, isActive: boolean }> = ({ children, delay, isActive }) => (
    <span 
        className={`inline-block bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 text-sm font-semibold px-3 py-1 rounded-full transition-all duration-300 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        style={{ transitionDelay: delay }}
    >
        {children}
    </span>
);

const SceneContactCard: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, data }) => {
  const { contact, bullets } = data;
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-16 text-center"
            stagger={80}
            delay={200}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Contact Card Mockup */}
            <div className={`bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{transitionDelay: '300ms'}}>
                <div className="flex flex-col items-center text-center">
                    <img src={contact.avatarUrl} alt={contact.name} className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-700 shadow-lg mb-4" />
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">{contact.name}</h3>
                    <p className="text-slate-600 dark:text-slate-400 font-medium">{contact.title}</p>
                </div>
                <div className="mt-6 flex justify-center gap-3">
                    <Tag isActive={isActive} delay="500ms">{contact.tags[0]}</Tag>
                    <Tag isActive={isActive} delay="600ms">{contact.tags[1]}</Tag>
                    <Tag isActive={isActive} delay="700ms">{contact.tags[2]}</Tag>
                </div>
                <div className="mt-6 border-t border-slate-200 dark:border-slate-700 pt-6 space-y-3">
                    {contact.details.map((detail, i) => (
                        <div key={detail.label} className="flex justify-between items-center text-lg">
                            <span className="font-semibold text-slate-500 dark:text-slate-400">{detail.label}</span>
                            <span className={`font-bold ${detail.color}`}>{detail.value}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-6 border-t border-slate-200 dark:border-slate-700 pt-6 flex justify-around">
                    <button className="p-3 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300"><WhatsAppIcon className="w-7 h-7" /></button>
                    <button className="p-3 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300"><PhoneIcon className="w-7 h-7" /></button>
                    <button className="p-3 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300"><EmailIcon className="w-7 h-7" /></button>
                </div>
            </div>
            
            {/* Bullets */}
            <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: '500ms'}}>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">{bullets.title}</h3>
                <ul className="space-y-4 text-lg text-slate-600 dark:text-slate-300">
                    {bullets.points.map((point, index) => (
                        <AnimatedListItem key={index} isActive={isActive} delay={`${700 + index * 150}ms`} iconClassName="text-violet-500">
                           {point}
                        </AnimatedListItem>
                    ))}
                </ul>
            </div>
        </div>
      </div>
    </section>
  );
};

export default SceneContactCard;
