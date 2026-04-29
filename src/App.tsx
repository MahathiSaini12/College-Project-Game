import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pt-8 pb-32 selection:bg-pink-500/30 font-sans">
      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 mb-4 flex flex-col items-center justify-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-32 bg-purple-600/20 blur-[100px] rounded-full point-events-none"></div>
        <h1 className="text-5xl md:text-6xl font-black text-center mb-2 tracking-tighter flex items-center gap-4 z-10">
          <Sparkles className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]">
            NEON
          </span>
          <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            SNAKE
          </span>
        </h1>
        <p className="text-slate-400 font-mono text-sm tracking-widest z-10">PLAY BEATS. EAT BITS.</p>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 z-10 flex flex-col">
        <SnakeGame />
      </main>

      {/* Music Player Footer */}
      <MusicPlayer />
    </div>
  );
}
