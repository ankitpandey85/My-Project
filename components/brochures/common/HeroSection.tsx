import React from 'react';
import { Logo } from '../../icons/Logo';
import { PlusIcon } from '../../icons/PlusIcon';

interface HeroSectionProps {
    industry: string;
    title: string;
    subtitle: string;
    backgroundImage: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ industry, title, subtitle, backgroundImage }) => (
    <section className="brochure-section relative bg-slate-900 text-white">
        <div className="absolute inset-0">
            <img 
                src={backgroundImage} 
                alt={`${industry} Business`}
                className="w-full h-full object-cover opacity-30"
            />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
            <div className="md:w-3/4 lg:w-2/3">
                 <div className="flex items-center gap-4 mb-6">
                    <Logo className="h-10 sm:h-12 dark:invert" />
                    <PlusIcon className="h-6 sm:h-8 text-slate-400" />
                    <img src="https://web.waflow.in/files/wa.png" alt="WhatsApp Logo" className="h-10 sm:h-12" />
                </div>
                <p className="text-sm font-bold uppercase tracking-wider text-violet-300">
                    WhatsForm for {industry}
                </p>
                <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight text-shadow" dangerouslySetInnerHTML={{ __html: title }} />
                <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl">
                    {subtitle}
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                     <a href="https://whatsform.in/signup/" target="_blank" rel="noopener noreferrer" className="inline-block bg-violet-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-violet-700 transition-all duration-300 transform hover:scale-105">Start Your 14-Day Trial</a>
                     <a href="https://whatsform.in/book-demo/" target="_blank" rel="noopener noreferrer" className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">Book a Demo</a>
                </div>
            </div>
        </div>
    </section>
);