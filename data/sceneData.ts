// This file serves as the central configuration and data source for the entire presentation.
// It is designed to be a "generic" template. You can manually edit the content here,
// or use the in-app Presentation Editor to modify titles, narrations, and more.
// The application's components will dynamically render based on the data provided in this configuration array.

// FIX: "is not a module" error. Corrected import path to be relative.
import { CanvasObject } from '../components/scenes/Scene_Canvas';

export interface SceneData {
    id: string;
    // FIX: Add optional 'uniqueId' property for managing scenes in lists with non-unique items.
    uniqueId?: string;
    component: string;
    narration: string;
    narrationAudioUrl?: string;
    duration?: number;
    gradient?: string;
    theme?: 'light' | 'dark';
    title?: string;
    subtitle?: string;
    secondarySubtitle?: string;
    layout?: 'centered' | 'split';
    navTitle?: string;
    bullets?: string[];
    cardSetId?: string;
    caseStudy?: CaseStudy;
    media?: {
        type: 'image' | 'video';
        src: string;
        alt?: string;
    };
    mediaLayout?: 'background' | 'split-left' | 'split-right' | 'none';
    clientLogo?: {
        src: string;
        alt: string;
        href?: string;
        caption?: string;
    };
    logos?: { name: string; src: string; alt: string; }[];
    industry?: string;
    // FIX: Add optional 'data' property to support components with custom data structures.
    data?: any | { objects?: CanvasObject[], fullHtml?: string };
    // Add optional 'mediaPosition' property to support components with custom media layouts.
    mediaPosition?: 'left' | 'right';
}

export interface CaseStudy {
  customer: string;
  achievement: string;
  details: string[];
  flow: { text: string; icon: string; }[];
  quote: string;
  cite: string;
  themeColor: string;
}

// FIX: Added PresentationData interface to centralize the type definition for presentation objects.
export interface PresentationData {
    scenes: SceneData[];
    presentationAudioUrl?: string;
}
