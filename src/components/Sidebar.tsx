import { TRACKS } from "../data/tracks";

interface SidebarProps {
  currentTrack: number;
  setCurrentTrack: (idx: number) => void;
  setIsPlaying: (playing: boolean) => void;
}

export function Sidebar({ currentTrack, setCurrentTrack, setIsPlaying }: SidebarProps) {
  return (
    <aside className="w-72 bg-slate-900/30 p-6 border-r border-white/5 flex flex-col font-sans">
      <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">AI Generated Playlist</h2>
      <div className="space-y-4">
        {TRACKS.map((track, idx) => {
          const isActive = currentTrack === idx;
          return (
            <div 
              key={track.id}
              onClick={() => {
                setCurrentTrack(idx);
                setIsPlaying(true);
              }}
              className={`p-3 rounded-xl flex items-center space-x-4 cursor-pointer transition-all group ${
                isActive ? 'bg-cyan-500/10 border border-cyan-500/30' : 'hover:bg-white/5'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                isActive ? 'bg-slate-800 border border-cyan-400/20' : 'bg-slate-800 border border-white/5'
              }`}>
                <svg className={`w-6 h-6 ${isActive ? 'text-cyan-400' : 'text-slate-600 group-hover:text-fuchsia-400'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <div className="overflow-hidden">
                <p className={`text-sm font-semibold truncate ${isActive ? 'text-cyan-400' : 'text-slate-300'}`}>{track.title}</p>
                <p className="text-xs text-slate-500 italic truncate">{track.author}</p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
