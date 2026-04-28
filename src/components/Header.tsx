export function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-8 bg-slate-900/50 border-b border-white/5">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <span className="text-xs font-bold font-sans">NP</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white font-sans">NEON <span className="text-cyan-400">PULSE</span></h1>
      </div>
      <nav className="flex space-x-6 text-sm font-medium text-slate-400 font-sans">
        <a href="#" className="text-cyan-400">PLAYGROUND</a>
        <a href="#" className="hover:text-white">LEADERBOARD</a>
        <a href="#" className="hover:text-white">AI GENERATOR</a>
      </nav>
      <div className="flex items-center space-x-4">
        <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10"></div>
      </div>
    </header>
  );
}
