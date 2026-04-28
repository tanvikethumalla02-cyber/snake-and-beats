import { TRACKS } from "../data/tracks";

interface FooterProps {
  currentTrack: number;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  handleNext: () => void;
  handlePrev: () => void;
  currentTime: number;
  duration: number;
}

const formatTime = (time: number) => {
  if (isNaN(time)) return "0:00";
  const m = Math.floor(time / 60);
  const s = Math.floor(time % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

export function Footer({ currentTrack, isPlaying, setIsPlaying, handleNext, handlePrev, currentTime, duration }: FooterProps) {
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  
  return (
    <footer className="h-24 bg-slate-900 border-t border-white/10 px-8 flex items-center justify-between font-sans shrink-0">
      {/* Now Playing Info */}
      <div className="w-64 flex items-center space-x-4">
        <div className="w-12 h-12 bg-gradient-to-t from-cyan-600 to-fuchsia-600 rounded-lg shadow-lg flex-shrink-0 animate-pulse"></div>
        <div className="overflow-hidden">
          <p className="text-sm font-bold text-white truncate">{TRACKS[currentTrack].title}</p>
          <p className="text-xs text-slate-400 uppercase tracking-tight truncate">{TRACKS[currentTrack].author}</p>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex flex-col items-center justify-center flex-1 max-w-md mx-4">
        <div className="flex items-center space-x-8 mb-3">
          <button 
            onClick={handlePrev}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6L19 6v12z"/></svg>
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>
          
          <button 
            onClick={handleNext}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
        </div>
        <div className="w-full flex items-center space-x-3">
          <span className="text-[10px] font-mono text-slate-500 w-8 text-right">{formatTime(currentTime)}</span>
          <div className="flex-1 h-1 bg-slate-800 rounded-full relative">
            <div 
              className="absolute top-0 left-0 h-full bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg transition-all duration-300 pointer-events-none"
              style={{ left: `calc(${progressPercent}% - 6px)` }}
            ></div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 w-8 text-left">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="w-64 flex justify-end items-center space-x-4">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M12 9v6l-4-3H4V9h4l4-3z"/></svg>
        <div className="w-24 h-1 bg-slate-800 rounded-full">
          <div className="h-full w-2/3 bg-slate-400 rounded-full"></div>
        </div>
      </div>
    </footer>
  );
}
