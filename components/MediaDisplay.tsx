import React, { useEffect, useRef } from 'react';
import { SceneData } from '../data/sceneData';

interface MediaDisplayProps {
  media: SceneData['media'];
  isActive: boolean;
  layout: 'background' | 'split';
}

const getMediaType = (src: string): 'video' | 'image' | 'unknown' => {
    const videoExtensions = ['.mp4', '.webm', '.mov'];
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
    const lowerSrc = src.toLowerCase();

    if (videoExtensions.some(ext => lowerSrc.endsWith(ext))) {
        return 'video';
    }
    if (imageExtensions.some(ext => lowerSrc.endsWith(ext))) {
        return 'image';
    }
    return 'unknown';
}

const MediaDisplay: React.FC<MediaDisplayProps> = ({ media, isActive, layout }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    
    if (!media || !media.src) {
        return null;
    }

    const mediaType = media.type || getMediaType(media.src);

    useEffect(() => {
        if (mediaType === 'video' && videoRef.current) {
            if (isActive) {
                videoRef.current.play().catch(error => {
                    console.warn("Video autoplay was prevented. User interaction might be required.", error);
                });
            } else {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
            }
        }
    }, [isActive, mediaType]);

    const commonClasses = "w-full h-full object-cover";

    const mediaElement = mediaType === 'video' ? (
        <video
            ref={videoRef}
            src={media.src}
            className={commonClasses}
            playsInline
            loop
            muted
        />
    ) : (
        <img src={media.src} alt={media.alt || 'Scene media'} className={commonClasses} />
    );

    if (layout === 'background') {
        return (
            <div className="absolute inset-0 z-0 bg-black">
                {mediaElement}
                <div className="absolute inset-0 bg-black/50" />
            </div>
        );
    }
    
    // Split layout
    return (
         <div className="relative w-full h-full bg-black">
            {mediaElement}
        </div>
    );
};

export default MediaDisplay;