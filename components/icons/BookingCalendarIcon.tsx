
import React from 'react';

export const BookingCalendarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M4 10h16" stroke="currentColor" strokeWidth="2"/>
    <rect x="7" y="13" width="4" height="4" rx="1" fill="currentColor"/>
  </svg>
);