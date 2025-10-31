
import React, { useState, useEffect } from 'react';

interface FormField {
    label: string;
    value: string;
}

interface Form {
    title: string;
    fields: FormField[];
}

interface WhatsAppFormSliderProps {
    forms: Form[];
}

const FormFieldDisplay: React.FC<{ label: string; value: string; }> = ({ label, value }) => (
    <div className="mb-3 text-left">
        <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</label>
        <div className="w-full bg-white dark:bg-slate-700 rounded-md border border-gray-300 dark:border-slate-600 px-3 py-1.5 h-8 text-gray-800 dark:text-gray-200 text-sm flex items-center truncate">
            {value}
        </div>
    </div>
);

const WhatsAppFormSlider: React.FC<WhatsAppFormSliderProps> = ({ forms }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (forms.length > 1) {
            const interval = setInterval(() => {
                setActiveIndex(prev => (prev + 1) % forms.length);
            }, 4000);
            return () => clearInterval(interval);
        }
    }, [forms.length]);

    return (
        <div className="max-w-sm mx-auto">
            <div className="relative w-full h-[36rem] bg-slate-800 rounded-[2.5rem] border-4 border-slate-600 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-20"></div>

                <div className="relative h-full overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
                        {forms.map((form, index) => (
                            <div key={index} className="w-full h-full flex-shrink-0 flex flex-col">
                                <header className="flex-shrink-0 h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center px-4 z-10 border-b border-gray-200 dark:border-slate-700">
                                    <div className="font-semibold text-gray-800 dark:text-gray-200">{form.title}</div>
                                </header>
                                <main className="flex-grow px-4 pt-4 overflow-y-auto scrollbar-hide">
                                    {form.fields.map((field, fieldIndex) => (
                                        <FormFieldDisplay key={fieldIndex} label={field.label} value={field.value} />
                                    ))}
                                </main>
                                <footer className="flex-shrink-0 p-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-t border-gray-200 dark:border-slate-700">
                                    <button className="w-full text-white font-bold py-2 px-4 rounded-lg bg-emerald-500">
                                        Continue
                                    </button>
                                </footer>
                            </div>
                        ))}
                    </div>
                </div>

                 {forms.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
                        {forms.map((_, index) => (
                            <button 
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`w-2 h-2 rounded-full transition-colors ${activeIndex === index ? 'bg-violet-500' : 'bg-slate-400'}`}
                                aria-label={`Go to form ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WhatsAppFormSlider;
