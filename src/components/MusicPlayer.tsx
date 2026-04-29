import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from 'lucide-react';

export const TRACKS = [
  {
    id: '1',
    title: 'Neon Drift (AI Generated)',
    artist: 'CyberMind',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1614729939124-032f0b5609ce?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: '2',
    title: 'Synthwave Dreams (AI Generated)',
    artist: 'Neural Net Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: '3',
    title: 'Digital Horizon (AI Generated)',
    artist: 'Algorithmic Audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=300&q=80'
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      audioRef.current.currentTime = pos * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full bg-slate-950/80 backdrop-blur-md border-t border-cyan-500/30 p-4 fixed bottom-0 left-0 z-50 shadow-[0_-10px_25px_rgba(34,211,238,0.1)]">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
        preload="metadata"
      />
      
      {/* Progress Bar (Global top border essentially) */}
      <div 
        className="absolute top-0 left-0 w-full h-1 bg-slate-800 cursor-pointer group"
        onClick={handleProgressClick}
      >
        <div 
          className="h-full bg-cyan-400 group-hover:bg-cyan-300 transition-all shadow-[0_0_10px_rgba(34,211,238,0.8)]"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Track Info */}
        <div className="flex items-center gap-4 min-w-[200px] w-1/3">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-700 p-0.5">
            <div className={`w-full h-full rounded-full overflow-hidden ${isPlaying ? 'animate-spin-slow' : ''}`} style={{ animationDuration: '4s', animationTimingFunction: 'linear', animationIterationCount: 'infinite' }}>
              <img src={currentTrack.cover} alt="Cover" className="w-full h-full object-cover" />
            </div>
            {/* Center hole mimicking a vinyl disc */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-slate-950 rounded-full border border-slate-700"></div>
          </div>
          <div className="overflow-hidden">
            <h3 className="text-cyan-400 font-bold truncate tracking-wide drop-shadow-[0_0_5px_rgba(34,211,238,0.4)]">
              {currentTrack.title}
            </h3>
            <p className="text-slate-400 text-xs truncate font-mono">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center justify-center w-1/3">
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="text-slate-400 hover:text-white transition-colors p-2"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button 
              onClick={handlePlayPause}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 p-3 rounded-full transition-all shadow-[0_0_15px_rgba(34,211,238,0.5)] hover:shadow-[0_0_25px_rgba(34,211,238,0.8)] hover:scale-105"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current pl-1" />}
            </button>
            <button 
              onClick={handleNext}
              className="text-slate-400 hover:text-white transition-colors p-2"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center justify-end gap-3 min-w-[200px] w-1/3">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-slate-400 hover:text-cyan-400 transition-colors"
          >
            {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (parseFloat(e.target.value) > 0) {
                setIsMuted(false);
              }
            }}
            className="w-24 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
        </div>
      </div>
      
      {/* Custom CSS for spinning animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }
      `}} />
    </div>
  );
}
