

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { SparklesIcon } from './icons/SparklesIcon';
import { DownloadIcon } from './icons/DownloadIcon';
import { SendIcon } from './icons/SendIcon';
import { XIcon } from './icons/XIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ImageIcon } from './icons/ImageIcon';
import { PaperclipIcon } from './icons/PaperclipIcon';
import { PlusIcon } from './icons/PlusIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { SaveIcon } from './icons/SaveIcon';


interface AIGenerationEditorProps {
    isOpen: boolean;
    onClose: () => void;
    initialImage?: { file_url: string; file_name: string } | null;
    onSave: () => void;
}

const urlToBase64 = (url: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        if (url.startsWith('data:')) {
            try {
                const base64 = url.split(',')[1];
                if (base64) {
                    resolve(base64);
                } else {
                    reject(new Error("Invalid data URL"));
                }
            } catch (e) {
                reject(e);
            }
            return;
        }

        const img = new Image();
        img.crossOrigin = 'Anonymous'; // This is crucial for preventing canvas tainting
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            if (ctx) {
                ctx.drawImage(img, 0, 0);
                const dataURL = canvas.toDataURL('image/png');
                resolve(dataURL.split(',')[1]);
            } else {
                reject(new Error("Could not create canvas context"));
            }
        };
        img.onerror = (err) => {
            reject(new Error(`Failed to load image from URL. It may be due to CORS policy. Error: [object Event]`));
        };
        img.src = url;
    });
};

