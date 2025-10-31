import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatIcon } from './icons/ChatIcon';
import { SendIcon } from './icons/SendIcon';
import { AIIcon } from './icons/AIIcon';
import { useLanguage } from '../context/LanguageContext';
import { getChatbotContext } from '../data';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface ChatbotProps {
    isOpen: boolean;
    onToggle: (isOpen: boolean) => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [systemInstruction, setSystemInstruction] = useState('');
  
  const { language, t } = useLanguage();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const loadContext = async () => {
        const context = await getChatbotContext(language as 'hi' | 'en');
        setSystemInstruction(context);
    };
    loadContext();
  }, [language]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onToggle(false);
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onToggle]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading || !systemInstruction) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const chatHistory = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          ...chatHistory,
          { role: 'user', parts: [{ text: input }] }
        ],
        config: {
            systemInstruction: systemInstruction
        }
      });
      
      const modelMessage: Message = { role: 'model', text: response.text };
      setMessages(prev => [...prev, modelMessage]);

    } catch (e) {
      console.error("Gemini API error:", e);
      setError(t('connectingError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => onToggle(true)}
        className="chatbot-button fixed bottom-5 right-5 z-50 w-14 h-14 bg-violet-600 text-white rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500"
        aria-label="Open AI Chatbot"
      >
        <ChatIcon className="w-7 h-7" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => onToggle(false)}>
          <div
            className="w-[90%] max-w-lg h-[80%] max-h-[700px] bg-white dark:bg-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in"
            onClick={e => e.stopPropagation()}
          >
            <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{t('askWhatsAppAI')}</h2>
              <button onClick={() => onToggle(false)} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">&times;</button>
            </header>
            
            <main className="flex-1 p-4 overflow-y-auto scrollbar-hide space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center flex-shrink-0"><AIIcon className="w-5 h-5 text-violet-600 dark:text-violet-400" /></div>}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${msg.role === 'user' ? 'bg-violet-500 text-white rounded-br-none' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none'}`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-end gap-2 justify-start">
                   <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center flex-shrink-0"><AIIcon className="w-5 h-5 text-violet-600 dark:text-violet-400" /></div>
                   <div className="max-w-[80%] rounded-2xl px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none">
                       <span className="animate-pulse">...</span>
                   </div>
                 </div>
              )}
               {error && (
                 <div className="flex items-end gap-2 justify-start">
                   <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center flex-shrink-0"><AIIcon className="w-5 h-5 text-red-600 dark:text-red-400" /></div>
                   <div className="max-w-[80%] rounded-2xl px-4 py-2 bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200 rounded-bl-none">
                       {error}
                   </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </main>
            
            <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex-shrink-0">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t('askAQuestion')}
                  className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  disabled={isLoading}
                />
                <button onClick={handleSendMessage} disabled={isLoading || !input.trim()} className="w-10 h-10 flex-shrink-0 bg-violet-500 text-white rounded-lg flex items-center justify-center disabled:bg-violet-300 disabled:cursor-not-allowed">
                  <SendIcon className="w-5 h-5" />
                </button>
              </div>
            </footer>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;