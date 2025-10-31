import React from 'react';

interface LogoProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {}

// Using a CORS-compliant image URL to prevent canvas tainting during video recording.
const logoSrc = "https://whatsform.in/logo/whatsform.png";

export const Logo: React.FC<LogoProps> = ({ className, ...props }) => (
  <img
    src={logoSrc}
    alt="WhatsForm Logo"
    {...props}
    // Apply a CSS filter in dark mode to make the dark logo visible.
    // `invert` effectively changes the black logo text to white.
    className={`${className || ''} block transition-filter duration-300 ease-in-out dark:invert`}
  />
);
