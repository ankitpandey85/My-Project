

import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const FormField: React.FC<{
  label: string;
  value: string;
  isActive: boolean;
  delay: string;
}> = ({ label, value, isActive, delay }) => {
  return (
    <div className={`mb-4 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`} style={{ transitionDelay: delay }}>
      <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</label>
      <div className="w-full bg-white dark:bg-slate-700 rounded-md border border-gray-300 dark:border-slate-600 px-3 py-2 h-10 text-gray-800 dark:text-gray-200 flex items-center">
         <span className={`transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
            {value}
        </span>
      </div>
    </div>
  );
};


const Scene3b: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex items-start justify-center pt-24 sm:pt-32 ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center max-w-7xl mx-auto z-10 px-4">
        <div className="text-center md:text-left">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={'फ़ॉर्म्स बनाएं, <span class="text-red-500 dark:text-pink-400">परेशानी नहीं।</span>'}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-md mx-auto md:mx-0">
              सुंदर, मल्टी-पेज फ़ॉर्म्स डिज़ाइन करें जो यूज़र्स सीधे चैट में भर सकते हैं। रजिस्ट्रेशन, फ़ीडबैक, और जटिल डेटा कलेक्शन के लिए परफेक्ट—कोई एक्सटर्नल लिंक की ज़रूरत नहीं।
            </p>
          </div>
        </div>

        {/* Phone Mockup with Animated Form */}
        <div className={`
            relative w-full max-w-sm lg:max-w-md h-[34rem] sm:h-[38rem] lg:h-[42rem] bg-slate-800 rounded-[2.5rem] border-4 border-slate-600 shadow-2xl overflow-hidden
            mx-auto
            transition-all duration-1000 ease-out
            ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
          `}
          style={{transitionDelay: '150ms'}}
        >
          {/* Form Background */}
          <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 transition-opacity duration-500" style={{ opacity: isActive ? 1 : 0, transitionDelay: '250ms' }}>
             <div className="absolute inset-0 bg-form-pattern opacity-30 dark:opacity-10"></div>
          </div>
          
          {/* Header */}
          <div className="absolute top-0 left-0 w-full h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center px-4 z-10 border-b border-gray-200 dark:border-slate-700">
             <svg className="w-6 h-6 text-gray-600 dark:text-gray-400 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
             <div className="font-semibold text-gray-800 dark:text-gray-200">पेशेंट की जानकारी</div>
          </div>
          
          {/* Form Content */}
           <div className={`relative h-full pt-14 flex flex-col justify-between transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '300ms'}}>
             <div className="px-4 pt-6 overflow-y-auto scrollbar-hide">
                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">हेयर ट्रांसप्लांट रिक्वेस्ट</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-6">आपकी डिटेल्स डॉक्टर को आपके केस का आकलन करने और हेयर ट्रांसप्लांट प्रोसीजर की योजना बनाने में मदद करेंगी।</p>
                <FormField isActive={isActive} delay="400ms" label="पूरा नाम*" value="श्याम लाल शर्मा"/>
                <FormField isActive={isActive} delay="450ms" label="फ़ोन नंबर*" value="985XXXXX915"/>
                <FormField isActive={isActive} delay="500ms" label="उम्र" value="45"/>
                <FormField isActive={isActive} delay="550ms" label="Email" value="shyamlalsharma482657@gmail.com"/>
                <FormField isActive={isActive} delay="600ms" label="पता" value="123 अशोक नगर, दिल्ली"/>
             </div>
             <div className="p-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-t border-gray-200 dark:border-slate-700">
                <button className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ${isActive ? 'bg-green-500 scale-100' : 'bg-green-400 scale-95'}`} style={{ transitionDelay: '700ms' }}>
                    जारी रखें
                </button>
             </div>
          </div>
        </div>
      </div>
      <style>{`
        .bg-form-pattern {
            background-image:
                linear-gradient(135deg, rgba(0,0,0,0.02) 25%, transparent 25%),
                linear-gradient(225deg, rgba(0,0,0,0.02) 25%, transparent 25%),
                linear-gradient(45deg, rgba(0,0,0,0.02) 25%, transparent 25%),
                linear-gradient(315deg, rgba(0,0,0,0.02) 25%, #f8fafc 25%);
            background-size: 10px 10px;
        }
        .dark .bg-form-pattern {
             background-image:
                linear-gradient(135deg, rgba(255,255,255,0.02) 25%, transparent 25%),
                linear-gradient(225deg, rgba(255,255,255,0.02) 25%, transparent 25%),
                linear-gradient(45deg, rgba(255,255,255,0.02) 25%, transparent 25%),
                linear-gradient(315deg, rgba(255,255,255,0.02) 25%, #0f172a 25%);
        }
      `}</style>
    </section>
  );
};

export default Scene3b;
