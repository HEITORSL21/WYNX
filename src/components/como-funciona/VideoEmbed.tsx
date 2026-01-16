'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Maximize2, Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';

interface VideoEmbedProps {
  title?: string;
  videoUrl?: string;
  posterUrl?: string;
  onPlay?: () => void;
  isPlaying?: boolean;
}

const VideoEmbed: React.FC<VideoEmbedProps> = ({ 
  title = "Demo do Wynx",
  videoUrl = "https://player.vimeo.com/video/123456789",
  posterUrl = "/api/placeholder/800/450",
  onPlay,
  isPlaying: externalIsPlaying
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const videoRef = useRef<HTMLDivElement>(null);

  const handlePlayPause = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      onPlay?.();
    }
    setIsPlaying(!isPlaying);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    
    if (!isFullscreen) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Sincronizar com controle externo
  useEffect(() => {
    if (externalIsPlaying !== undefined) {
      setIsPlaying(externalIsPlaying);
    }
  }, [externalIsPlaying]);

  return (
    <div className="relative group" ref={videoRef}>
      {/* Container do vídeo */}
      <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden">
        {/* Poster/Thumbnail */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="relative w-full h-full bg-gray-800">
                {/* Placeholder - substitua por imagem real */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-accent-1 to-accent-2 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-white font-medium">{title}</p>
                    <p className="text-gray-400 text-sm mt-2">Clique para assistir</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Player do vídeo */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <iframe
                src={`${videoUrl}?autoplay=1&muted=${isMuted ? 1 : 0}&controls=0`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={title}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controles */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Play/Pause Button */}
            <button
              onClick={handlePlayPause}
              className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors duration-200 flex items-center justify-center group/play"
              aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : (
                <Play className="w-6 h-6 text-white ml-1" />
              )}
            </button>

            {/* Volume Control */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="w-10 h-10 rounded-full hover:bg-white/10 transition-colors duration-200 flex items-center justify-center"
              aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-white" />
              ) : (
                <Volume2 className="w-5 h-5 text-white" />
              )}
            </button>

            {/* Title */}
            <div className="text-white font-medium">{title}</div>
          </div>

          {/* Fullscreen Button */}
          <button
            onClick={handleFullscreen}
            className="w-10 h-10 rounded-full hover:bg-white/10 transition-colors duration-200 flex items-center justify-center"
            aria-label={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
          >
            <Maximize2 className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="h-1 w-full bg-white/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-1 to-accent-2"
              initial={{ width: '0%' }}
              animate={{ 
                width: isPlaying ? '100%' : '0%'
              }}
              transition={{ 
                duration: isPlaying ? 180 : 0,
                ease: 'linear'
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Loading State */}
      <AnimatePresence>
        {isPlaying && !hasInteracted && (
          <motion.div
            className="absolute inset-0 bg-black/80 flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center">
              <div className="w-12 h-12 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-white">Carregando demonstração...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VideoEmbed;
