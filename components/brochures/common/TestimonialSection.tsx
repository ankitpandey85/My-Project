import React from 'react';
import { QuoteIcon } from '../../icons/QuoteIcon';
import { SceneData } from '../../../data/sceneData';

interface TestimonialSectionProps {
    caseStudyScene: SceneData | undefined;
}

export const TestimonialSection: React.FC<TestimonialSectionProps> = ({ caseStudyScene }) => {
    if (!caseStudyScene?.caseStudy) return null;
    const { quote, cite, customer } = caseStudyScene.caseStudy;
    return (
        <section className="brochure-section py-16 lg:py-24 bg-slate-100 dark:bg-slate-800">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <QuoteIcon className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600" />
                <blockquote className="mt-6">
                    <p className="text-2xl font-medium text-slate-900 dark:text-white">
                        "{quote}"
                    </p>
                </blockquote>
                <footer className="mt-6">
                    <div className="text-base font-semibold text-slate-700 dark:text-slate-200">{cite}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{customer}</div>
                </footer>
            </div>
        </section>
    );
};