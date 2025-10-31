import React from 'react';

export const ChallengeCard: React.FC<{ icon: React.ReactNode; title: string; }> = ({ icon, title }) => (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl flex items-center gap-4 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="text-red-500 dark:text-red-400 flex-shrink-0 bg-red-100 dark:bg-red-900/50 p-2 rounded-lg">
            {icon}
        </div>
        <p className="font-semibold text-slate-700 dark:text-slate-300">{title}</p>
    </div>
);