import React from 'react';
import { SceneData } from '../../../data/sceneData';

interface CtaSectionProps {
    ctaScene: SceneData | undefined;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ ctaScene }) => {
    if (!ctaScene) return null;

    return (
        <section className="brochure-section bg-slate-100 dark:bg-slate-800/80 py-20 text-center px-4">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-50">{ctaScene.title}</h2>
                <p className="mt-4 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{ctaScene.subtitle}</p>
                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <a href="https://whatsform.in/signup/" target="_blank" rel="noopener noreferrer" className="inline-block bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105">Start Your 14-Day Trial</a>
                    <a href="https://whatsform.in/book-demo/" target="_blank" rel="noopener noreferrer" className="inline-block bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-300 transform hover:scale-105">Book a Demo</a>
                </div>
            </div>
        </section>
    );
};