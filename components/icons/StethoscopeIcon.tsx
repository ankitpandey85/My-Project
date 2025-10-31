import React from 'react';

export const StethoscopeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M4 18a4 4 0 108 0 4 4 0 10-8 0zM12 18V2" />
    <path d="M12 2h4a2 2 0 012 2v2a2 2 0 01-2 2h-4" />
    <path d="M19 10a3 3 0 100-6 3 3 0 000 6z" />
  </svg>
);