import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { SceneData } from '../data/sceneData';

// State and Action Types
interface PresentationState {
  scenes: SceneData[];
  activeSceneIndex: number;
  activeIndustryKey: string;
  presentationAudioUrl?: string;
}

type PresentationAction =
  | { type: 'SET_PRESENTATION_DATA'; payload: { scenes: SceneData[], presentationAudioUrl?: string } }
  | { type: 'NEXT_SCENE' }
  | { type: 'PREV_SCENE' }
  | { type: 'GO_TO_SCENE'; payload: number }
  | { type: 'UPDATE_SCENE'; payload: { index: number; data: Partial<SceneData> } }
  | { type: 'SET_INDUSTRY'; payload: string };

// Initial State - Completely side-effect free.
const initialState: PresentationState = {
  scenes: [],
  activeSceneIndex: 0,
  activeIndustryKey: 'General',
  presentationAudioUrl: undefined,
};

// Reducer Function
const presentationReducer = (state: PresentationState, action: PresentationAction): PresentationState => {
  switch (action.type) {
    case 'SET_PRESENTATION_DATA':
      return { 
        ...state, 
        scenes: action.payload.scenes,
        presentationAudioUrl: action.payload.presentationAudioUrl,
        activeSceneIndex: 0 
      };
    case 'NEXT_SCENE':
        return {
            ...state,
            activeSceneIndex: Math.min(state.activeSceneIndex + 1, state.scenes.length - 1)
        }
    case 'PREV_SCENE':
        return {
            ...state,
            activeSceneIndex: Math.max(state.activeSceneIndex - 1, 0)
        }
    case 'GO_TO_SCENE':
        return {
            ...state,
            activeSceneIndex: Math.max(0, Math.min(action.payload, state.scenes.length - 1))
        }
    case 'UPDATE_SCENE':
      const newScenes = [...state.scenes];
      newScenes[action.payload.index] = { ...newScenes[action.payload.index], ...action.payload.data };
      return { ...state, scenes: newScenes };
      
    case 'SET_INDUSTRY':
      return {
        ...state,
        activeIndustryKey: action.payload,
      };

    default:
      return state;
  }
};

// Create Context
const PresentationContext = createContext<{
  state: PresentationState;
  dispatch: React.Dispatch<PresentationAction>;
} | undefined>(undefined);

// Provider Component
export const PresentationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(presentationReducer, initialState);

  return (
    <PresentationContext.Provider value={{ state, dispatch }}>
      {children}
    </PresentationContext.Provider>
  );
};

// Custom Hook
export const usePresentation = () => {
  const context = useContext(PresentationContext);
  if (context === undefined) {
    throw new Error('usePresentation must be used within a PresentationProvider');
  }
  return context;
};