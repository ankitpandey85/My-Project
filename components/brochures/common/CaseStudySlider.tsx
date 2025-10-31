
import React, { useState, useEffect } from 'react';

interface CaseStudySlideData {
    key: string;
    logoUrl: string;
    title: string;
    description: string;
    metrics: { value: string; label: string }[];
    imageUrl: string;
    logoClass?: string;
}

interface CaseStudySliderProps {
    slides: CaseStudySlideData[];
    onCaseStudySelect: (key: string) => void;
}

const Metric: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div>
        <p className="text-4xl font-bold text-teal-500 dark:text-teal-400">{value}</p>
        <p className="mt-1 text-sm font-semibold text-teal-700 dark:text-teal-300">{label}</p>
    </div>
);

const CaseStudySlider: React.FC<CaseStudySliderProps> = ({ slides, onCaseStudySelect }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 7000); // Auto-slide every 7 seconds
        return () => clearInterval(interval);
    }, [slides.length]);

    const goToSlide = (index: number) => {
        setActiveIndex(index);
    };

    return (
        <section className="bg-teal-50 dark:bg-teal-900/20 py-20 sm:py-28 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <p className="font-bold text-teal-600 dark:text-teal-400">CASE STUDY SPOTLIGHT</p>
                    <h2 className="text-3xl sm:text-4xl font-black text-teal-900 dark:text-teal-100">Powering the Future of Healthcare</h2>
                </div>

                <div className="relative h-[48rem] md:h-[32rem]">
                    {slides.map((slide, index) => (
                        <div
                            key={slide.key}
                            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                        >
                            <div className="grid md:grid-cols-2 gap-12 items-center h-full">
                                <div className="text-center md:text-left">
                                    <img src={slide.logoUrl} alt={`${slide.key} Logo`} className={`h-12 md:h-16 mb-4 mx-auto md:mx-0 ${slide.logoClass || ''}`} />
                                    <h3 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{slide.title}</h3>
                                    <p className="mt-4 text-slate-600 dark:text-slate-300">{slide.description}</p>
                                    <div className="mt-8 grid grid-cols-3 gap-4">
                                        {slide.metrics.map(metric => (
                                            <Metric key={metric.label} value={metric.value} label={metric.label} />
                                        ))}
                                    </div>
                                    <button onClick={() => onCaseStudySelect(slide.key)} className="mt-8 inline-block bg-teal-600 text-white font-bold px-6 py-3 rounded-full shadow-lg hover:bg-teal-700 transition-all transform hover:scale-105">
                                        Read the Full Case Study &rarr;
                                    </button>
                                </div>
                                <div className="hidden md:flex items-center justify-center h-full">
                                    <div className="w-full h-80 lg:h-96 rounded-2xl shadow-2xl overflow-hidden">
                                        <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-3 mt-12">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === activeIndex ? 'bg-teal-500' : 'bg-teal-500/30 hover:bg-teal-500/60'}`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudySlider;
