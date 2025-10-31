
import React from 'react';

interface SectionProps {
    children: React.ReactNode;
    className?: string;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(({ children, className = '' }, ref) => (
    <section ref={ref} className={`py-16 lg:py-24 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
        </div>
    </section>
));

Section.displayName = 'Section';
