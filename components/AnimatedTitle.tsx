import React, { useMemo } from 'react';

interface AnimatedTitleProps {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  text: string;
  isActive: boolean;
  className?: string;
  wordClassName?: string;
  stagger?: number; // in ms
  delay?: number; // base delay in ms
}

export const AnimatedTitle: React.FC<AnimatedTitleProps> = ({
  as: Component = 'h2',
  text,
  isActive,
  className = '',
  wordClassName = '',
  stagger = 70,
  delay = 150,
}) => {
  const processedHtml = useMemo(() => {
    // This regex splits the string by HTML tags, keeping the tags in the result array.
    const tagRegex = /(<[^>]*>)/g;
    const parts = text.split(tagRegex).filter(part => part.length > 0);
    
    let currentDelay = delay;

    return parts.map((part) => {
      // If the part is an HTML tag, just return it.
      if (part.startsWith('<') && part.endsWith('>')) {
        return part;
      }
      
      // Otherwise, it's text content. Split it into words.
      const words = part.split(' ').filter(word => word.length > 0);
      
      return words.map(word => {
        const wordDelay = currentDelay;
        currentDelay += stagger;
        
        return `
          <span class="inline-block overflow-hidden align-bottom" style="padding-bottom: 0.2em; margin-bottom: -0.2em;">
            <span 
              class="inline-block transition-transform duration-700 ease-[cubic-bezier(0.2,1,0.3,1)] ${wordClassName}"
              style="transform: ${isActive ? 'translateY(0)' : 'translateY(100%)'}; transition-delay: ${wordDelay}ms;"
            >
              ${word}
            </span>
          </span>
        `;
      }).join(' ');
    }).join('');
  }, [text, isActive, stagger, delay, wordClassName]);

  return (
    <Component 
      className={className} 
      dangerouslySetInnerHTML={{ __html: processedHtml }} 
      aria-label={text.replace(/<[^>]*>?/gm, '')} // for accessibility
    />
  );
};
