import React from 'react';

export const AIIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M12 8V4H8" />
    <rect x="4" y="12" width="8" height="8" rx="2" />
    <path d="M12 12v8" />
    <path d="M17.5 12a2.5 2.5 0 0 0-5 0" />
    <path d="M17.5 17.5a2.5 2.5 0 0 0-5 0" />
  </svg>
);