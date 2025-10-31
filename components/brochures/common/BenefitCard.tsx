import React from 'react';

export const BenefitCard: React.FC<{ imageUrl: string; title: string; description: string; }> = ({ imageUrl, title, description }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden group">
        <div className="h-40 overflow-hidden">
             <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">{description}</p>
        </div>
    </div>
);