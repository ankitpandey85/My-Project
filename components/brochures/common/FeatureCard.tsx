
import React from 'react';

export const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm h-full">
        <div className="text-emerald-500 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/50 p-3 rounded-lg mb-4 self-start inline-block">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{text}</p>
    </div>
);
