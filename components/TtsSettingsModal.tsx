import React, { useState, useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';
import { useLanguage } from '../context/LanguageContext';

interface TtsSettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TtsSettingsModal: React.FC<TtsSettingsModalProps> = ({ isOpen, onClose }) => {
    const { state, dispatch } = useSettings();
    const { t } = useLanguage();
    
    const availableVoices = ['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir'];
    const commonStyles = ['Professional', 'Cheerful', 'Calm', 'Sad', 'Angry', 'Excited', 'Whispering'];

    const [localVoice, setLocalVoice] = useState(state.ttsVoice);
    const [selectedStyle, setSelectedStyle] = useState('');
    const [customStyle, setCustomStyle] = useState('');

    useEffect(() => {
        if (isOpen) {
            setLocalVoice(state.ttsVoice);
            const currentStyle = state.ttsStyle.toLowerCase();
            const foundStyle = commonStyles.find(s => currentStyle.includes(s.toLowerCase()));

            if (foundStyle) {
                setSelectedStyle(foundStyle);
                setCustomStyle('');
            } else {
                setSelectedStyle('Other');
                setCustomStyle(state.ttsStyle);
            }
        }
    }, [isOpen, state.ttsVoice, state.ttsStyle]);

    const handleSave = () => {
        let finalStyle = '';
        if (selectedStyle === 'Other') {
            finalStyle = customStyle.trim();
        } else {
            // Use a consistent phrase structure for clarity
            const article = ['Angry', 'Excited'].includes(selectedStyle) ? 'an' : 'a';
            finalStyle = `in ${article} ${selectedStyle.toLowerCase()} tone`;
        }

        dispatch({
            type: 'UPDATE_SETTINGS',
            payload: {
                ttsVoice: localVoice,
                ttsStyle: finalStyle,
            }
        });
        onClose();
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-fade-in" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="tts-settings-title">
            <div
                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center mb-6">
                    <h2 id="tts-settings-title" className="text-xl font-bold text-slate-900 dark:text-slate-50">{t('ttsSettings')}</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label={t('closeMenu')}>&times;</button>
                </header>

                <main className="space-y-4">
                    <div>
                        <label htmlFor="voice-select" className="font-semibold text-sm text-slate-700 dark:text-slate-300">{t('voice')}</label>
                        <select
                            id="voice-select"
                            value={localVoice}
                            onChange={(e) => setLocalVoice(e.target.value)}
                            className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >
                            {availableVoices.map(voice => (
                                <option key={voice} value={voice}>{voice}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="style-select" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Voice Style</label>
                         <select
                            id="style-select"
                            value={selectedStyle}
                            onChange={(e) => setSelectedStyle(e.target.value)}
                            className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >
                            {commonStyles.map(style => (
                                <option key={style} value={style}>{style}</option>
                            ))}
                            <option value="Other">Other...</option>
                        </select>
                    </div>
                     {selectedStyle === 'Other' && (
                        <div className="animate-fade-in-up">
                            <label htmlFor="custom-style-input" className="font-semibold text-sm text-slate-700 dark:text-slate-300">{t('styleInstructions')}</label>
                            <input
                                id="custom-style-input"
                                type="text"
                                value={customStyle}
                                onChange={(e) => setCustomStyle(e.target.value)}
                                placeholder="e.g., happily, like a pirate"
                                className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                            />
                             <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Describe the tone and style for the AI voice. Keep it brief.</p>
                        </div>
                    )}
                </main>

                <footer className="mt-8 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        {t('cancel')}
                    </button>
                    <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                        {t('save')}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default TtsSettingsModal;
