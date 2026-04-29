import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';
import { Trophy, Play, RotateCcw, Pause } from 'lucide-react';

export function SnakeGame() {
  const { snake, food, gameOver, score, isPaused, resetGame, gridSize } = useSnakeGame();

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 relative">
      <div className="flex items-center justify-between w-full max-w-md mb-6">
        <div className="flex items-center gap-2 text-neon-green font-mono text-xl shadow-[0_0_10px_rgba(34,197,94,0.5)] bg-slate-900/50 px-4 py-2 rounded-lg border border-green-500/30">
          <Trophy className="w-6 h-6 text-green-400" />
          <span className="text-green-400 glow-text-green">{score}</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={resetGame}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-green-400 hover:bg-slate-700 transition-colors border border-slate-600 hover:border-green-500/50 hover:shadow-[0_0_10px_rgba(34,197,94,0.3)]"
            title="Restart Game"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative p-1 rounded-xl bg-slate-900 shadow-[0_0_30px_rgba(139,92,246,0.2)] border border-purple-500/30">
        <div 
          className="grid bg-slate-950 rounded-lg overflow-hidden relative border border-slate-800"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            width: 'min(80vw, 500px)',
            height: 'min(80vw, 500px)'
          }}
        >
          {/* Grid background lines */}
          <div className="absolute inset-0 z-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)',
            backgroundSize: `calc(100% / ${gridSize}) calc(100% / ${gridSize})`
          }}></div>

          {Array.from({ length: gridSize * gridSize }).map((_, i) => {
            const x = i % gridSize;
            const y = Math.floor(i / gridSize);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = !isSnakeHead && snake.some((segment) => segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className="relative z-10 w-full h-full"
              >
                {isSnakeHead && (
                  <div className="absolute inset-0.5 bg-green-400 rounded-sm shadow-[0_0_10px_rgba(74,222,128,0.8)] z-20"></div>
                )}
                {isSnakeBody && (
                  <div className="absolute inset-0.5 bg-green-600/80 rounded-sm shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
                )}
                {isFood && (
                  <div className="absolute inset-1 bg-pink-500 rounded-full shadow-[0_0_12px_rgba(236,72,153,0.9)] animate-pulse"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 z-30 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl p-6 text-center">
            {gameOver ? (
              <>
                <h2 className="text-4xl font-black text-pink-500 mb-2 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)] tracking-wider">GAME OVER</h2>
                <p className="text-slate-300 mb-6 font-mono text-lg">FINAL SCORE: <span className="text-green-400">{score}</span></p>
                <button
                  onClick={resetGame}
                  className="px-6 py-3 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(236,72,153,0.6)] hover:shadow-[0_0_30px_rgba(236,72,153,1)] hover:-translate-y-1"
                >
                  PLAY AGAIN
                </button>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-black text-cyan-400 mb-6 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] tracking-wider">PAUSED</h2>
                <p className="text-slate-400 mb-2 font-mono text-sm max-w-[200px]">Press SPACE to resume or use movement keys to start</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 text-slate-500 font-mono text-sm tracking-widest text-center px-4">
        USE W,A,S,D OR ARROW KEYS TO MOVE <br />
        SPACE TO PAUSE
      </div>
    </div>
  );
}
