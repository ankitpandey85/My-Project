
import React from 'react';
import { SceneData } from '../../data/sceneData';

const SceneTeamInbox: React.FC<{ isActive: boolean, isPreview?: boolean } & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`${containerClass} w-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 pt-16`}>
      <h1 className="text-4xl font-bold">Team Inbox Scene</h1>
    </section>
  );
};

export default SceneTeamInbox;
