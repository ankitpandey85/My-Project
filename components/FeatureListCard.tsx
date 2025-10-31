import React from 'react';
import { iconMap } from '../data/cardData';

export interface Feature {
    icon: string;
    label: string;
}

interface FeatureListCardProps {
    features: Feature[];
    isActive: boolean;
}

export const FeatureListCard: React.FC<FeatureListCardProps> = ({ features, isActive }) => {
    return (
        <div className={`bg-white/50 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-200 dark:border-slate-700 transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{transitionDelay: '200ms'}}>
            <div className="space-y-5">
                {features.map((feature, index) => {
                    const Icon = iconMap[feature.icon];
                    return (
                         <div key={index} className={`flex items-center space-x-4 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: `${400 + index * 150}ms` }}>
                            <div className="flex-shrink-0 w-12 h-12 text-slate-700 dark:text-slate-300">
                                {Icon && React.cloneElement(Icon as React.ReactElement<any>, { className: "w-12 h-12" })}
                            </div>
                            <span className="text-xl font-semibold text-slate-800 dark:text-slate-200">{feature.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};