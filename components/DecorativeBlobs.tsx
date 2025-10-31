

import React from 'react';

interface DecorativeBlobsProps {
  isActive: boolean;
}

const DecorativeBlobs: React.FC<DecorativeBlobsProps> = ({ isActive }) => {
  const cloudColors = [
    'bg-sky-300/10',
    'bg-violet-300/10',
    'bg-rose-300/10'
  ];

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className={`absolute top-[5%] left-[5%] w-48 h-48 md:w-80 md:h-80 ${cloudColors[0]} rounded-full filter blur-[40px] transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{transitionDelay: '200ms'}}></div>
        <div className={`absolute bottom-[10%] right-[5%] w-64 h-64 md:w-96 md:h-96 ${cloudColors[1]} rounded-full filter blur-[50px] transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{transitionDelay: '300ms'}}></div>
        <div className={`absolute top-[15%] right-[20%] w-40 h-40 md:w-64 md:h-64 ${cloudColors[2]} rounded-full filter blur-[36px] transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{transitionDelay: '400ms'}}></div>
    </div>
  );
};

export default DecorativeBlobs;