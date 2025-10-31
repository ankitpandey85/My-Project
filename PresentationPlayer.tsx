

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { usePresentation } from './context/PresentationContext';
import { useSettings } from './context/SettingsContext';
// FIX: Corrected import path for Controls component
import Controls from './components/Controls';
// FIX: Corrected import path for Subtitles component
import Subtitles from './components/Subtitles';
// FIX: Corrected import path for Chatbot component
import Chatbot from './components/Chatbot';
// FIX: Corrected import path for PresentationEditor component
import PresentationEditor from './components/PresentationEditor';
// FIX: Corrected import path for NavigationMenu component
import NavigationMenu from './components/NavigationMenu';
// FIX: Corrected import path for ProgressBar component
import ProgressBar from './components/ProgressBar';
// FIX: Corrected import path for ClientLogo component
import ClientLogo from './components/ClientLogo';
// FIX: Corrected import path for MediaDisplay component
import MediaDisplay from './components/MediaDisplay';
import { sceneComponents } from './utils/sceneComponents';
import { useAutoplay } from './hooks/useAutoplay';
import { useNarration } from './hooks/useNarration';
import { useLanguage } from './context/LanguageContext';
import { SceneData } from './data/sceneData';
