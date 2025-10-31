import React from 'react';
import { SceneData } from '../../data/sceneData';
import { iconMap } from '../../data/cardData';

export interface CanvasObject {
    id: string;
    type: 'text' | 'image' | 'video' | 'shape' | 'icon';
    x: number; // percentage
    y: number; // percentage
    width: number; // percentage
    height: number; // percentage
    zIndex: number;
    // Text props
    content?: string;
    fontSize?: number; // vmin
    fontWeight?: string;
    textAlign?: 'left' | 'center' | 'right';
    color?: string;
    backgroundColor?: string;
    // Image/Video/Shape props
    src?: string;
    shape?: 'rect' | 'ellipse';
    borderRadius?: string; // e.g., '1rem', '50%'
    // Icon props
    iconName?: string;
}

interface SceneProps {
    isActive: boolean;
    gradient?: string;
    data?: {
        objects?: CanvasObject[];
    };
}

function getYoutubeEmbedUrl(url: string | undefined): string | null {
  if (!url) return null;
  let videoId = null;
  
  // youtu.be/<id>
  const youtuBeMatch = url.match(/^https?:\/\/(?:www\.)?youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (youtuBeMatch) videoId = youtuBeMatch[1];
  
  // youtube.com/watch?v=<id>
  if (!videoId) {
    const watchMatch = url.match(/^https?:\/\/(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/);
    if (watchMatch) videoId = watchMatch[1];
  }
  
  // youtube.com/embed/<id>
  if (!videoId) {
    const embedMatch = url.match(/^https?:\/\/(?:www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) videoId = embedMatch[1];
  }

  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3`;
  }

  return null;
}


const Scene_Canvas: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, gradient, data }) => {
    const objects = data?.objects || [];

    return (
        <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden`}>
            {objects.map(obj => {
                let style: React.CSSProperties = {
                    position: 'absolute',
                    left: `${obj.x}%`,
                    top: `${obj.y}%`,
                    width: `${obj.width}%`,
                    height: `${obj.height}%`,
                    zIndex: obj.zIndex,
                    transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'scale(1)' : 'scale(0.95)',
                    boxSizing: 'border-box',
                };

                switch (obj.type) {
                    case 'text':
                        style = {
                           ...style,
                           display: 'flex',
                           alignItems: 'flex-start',
                           fontSize: `${obj.fontSize || 1}vmin`,
                           fontWeight: obj.fontWeight || 'normal',
                           color: obj.color || '#000',
                           backgroundColor: obj.backgroundColor,
                           textAlign: obj.textAlign || 'left',
                           padding: 0,
                           overflow: 'hidden',
                           wordBreak: 'break-word',
                        };
                        return (
                            <div
                                key={obj.id}
                                style={style}
                                dangerouslySetInnerHTML={{ __html: obj.content || '' }}
                            />
                        );
                    case 'image':
                        return <img key={obj.id} src={obj.src} alt="" style={{ ...style, objectFit: 'cover' }} />;
                    case 'video':
                        const embedUrl = getYoutubeEmbedUrl(obj.src);
                        if (embedUrl) {
                            return (
                                <div key={obj.id} style={{ ...style, overflow: 'hidden' }}>
                                    <iframe
                                        src={embedUrl}
                                        style={{ width: '100%', height: '100%', border: 'none', pointerEvents: 'none' }}
                                        allow="autoplay; encrypted-media"
                                        allowFullScreen
                                        title={`Embedded YouTube video ${obj.id}`}
                                    />
                                </div>
                            );
                        }
                        return <video key={obj.id} src={obj.src} style={{ ...style, objectFit: 'cover' }} autoPlay loop muted playsInline />;
                    case 'shape':
                        return (
                            <div key={obj.id} style={{
                                ...style,
                                backgroundColor: obj.backgroundColor,
                                borderRadius: obj.shape === 'ellipse' ? '50%' : (obj.borderRadius || '0'),
                            }}></div>
                        );
                    case 'icon': {
                        const IconComponent = obj.iconName ? iconMap[obj.iconName] : null;
                        return (
                             <div key={obj.id} style={{...style, color: obj.color || '#000000'}}>
                                {IconComponent && React.cloneElement(IconComponent as React.ReactElement<any>, { className: "w-full h-full" })}
                            </div>
                        )
                    }
                    default:
                        return null;
                }
            })}
        </section>
    );
};

export default Scene_Canvas;