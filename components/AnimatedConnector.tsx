import React from 'react';

interface AnimatedConnectorProps {
  isActive: boolean;
  delay: string;
  orientation: 'horizontal' | 'vertical';
  color?: string;
  size?: string;
  className?: string;
}

export const AnimatedConnector: React.FC<AnimatedConnectorProps> = ({ isActive, delay, orientation, color = 'rgba(167, 139, 250, 0.4)', size, className = '' }) => {
  const isHorizontal = orientation === 'horizontal';
  
  const path = isHorizontal ? "M 0,1 L 100,1" : "M 1,0 L 1,100";
  
  const defaultClasses = isHorizontal ? "flex-1 h-1 rounded-full" : "w-1 rounded-full";
  
  const finalClassName = `${defaultClasses} ${size || ''} ${className}`;

  return (
    <div className={finalClassName}>
      <svg width="100%" height="100%" viewBox={isHorizontal ? "0 0 100 2" : "0 0 2 100"} preserveAspectRatio="none">
        <path
          d={path}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            strokeDasharray: 100,
            strokeDashoffset: isActive ? 0 : 100,
            transition: 'stroke-dashoffset 0.7s ease-out',
            transitionDelay: delay
          }}
        />
      </svg>
    </div>
  );
};