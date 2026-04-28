/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { SnakeGame } from "./components/SnakeGame";
import { TRACKS } from "./data/tracks";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Footer } from "./components/Footer";

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => console.error("Playback failed", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  return (
    <div className="w-screen h-screen bg-slate-950 text-slate-100 font-sans flex flex-col overflow-hidden">
      <Header />

      <main className="flex-1 flex overflow-hidden">
        <Sidebar 
          currentTrack={currentTrack} 
          setCurrentTrack={setCurrentTrack} 
          setIsPlaying={setIsPlaying} 
        />

        <section className="flex-1 flex flex-col items-center justify-center p-8 relative" style={{ backgroundImage: 'radial-gradient(at top, #0f172a, #020617)' }}>
          <SnakeGame />
        </section>
      </main>

      <Footer 
        currentTrack={currentTrack} 
        isPlaying={isPlaying} 
        setIsPlaying={setIsPlaying} 
        handleNext={handleNext} 
        handlePrev={handlePrev} 
        currentTime={currentTime}
        duration={duration}
      />

      <audio
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onEnded={handleNext}
        onTimeUpdate={handleTimeUpdate}
        className="hidden"
      />
    </div>
  );
}


