import React from 'react';

const WhiteGlow: React.FC = () => {
  return (
    <div 
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none" 
      aria-hidden="true"
    >
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vmin] h-[80vmin] bg-white rounded-full opacity-20 dark:opacity-10 filter blur-[100px]"
      />
    </div>
  );
};

export default WhiteGlow;
