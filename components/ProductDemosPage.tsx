import React, { useState, useEffect } from 'react';
import VideoPlayerModal from './VideoPlayerModal';
import { useLanguage } from '../context/LanguageContext';
import { getVideoData } from '../data';
import { VideoData } from '../data/videoData';

const PlayIcon = () => (
    <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
    </svg>
);

const VideoCard: React.FC<{ video: VideoData; onPlay: () => void; }> = ({ video, onPlay }) => (
  <button
    onClick={onPlay}
    className="relative w-full rounded-xl shadow-lg overflow-hidden group transform transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-violet-500 focus:ring-opacity-75"
    style={{ paddingBottom: '56.25%' }} /* 16:9 aspect ratio */
  >
    <img 
      src={video.thumbnailUrl} 
      alt={video.title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
    <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center group-hover:bg-violet-600/70 transition-colors duration-300">
            <PlayIcon />
        </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
      <h3 className="text-lg font-bold text-white text-shadow">{video.title}</h3>
      <p className="text-sm text-slate-200 text-shadow-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-24 overflow-hidden">{video.description}</p>
    </div>
  </button>
);


const ProductDemosPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);

  useEffect(() => {
    const loadVideos = async () => {
        const videoList = await getVideoData(language as 'hi' | 'en');
        setVideos(videoList);
    };
    loadVideos();
  }, [language]);

  return (
    <>
      <div className="h-full w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in overflow-y-auto">
        <div className="max-w-7xl mx-auto p-4 sm:p-8">
          <header className="text-center pt-8 pb-4 sm:pt-12 sm:pb-8">
              <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50">{t('demosTitle')}</h1>
              <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                {t('demosSubtitle')}
              </p>
          </header>
          <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pb-8">
            {videos.map(video => (
              <VideoCard 
                  key={video.id} 
                  video={video}
                  onPlay={() => setSelectedVideo(video)}
              />
            ))}
          </main>
        </div>
      </div>
      {selectedVideo && (
        <VideoPlayerModal 
            videoId={selectedVideo.videoId}
            title={selectedVideo.title}
            onClose={() => setSelectedVideo(null)}
        />
      )}
    </>
  );
};

export default ProductDemosPage;
