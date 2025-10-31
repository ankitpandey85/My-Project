import React from 'react';

interface AnimatedCheckmarkProps extends React.SVGProps<SVGSVGElement> {
  isActive: boolean;
  delay?: string;
}

export const AnimatedCheckmarkIcon: React.FC<AnimatedCheckmarkProps> = ({ isActive, delay = '0s', ...props }) => {
  return (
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
        strokeWidth={3}
        d="M5 13l4 4L19 7"
        style={{
          strokeDasharray: 25,
          strokeDashoffset: isActive ? 0 : 25,
          transition: 'stroke-dashoffset 0.5s ease-out',
          transitionDelay: delay,
        }}
      />
    </svg>
  );
};
