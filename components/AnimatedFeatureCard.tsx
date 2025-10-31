import React from 'react';

interface AnimatedFeatureCardProps {
  isActive: boolean;
  delay: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  themeColor?: 'teal' | 'pink' | 'orange' | 'blue';
  className?: string;
}

const themeClasses = {
    teal: {
        iconBg: 'bg-teal-100 dark:bg-teal-900/50',
        textColor: 'text-teal-600 dark:text-teal-400',
    },
    pink: {
        iconBg: 'bg-pink-100 dark:bg-pink-900/50',
        textColor: 'text-pink-600 dark:text-pink-400',
    },
    orange: {
        iconBg: 'bg-orange-100 dark:bg-orange-900/50',
        textColor: 'text-orange-600 dark:text-orange-400',
    },
    blue: {
        iconBg: 'bg-blue-100 dark:bg-blue-900/50',
        textColor: 'text-blue-600 dark:text-blue-400',
    },
}

export const AnimatedFeatureCard: React.FC<AnimatedFeatureCardProps> = ({ isActive, delay, icon, title, description, themeColor = 'teal', className = '' }) => {
    const selectedTheme = themeClasses[themeColor];

    return (
        <div 
            className={`flex items-start space-x-4 transition-all duration-500 ease-out ${className} ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} 
            style={{ transitionDelay: delay }}
        >
            <div className={`w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center ${selectedTheme.iconBg} ${selectedTheme.textColor}`}>
                {icon}
            </div>
            <div>
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{title}</h3>
                <p className="text-slate-600 dark:text-slate-400" dangerouslySetInnerHTML={{ __html: description }} />
            </div>
        </div>
    );
};