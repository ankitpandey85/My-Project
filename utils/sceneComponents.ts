

import React from 'react';

// Scene Imports with new descriptive names
import Scene_Hero from '../components/scenes/SceneIntro';
import Scene_BrandIntro from '../components/scenes/Scene1';
import Scene_ProblemStatement from '../components/scenes/Scene2';
import Scene_CardGrid from '../components/scenes/SceneUseCases';
import Scene_CaseStudy from '../components/scenes/Scene5c';
import Scene5d from '../components/scenes/Scene5d';
import Scene_LogoCloud from '../components/scenes/SceneSocialProof';
import Scene_CallToAction from '../components/scenes/Scene6';
import Scene_DeviceMockup from '../components/scenes/SceneFormMockup';
import Scene_BuilderInterface from '../components/scenes/SceneFormBuilder';
import Scene_WorkflowDiagram from '../components/scenes/SceneFlowBuilderMockup';
import Scene_ProductScreenshot from '../components/scenes/SceneInboxMockup';
import Scene_ChatConversation from '../components/scenes/SceneAIChatbot';
import Scene_Timeline from '../components/scenes/SceneDripCampaigns';
import Scene_IntegrationLogos from '../components/scenes/SceneIntegrations';
import Scene_FeatureShowcase from '../components/scenes/Scene_FeatureShowcase';
import Scene_Diagram from '../components/scenes/SceneEngine';
import Scene_DataFlowDiagram from '../components/scenes/SceneSheet2System';
import Scene_BulletedList from '../components/scenes/Scene_BulletedList';
import Scene_TwoColumnLayout from '../components/scenes/SceneColumns';
import SceneDocumentManagement from '../components/scenes/SceneDocumentManagement';
import SceneScheduling from '../components/scenes/SceneScheduling';
import SceneTable from '../components/scenes/SceneTable';
import SceneSteps from '../components/scenes/SceneSteps';
import SceneChart from '../components/scenes/SceneChart';
import SceneContactCard from '../components/scenes/SceneContactCard';
import SceneVideo from '../components/scenes/SceneVideo';
import Scene_VideoPlayer from '../components/scenes/Scene_VideoPlayer';
import Scene_FormSlider from '../components/scenes/Scene_FormSlider';
import Scene_Canvas from '../components/scenes/Scene_Canvas';
import SceneAutomation from '../components/scenes/SceneAutomation';
import SceneNewAutomation from '../components/scenes/SceneNewAutomation';
import SceneTools from '../components/scenes/SceneTools';
import SceneHTML from '../components/scenes/SceneHTML';
import Scene_AgendaButtons from '../components/scenes/SceneAgendaButtons';

// The Master Component Map: A single source of truth for all scenes.
export const sceneComponents: { [key: string]: React.FC<any> } = {
  // --- New Descriptive Names (direct mapping) ---
  Scene_Hero,
  Scene_BrandIntro,
  Scene_ProblemStatement,
  Scene_CardGrid,
  Scene_CaseStudy,
  Scene_LogoCloud,
  Scene_CallToAction,
  Scene_DeviceMockup,
  Scene_BuilderInterface,
  Scene_WorkflowDiagram,
  Scene_ProductScreenshot,
  Scene_ChatConversation,
  Scene_Timeline,
  Scene_IntegrationLogos,
  Scene_FeatureShowcase,
  Scene_Diagram,
  Scene_DataFlowDiagram,
  Scene_BulletedList,
  Scene_TwoColumnLayout,
  Scene_FormSlider,
  Scene_Canvas,
  Scene_AgendaButtons,

  // --- Components that were not aliased or are new ---
  Scene5d,
  SceneDocumentManagement,
  SceneScheduling,
  SceneTable,
  SceneSteps,
  SceneChart,
  SceneContactCard,
  SceneVideo,
  Scene_VideoPlayer,
  SceneAutomation,
  SceneNewAutomation,
  SceneTools,
  SceneHTML,

  // --- ALIASES for old names (backwards compatibility) ---
  SceneIntro: Scene_Hero,
  Scene1: Scene_BrandIntro,
  Scene2: Scene_ProblemStatement,
  SceneUseCases: Scene_CardGrid,
  Scene5c: Scene_CaseStudy,
  SceneSocialProof: Scene_LogoCloud,
  Scene6: Scene_CallToAction,
  SceneFormMockup: Scene_DeviceMockup,
  SceneFormBuilder: Scene_BuilderInterface,
  SceneFlowBuilderMockup: Scene_WorkflowDiagram,
  SceneInboxMockup: Scene_ProductScreenshot,
  SceneAIChatbot: Scene_ChatConversation,
  SceneDripCampaigns: Scene_Timeline,
  SceneIntegrations: Scene_IntegrationLogos,
  SceneFeatureList: Scene_FeatureShowcase,
  SceneEngine: Scene_Diagram,
  SceneSheet2System: Scene_DataFlowDiagram,
  SceneAgenda: Scene_BulletedList,
  SceneColumns: Scene_TwoColumnLayout,
  SceneFormSlider: Scene_FormSlider,
  SceneAgendaButtons: Scene_AgendaButtons,
  Scene_Table: SceneTable,
  Scene_Steps: SceneSteps,
  Scene_Chart: SceneChart,
  Scene_ContactCard: SceneContactCard,
  SceneVideoPlayer: Scene_VideoPlayer,
};
