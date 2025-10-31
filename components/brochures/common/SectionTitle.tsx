
import React from 'react';

interface SectionTitleProps {
    title: string;
    subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => (
    <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl" dangerouslySetInnerHTML={{ __html: title }} />
        {subtitle && (
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                {subtitle}
            </p>
        )}
    </div>
);
