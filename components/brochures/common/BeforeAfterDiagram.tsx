import React, { useRef, useState, useEffect } from 'react';

interface Item {
    icon: React.ReactNode;
    label: string;
}

interface BeforeAfterDiagramProps {
    beforeItems: Item[];
    afterLabel: string;
}

const ItemNode: React.FC<{ item: Item; isActive: boolean; delay: string; isAfter?: boolean }> = ({ item, isActive, delay, isAfter }) => (
    <div 
        className={`flex flex-col items-center gap-2 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
        style={{ transitionDelay: delay }}
    >
        <div className={`w-14 h-14 rounded-full flex items-center justify-center ${isAfter ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-500' : 'bg-red-100 dark:bg-red-900/50 text-red-500'}`}>
            {item.icon}
        </div>
        <span className="text-xs font-semibold text-center text-slate-600 dark:text-slate-400 w-20">{item.label}</span>
    </div>
);

const ConnectorLine: React.FC<{ isActive: boolean; delay: string; length: 'short' | 'long' }> = ({ isActive, delay, length }) => {
    const width = length === 'short' ? 'w-8' : 'w-16';
    return (
         <div className={`relative h-0.5 ${width} bg-slate-300 dark:bg-slate-600 transition-transform duration-500 origin-left ease-out ${isActive ? 'scale-x-100' : 'scale-x-0'}`} style={{transitionDelay: delay}} />
    );
}

export const BeforeAfterDiagram: React.FC<BeforeAfterDiagramProps> = ({ beforeItems, afterLabel }) => {
    const diagramRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (diagramRef.current) observer.unobserve(diagramRef.current);
                }
            },
            { threshold: 0.5 }
        );

        if (diagramRef.current) observer.observe(diagramRef.current);

        return () => {
            if (diagramRef.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(diagramRef.current);
            }
        };
    }, []);

    const afterItem = { icon: <img src="https://web.waflow.in/files/wa.png" alt="WhatsApp Logo" className="w-8 h-8" />, label: afterLabel };

    return (
        <div ref={diagramRef} className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 p-4">
            {/* Before */}
            <div className="flex-1 flex flex-col items-center">
                <h3 className="text-xl font-bold text-red-500 mb-6">The Old Way: Chaos</h3>
                <div className="flex items-center gap-4">
                    {beforeItems.map((item, i) => (
                        <ItemNode key={i} item={item} isActive={isVisible} delay={`${i * 200}ms`} />
                    ))}
                </div>
            </div>

            {/* Arrow */}
            <div className="flex-shrink-0 transition-opacity duration-700 delay-500" style={{ opacity: isVisible ? 1 : 0 }}>
                <svg className="w-12 h-12 text-violet-500 rotate-90 lg:rotate-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </div>

            {/* After */}
            <div className="flex-1 flex flex-col items-center">
                <h3 className="text-xl font-bold text-emerald-500 mb-6">The WhatsForm Way: Control</h3>
                 <ItemNode item={afterItem} isActive={isVisible} delay={`${beforeItems.length * 200 + 300}ms`} isAfter />
            </div>
        </div>
    );
};