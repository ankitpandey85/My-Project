

import React, { useMemo } from 'react';
import { SceneData } from '../../data/sceneData';

interface SceneHTMLProps {
  isActive: boolean;
  isPreview?: boolean;
  gradient?: string;
  data?: {
    fullHtml?: string;
  };
}

const SceneHTML: React.FC<SceneHTMLProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, data }) => {
  // Always use h-full to ensure the component respects its container's size,
  // especially within the PresentationPlayer. `min-h-screen` was breaking the layout.
  const containerClass = 'h-full';

  const srcDoc = useMemo(() => {
    return data?.fullHtml || '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-family:sans-serif;color:#555;">No HTML content provided.</div>';
  }, [data]);

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient || 'bg-white dark:bg-slate-900'} overflow-hidden`}>
      <iframe
        // Using a key that changes with `isActive` and the content itself forces
        // the iframe to re-mount when the scene becomes visible. This is crucial
        // for re-triggering animations and scripts inside the sandboxed HTML.
        key={`${isActive}-${data?.fullHtml?.length}`}
        srcDoc={srcDoc}
        title="HTML Scene"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
        className="w-full h-full border-0"
      />
    </section>
  );
};

export default SceneHTML;