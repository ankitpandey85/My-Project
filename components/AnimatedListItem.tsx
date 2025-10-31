import React from 'react';
import { AnimatedCheckmarkIcon } from './icons/AnimatedCheckmarkIcon';

interface AnimatedListItemProps {
  isActive: boolean;
  delay: string;
  children: React.ReactNode;
  className?: string;
  iconClassName?: string;
}

export const AnimatedListItem: React.FC<AnimatedListItemProps> = ({ isActive, delay, children, className = '', iconClassName = '' }) => {
    const formattedText = typeof children === 'string' ? (children as string).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') : children;
    
    return (
        <li className={`flex items-start space-x-3 transition-all duration-500 ease-out ${className} ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: delay }}>
            <AnimatedCheckmarkIcon isActive={isActive} delay={delay} className={`w-6 h-6 mt-1 flex-shrink-0 ${iconClassName}`} />
            <span dangerouslySetInnerHTML={{ __html: formattedText as string }}></span>
        </li>
    );
};
