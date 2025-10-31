import React, { useEffect, useState } from 'react';
import { SparklesIcon } from '../../icons/SparklesIcon';
import { PuzzleIcon } from '../../icons/PuzzleIcon';
import { WhatsAppIcon } from '../../icons/WhatsAppIcon';

interface Step {
    icon: React.ReactNode;
    title: string;
    ai?: boolean;
}

interface CircularWorkflowProps {
    steps: Step[];
}

const CircularWorkflow: React.FC<CircularWorkflowProps> = ({ steps }) => {
    const [activeStep, setActiveStep] = useState(-1);
    const radius = 200;
    const center = 400; 
    const stepInterval = 1000;

    const colorClasses = [
        'text-sky-500 shadow-sky-500/20',
        'text-violet-500 shadow-violet-500/20',
        'text-rose-500 shadow-rose-500/20',
        'text-amber-500 shadow-amber-500/20',
        'text-teal-500 shadow-teal-500/20',
        'text-emerald-500 shadow-emerald-500/20',
    ];

    useEffect(() => {
        const timeouts = steps.map((_, index) =>
            setTimeout(() => {
                setActiveStep(index);
            }, index * stepInterval)
        );
        const finalTimeout = setTimeout(() => {
            setActiveStep(steps.length);
        }, steps.length * stepInterval);

        return () => {
            timeouts.forEach(clearTimeout);
            clearTimeout(finalTimeout);
        }
    }, [steps.length, stepInterval]);

    const getCoords = (index: number) => {
        const angle = (index / steps.length) * 2 * Math.PI - Math.PI / 2;
        return {
            x: center + radius * Math.cos(angle),
            y: center + radius * Math.sin(angle),
            angle: angle,
        };
    };

    return (
        <div className="w-full flex justify-center items-center">
            <svg viewBox="0 0 800 800" className="w-full max-w-2xl">
                <defs>
                    <linearGradient id="arcGradientCW" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#c4b5fd" />
                        <stop offset="100%" stopColor="#a78bfa" />
                    </linearGradient>
                </defs>

                <style>{`
                    @keyframes pulse-glow-cw { 0%, 100% { transform: scale(1); opacity: 0.2; } 50% { transform: scale(1.05); opacity: 0.35; } }
                `}</style>

                {/* Central Hub */}
                <g>
                    <circle cx={center} cy={center} r="95" fill="#ddd6fe" className="opacity-20 dark:opacity-20" style={{ animation: 'pulse-glow-cw 4s ease-in-out infinite' }}/>
                    <circle cx={center} cy={center} r="75" fill="#c4b5fd" className="opacity-20 dark:opacity-30" style={{ animation: 'pulse-glow-cw 4s ease-in-out infinite 1s' }}/>
                    <circle cx={center} cy={center} r="60" className="fill-white dark:fill-slate-800" />
                     <foreignObject x={center - 30} y={center - 30} width="60" height="60">
                        <div className="flex items-center justify-center h-full text-violet-500">
                           <PuzzleIcon className="w-12 h-12" />
                        </div>
                    </foreignObject>
                </g>

                {/* Nodes, Arcs, and Labels */}
                {steps.map((step, index) => {
                    const { x: iconX, y: iconY, angle } = getCoords(index);
                    const start = getCoords(index);
                    const end = getCoords((index + 1) % steps.length);
                    const isLastArc = index === steps.length - 1;
                    const pathData = `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y}`;
                    const arcLength = (2 * Math.PI * radius) / steps.length;
                    const isActive = activeStep >= index;
                    const colorClass = colorClasses[index % colorClasses.length];

                    const labelOffset = 150;
                    const textCenterX = iconX + labelOffset * Math.cos(angle);
                    const textCenterY = iconY + labelOffset * Math.sin(angle);
                    
                    const foreignObjectWidth = 180;
                    const foreignObjectHeight = 80;

                    const foreignObjectX = textCenterX - foreignObjectWidth / 2;
                    const foreignObjectY = textCenterY - foreignObjectHeight / 2;
                    
                    const animationDelay = `${index * stepInterval}ms`;
                    const transitionStyle = {
                        transition: 'opacity 0.5s ease-out, transform 0.5s cubic-bezier(0.2, 1, 0.3, 1)',
                        transitionDelay: animationDelay,
                        opacity: isActive ? 1 : 0,
                        transformOrigin: 'center center',
                        transform: isActive ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(10px)',
                    };
                    
                    let finalIcon = step.icon;
                     if ((step.icon as React.ReactElement).type === WhatsAppIcon) {
                        finalIcon = React.cloneElement(step.icon as React.ReactElement<any>, { className: `w-16 h-16 text-emerald-500` });
                    } else {
                        finalIcon = React.cloneElement(step.icon as React.ReactElement<any>, { className: `w-16 h-16 ${colorClass}` });
                    }

                    return (
                        <g key={`node-group-${index}`}>
                            {/* Arc */}
                            <path d={pathData} stroke="#e2e8f0" className="dark:stroke-slate-700" strokeWidth="2" fill="none" />
                            <path
                                d={pathData}
                                stroke="url(#arcGradientCW)"
                                strokeWidth="3"
                                fill="none"
                                strokeDasharray={arcLength}
                                strokeLinecap="round"
                                className="transition-all duration-700 ease-in-out"
                                style={{ strokeDashoffset: (activeStep > index || (isLastArc && activeStep === steps.length)) ? 0 : arcLength, transitionDelay: `${index * stepInterval + stepInterval / 2}ms`}}
                            />
                            
                            {/* Icon Group */}
                            <g style={transitionStyle}>
                                <foreignObject x={iconX - 50} y={iconY - 50} width="100" height="100">
                                    <div className="flex items-center justify-center h-full w-full">
                                        <div className={`relative flex-shrink-0 w-24 h-24 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${isActive ? `shadow-lg ${colorClass}` : 'border border-slate-200 dark:border-slate-700'}`}>
                                            {finalIcon}
                                        </div>
                                    </div>
                                </foreignObject>
                            </g>
                            
                            {/* Text and AI Tag Group */}
                            <g style={transitionStyle}>
                                <foreignObject x={foreignObjectX} y={foreignObjectY} width={foreignObjectWidth} height={foreignObjectHeight}>
                                    <div 
                                        className="h-full w-full flex flex-col justify-center items-center"
                                    >
                                        <p style={{ textAlign: 'center', whiteSpace: 'pre-wrap' }} className="text-2xl font-bold text-slate-800 dark:text-slate-100 leading-normal">
                                            {step.title}
                                        </p>
                                        {step.ai && (
                                            <div className="mt-1">
                                                <span className={`inline-flex items-center gap-1 text-xs font-semibold bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300 px-2 py-0.5 rounded-full`}>
                                                    <SparklesIcon className="w-3 h-3" /> AI
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </foreignObject>
                            </g>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};

export default CircularWorkflow;