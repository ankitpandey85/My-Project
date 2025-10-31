
import React from 'react';

interface SubtitlesProps {
  text: string | null;
  viewType: 'fullscreen' | 'desktop' | 'tablet' | 'mobile';
  positioning?: 'fixed' | 'absolute';
}

const Subtitles: React.FC<SubtitlesProps> = ({ text, viewType, positioning = 'absolute' }) => {
  // When positioning is fixed, it's for the main player which has controls.
  // Position subtitles above controls. Controls are at bottom-4 (1rem) and are ~4rem tall.
  // Top of controls is ~5rem from bottom. A bottom value of 5.5rem provides a small gap.
  // When there are no controls (absolute positioning in video player/recorder), a lower value is better.
  const bottomClass = positioning === 'fixed' ? 'bottom-[5.5rem]' : 'bottom-8';

  return (
    <div 
      className={`${positioning} ${bottomClass} inset-x-0 flex justify-center px-4 z-50 pointer-events-none no-print`}
      aria-live="polite"
      aria-atomic="true"
    >
      {text && (
        <div 
          key={text}
          className="bg-black rounded-lg px-4 py-2 flex items-center justify-center animate-fade-in shadow-2xl"
        >
            <p 
                className="text-center text-lg md:text-xl text-white font-semibold max-w-2xl"
                style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)', minHeight: '1.5em' }}
            >
                {text}
            </p>
        </div>
      )}
    </div>
  );
};

export default Subtitles;