export const AIGenerationEditor: React.FC<AIGenerationEditorProps> = ({ isOpen, onClose, initialImage, onSave }) => {
    const [currentImage, setCurrentImage] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<string | null>(null);
    const [sessionImages, setSessionImages] = useState<string[]>([]);
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState('1:1');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [imageWithTextData, setImageWithTextData] = useState({
        image: '',
        title: '',
        subtitle: '',
        body: '',
        placement: 'Bottom Center',
    });
    const [aiFillPrompt, setAiFillPrompt] = useState('');
    const [isAIFilling, setIsAIFilling] = useState(false);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const handleImageWithTextDataChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setImageWithTextData(prev => ({ ...prev, [name]: value }));
    };

    const resetState = () => {
        setCurrentImage(null);
        setReferenceImage(null);
        setPrompt('');
        setError(null);
        setImageWithTextData({ image: '', title: '', subtitle: '', body: '', placement: 'Bottom Center' });
        setAiFillPrompt('');
    };

    const addImageToSession = useCallback((base64: string) => {
        setSessionImages(prev => [base64, ...prev.filter(img => img !== base64)]);
    }, []);

    useEffect(() => {
        const initialize = async () => {
            if (isOpen && initialImage) {
                setIsGenerating(true);
                setError(null);
                try {
                    const fullUrl = initialImage.file_url;
                    const base64 = await urlToBase64(fullUrl);
                    setCurrentImage(base64);
                    addImageToSession(base64);
                    setPrompt(`Editing: ${initialImage.file_name}`);
                } catch (e) {
                    setError("Could not load the initial image for editing. It may be due to CORS policy. Please try downloading it and re-uploading as a reference.");
                    console.error(e);
                } finally {
                    setIsGenerating(false);
                }
            } else if (!isOpen) {
                // Full reset when modal closes
                resetState();
                setSessionImages([]);
                setSaveSuccess(false);
                setIsSaving(false);
            }
        };
        initialize();
    }, [isOpen, initialImage, addImageToSession]);
    
    useEffect(() => {
      if (isOpen) {
        document.body.classList.add('modal-open');
      } else {
        document.body.classList.remove('modal-open');
      }
      return () => document.body.classList.remove('modal-open');
    }, [isOpen]);

    const handleAIFill = async () => {
        if (!aiFillPrompt.trim() || isAIFilling) return;
        
        setIsAIFilling(true);
        setError(null);

        const systemInstruction = `You are a creative marketing copywriter and art director for a SaaS product called WhatsForm. WhatsForm is a no-code platform that turns WhatsApp into a business command center with forms, workflows, and automation. Your task is to generate compelling content for a marketing graphic based on a brief theme.`;
        const userPrompt = `Generate content for a marketing graphic with the theme: '${aiFillPrompt}'.`;

        const schema = {
            type: Type.OBJECT,
            properties: {
                image: { type: Type.STRING, description: "A short but descriptive prompt for an AI image generator to create a visually appealing background image. Focus on professional, modern, and clean aesthetics related to technology, business, or communication. Do not include any text in the image description itself." },
                title: { type: Type.STRING, description: "A compelling, short headline (3-5 words) for the graphic." },
                subtitle: { type: Type.STRING, description: "A supportive, slightly longer subtitle (5-8 words). It should mention 'WhatsForm'." },
                body: { type: Type.STRING, description: "A concise body text, formatted with hyphens for bullet points (e.g., '- Point one\\n- Point two'). Generate 2-3 bullet points highlighting key features or benefits related to the theme." },
            },
            required: ["image", "title", "subtitle", "body"],
        };

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash', contents: userPrompt, config: { systemInstruction, responseMimeType: "application/json", responseSchema: schema }
            });
            const generatedData = JSON.parse(response.text.trim());
            if (generatedData.image && generatedData.title) {
                setImageWithTextData(prev => ({ ...prev, ...generatedData }));
            } else {
                throw new Error("AI did not return the expected data format.");
            }
        } catch (e) {
            setError((e as Error).message || "An unknown error occurred while filling the form.");
        } finally {
            setIsAIFilling(false);
        }
    };

    const handleReferenceImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = (reader.result as string)?.split(',')[1];
                if(base64String) {
                    setReferenceImage(base64String);
                    addImageToSession(base64String);
                }
            };
            reader.onerror = () => setError("Failed to read the reference image.");
            reader.readAsDataURL(file);
        }
        if (event.target) event.target.value = '';
    };

    const handleAction = async () => {
        const hasTextData = imageWithTextData.title || imageWithTextData.subtitle || imageWithTextData.body;
        let finalUserPrompt = prompt;

        if (hasTextData && !currentImage) {
            const { image, title, subtitle, body, placement } = imageWithTextData;
            if (!image.trim()) { setError("Please provide a description for the background image."); return; }
            let constructedPrompt = `Create a high-quality, professional marketing graphic for a SaaS product named WhatsForm. The graphic must include a background image and text elements as specified below.\n\n**Background Image:**\nA visually appealing image describing: "${image}".\n\n**Text Elements:**\n- Title: "${title}"\n- Subtitle: "${subtitle}"\n- Body:\n${body}\n\n**Text Placement:**\nPlace the text elements in the "${placement}" area of the image. Ensure the text is clearly legible against the background.`;
            finalUserPrompt = constructedPrompt;
        }

        if (!finalUserPrompt.trim()) {
            setError("Please enter a prompt to generate an image.");
            return;
        }

        setIsGenerating(true);
        setError(null);

        try {
            let parts = [{ text: finalUserPrompt }];
            const imagesToInclude = [currentImage, referenceImage].filter(Boolean) as string[];

            if (imagesToInclude.length > 0) {
                imagesToInclude.forEach(img => {
                    parts.unshift({ inlineData: { mimeType: 'image/png', data: img } } as any);
                });
            }

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: parts },
                config: { responseModalities: [Modality.IMAGE] },
            });

            const generatedImagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
            if (generatedImagePart?.inlineData?.data) {
                const base64 = generatedImagePart.inlineData.data;
                setCurrentImage(base64);
                addImageToSession(base64);
            } else {
                throw new Error("No image was generated by the AI. Please refine your prompt and try again.");
            }
        } catch (e) {
            console.error("Gemini API error:", e);
            setError((e as Error).message || "An unknown error occurred during image generation.");
        } finally {
            setIsGenerating(false);
        }
    };
    
    const handleSaveImage = async () => {
        if (!currentImage) {
            setError("No image to save.");
            return;
        }
        setIsSaving(true);
        setSaveSuccess(false);
        setError(null);
        try {
             const payload = {
                title: prompt.substring(0, 100) || `AI Image ${new Date().toISOString()}`,
                category: "AI Generated",
                header_type: "IMAGE",
                header_file_name: `ai-image-${Date.now()}.png`,
                header_file_data: `data:image/png;base64,${currentImage}`
            };

            const response = await fetch('/api/method/frappe_whatsapp.canned_messages.create_new_whatsapp_media', {
                method: 'POST',
                headers: {
                    'Authorization': 'token 3addeebe5506fc4:b2d0ffcdf8744e4',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const serverMessage = errorData._server_messages ? JSON.parse(errorData._server_messages)[0] : `Server responded with status ${response.status}`;
                const finalMessage = typeof serverMessage === 'object' ? serverMessage.message : serverMessage;
                throw new Error(finalMessage);
            }
            
            setSaveSuccess(true);
            setTimeout(() => {
                onSave();
                onClose();
            }, 1500);

        } catch(e) {
            console.error(e);
            setError((e as Error).message);
        } finally {
            setIsSaving(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center animate-fade-in" onClick={onClose}>
            <div
                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl w-full max-w-6xl h-[90vh] border border-slate-200 dark:border-slate-700 flex overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Left Panel - Controls */}
                <div className="w-1/3 min-w-[320px] max-w-sm h-full flex flex-col border-r border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                     <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                        <h3 className="text-lg font-bold">AI Image Studio</h3>
                        <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                    </header>

                    <div className="flex-grow overflow-y-auto p-4 space-y-4">
                        {error && <div className="p-3 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 text-sm rounded-lg border border-red-200 dark:border-red-800">{error}</div>}
                        
                        <div>
                            <label className="font-semibold text-sm">Main Prompt</label>
                            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="A robot holding a red skateboard." rows={3} className="mt-1 w-full text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-violet-500" />
                        </div>
                        
                        <div>
                            <label className="font-semibold text-sm">Reference Image (Optional)</label>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Upload an image to guide the generation (e.g., style, composition, character).</p>
                             {referenceImage ? (
                                <div className="relative w-40 h-24 rounded-lg overflow-hidden group bg-slate-100 dark:bg-slate-700">
                                    <img src={`data:image/png;base64,${referenceImage}`} alt="Reference" className="w-full h-full object-cover" />
                                    <button onClick={() => setReferenceImage(null)} className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Remove image"><XIcon className="w-4 h-4" /></button>
                                </div>
                            ) : (
                                <>
                                    <input type="file" ref={fileInputRef} onChange={handleReferenceImageUpload} accept="image/*" className="hidden"/>
                                    <button onClick={() => fileInputRef.current?.click()} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-slate-500 transition-colors">
                                        <PaperclipIcon className="w-5 h-5" /> Attach Image
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                    
                    <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex-shrink-0">
                        <button onClick={handleAction} disabled={isGenerating} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors disabled:bg-emerald-300">
                            {isGenerating ? <SparklesIcon className="w-5 h-5 animate-spin" /> : <SendIcon className="w-5 h-5" />}
                            {isGenerating ? 'Generating...' : 'Generate / Update'}
                        </button>
                    </footer>
                </div>

                {/* Right Panel - Image Preview & Saving */}
                <div className="flex-1 h-full flex flex-col">
                     <div className="flex-grow flex items-center justify-center p-4 bg-slate-200/50 dark:bg-slate-900/50 relative overflow-hidden">
                        {currentImage ? (
                            <img src={`data:image/png;base64,${currentImage}`} alt="Generated by AI" className="max-w-full max-h-full object-contain rounded-lg shadow-lg" />
                        ) : (
                            <div className="text-center text-slate-500 dark:text-slate-400">
                                <ImageIcon className="w-24 h-24 text-slate-300 dark:text-slate-600" />
                                <p className="mt-2 font-semibold">Your generated image will appear here</p>
                            </div>
                        )}
                        {isGenerating && <div className="absolute inset-0 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm flex items-center justify-center"><SparklesIcon className="w-10 h-10 animate-spin text-violet-500" /></div>}
                    </div>
                    <div className="flex-shrink-0 p-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                        <div className="flex gap-2">
                             {sessionImages.map((img, index) => (
                                <button key={index} onClick={() => setCurrentImage(img)} className={`w-14 h-14 rounded-md overflow-hidden ring-2 ${currentImage === img ? 'ring-violet-500' : 'ring-transparent hover:ring-violet-400'}`}>
                                    <img src={`data:image/png;base64,${img}`} alt={`Session image ${index + 1}`} className="w-full h-full object-cover"/>
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-3">
                            <a href={`data:image/png;base64,${currentImage}`} download="ai-generated-image.png" className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${currentImage ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'}`}>
                                <DownloadIcon className="w-5 h-5" /> Download
                            </a>
                            <button onClick={handleSaveImage} disabled={!currentImage || isSaving || saveSuccess} className={`px-4 py-2 rounded-lg text-white font-semibold flex items-center gap-2 transition-colors min-w-[120px] justify-center ${saveSuccess ? 'bg-green-500' : 'bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400'}`}>
                                {isSaving ? <SparklesIcon className="w-5 h-5 animate-spin" /> : saveSuccess ? <CheckCircleIcon className="w-5 h-5" /> : <SaveIcon className="w-5 h-5" />}
                                {isSaving ? 'Saving...' : saveSuccess ? 'Saved!' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
