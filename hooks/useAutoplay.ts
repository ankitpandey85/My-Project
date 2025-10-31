import { useEffect } from 'react';
import { SceneData } from '../data/sceneData';
import { cardSets } from '../data/cardData';

export const useAutoplay = (
  isActive: boolean,
  activeSceneIndex: number,
  scenes: SceneData[],
  handleNext: () => void,
  presentationAudioUrl?: string
) => {
  useEffect(() => {
    let autoPlayTimer: number | undefined;

    if (!isActive || presentationAudioUrl || activeSceneIndex >= scenes.length - 1) {
      return () => {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
      };
    }

    const currentScene = scenes[activeSceneIndex];

    // Use specific duration if provided
    if (currentScene.duration && currentScene.duration > 0) {
      autoPlayTimer = window.setTimeout(handleNext, currentScene.duration);
      return () => {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
      };
    }
    
    // Fallback to auto-calculation if no duration is set
    const WPM = 150; // Words per minute
    const MIN_SCENE_DURATION = 3000;
    const MIN_IMAGE_SCENE_DURATION = 5000;

    const VISUAL_COMPONENTS = [
      'Scene_Hero', 'SceneIntro', 'Scene_BrandIntro', 'Scene1', 'Scene_ProblemStatement', 'Scene2',
      'Scene_CaseStudy', 'Scene5c', 'Scene5d', 'Scene_LogoCloud', 'SceneSocialProof', 'Scene_DeviceMockup',
      'SceneFormMockup', 'Scene_BuilderInterface', 'SceneFormBuilder', 'Scene_WorkflowDiagram', 'SceneFlowBuilderMockup',
      'Scene_ProductScreenshot', 'SceneInboxMockup', 'Scene_IntegrationLogos', 'SceneIntegrations', 'Scene_Diagram',
      'SceneEngine', 'Scene_DataFlowDiagram', 'SceneSheet2System', 'Scene_Canvas', 'SceneScheduling',
      'SceneDocumentManagement', 'SceneVideo', 'Scene_VideoPlayer', 'Scene_Chart', 'Scene_ContactCard'
    ];

    const wordCount = currentScene.narration?.split(/\s+/).filter(Boolean).length || 0;
    let narrationDuration = (wordCount > 0) ? (wordCount / WPM) * 60 * 1000 : 0;
    
    if (wordCount > 0) {
      narrationDuration += 1000; // Add 1s buffer
    }

    const cardSet = currentScene.cardSetId ? cardSets[currentScene.cardSetId] : null;
    const cardSetHasImages = cardSet ? cardSet.some(card => card.imageUrl) : false;
    const hasVisualMedia = currentScene.media?.src || VISUAL_COMPONENTS.includes(currentScene.component) || cardSetHasImages;

    const sceneDuration = hasVisualMedia
      ? Math.max(narrationDuration, MIN_IMAGE_SCENE_DURATION)
      : Math.max(narrationDuration, MIN_SCENE_DURATION);
      
    autoPlayTimer = window.setTimeout(handleNext, sceneDuration);

    return () => {
      if (autoPlayTimer) clearTimeout(autoPlayTimer);
    };
  }, [isActive, activeSceneIndex, scenes, handleNext, presentationAudioUrl]);
};
