import React, { createContext, useReducer, useContext, ReactNode } from 'react';

// State and Action Types
interface SettingsState {
  websiteUrl: string;
  theme: 'light' | 'dark';
  ttsVoice: string;
  ttsStyle: string;
}

type SettingsAction =
  | { type: 'UPDATE_SETTINGS'; payload: Partial<SettingsState> }
  | { type: 'TOGGLE_THEME' };

// Initial State
const initialState: SettingsState = {
  websiteUrl: 'https://whatsform.in', // Default placeholder
  theme: 'light',
  ttsVoice: 'Zephyr', // Default voice as requested
  ttsStyle: 'in a clear and professional tone', // Default style
};

// Reducer Function
const settingsReducer = (state: SettingsState, action: SettingsAction): SettingsState => {
  switch (action.type) {
    case 'UPDATE_SETTINGS':
      return { ...state, ...action.payload };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    default:
      return state;
  }
};

// Create Context
const SettingsContext = createContext<{
  state: SettingsState;
  dispatch: React.Dispatch<SettingsAction>;
} | undefined>(undefined);

// Provider Component
export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(settingsReducer, initialState);

  return (
    <SettingsContext.Provider value={{ state, dispatch }}>
      {children}
    </SettingsContext.Provider>
  );
};

// Custom Hook
export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
