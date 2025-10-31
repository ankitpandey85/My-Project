import React from 'react';

export const RepeatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M17 12a5 5 0 01-5 5H7a5 5 0 01-5-5 5 5 0 015-5h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 001.414 0l2.414-2.414A1 1 0 0115.414 7H17a5 5 0 015 5 5 5 0 01-5 5z" 
    />
  </svg>
);