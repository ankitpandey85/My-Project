import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface VideoPlayerModalProps {
    videoId: string;
    title: string;
    onClose: () => void;
}

const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ videoId, title, onClose }) => {
    const { t } = useLanguage();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-title"
        >
            <div 
                className="bg-black rounded-lg shadow-2xl w-[90%] max-w-4xl flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center p-4">
                    <h2 id="video-title" className="text-lg font-semibold text-white truncate">{title}</h2>
                    <button onClick={onClose} className="text-white/70 hover:text-white text-3xl leading-none" aria-label={t('closeVideoPlayer')}>&times;</button>
                </header>
                <div className="w-full relative" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                        title={title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default VideoPlayerModal;