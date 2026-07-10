import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowLeft, ArrowRight, Star } from 'lucide-react';

// Core Components
import GalaxyBackground from './components/GalaxyBackground';
import AmbientAudioControls from './components/AmbientAudioControls';

// Scenes
import Scene1 from './components/Scene1';
import Scene2 from './components/Scene2';
import Scene3 from './components/Scene3';
import Scene4 from './components/Scene4';
import Scene5 from './components/Scene5';
import Scene6 from './components/Scene6';
import Scene7 from './components/Scene7';

import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [currentScene, setCurrentScene] = useState(1);
  const [maxUnlockedScene, setMaxUnlockedScene] = useState(1);
  const [isAudioOn, setIsAudioOn] = useState(false);

  const handleNext = (nextIndex?: number) => {
    const next = nextIndex || (currentScene + 1);
    if (next <= 7) {
      if (next > maxUnlockedScene) {
        setMaxUnlockedScene(next);
      }
      setCurrentScene(next);
    }
  };

  const handleBack = () => {
    if (currentScene > 1) {
      setCurrentScene(currentScene - 1);
    }
  };

  const handleJumpToScene = (sceneNum: number) => {
    if (sceneNum <= maxUnlockedScene) {
      setCurrentScene(sceneNum);
    }
  };

  const handleRestart = () => {
    setCurrentScene(1);
    // Keep maxUnlockedScene unlocked so they can easily jump back to any scene
    audioEngine.stopMusic();
    setIsAudioOn(false);
  };

  const handleToggleAudio = (status: boolean) => {
    setIsAudioOn(status);
  };

  return (
    <div className="relative min-h-screen w-screen bg-[#070712] text-white overflow-x-hidden selection:bg-gold-500/30 selection:text-gold-100 font-sans">
      
      {/* Cinematic 3D interactive background canvas starfield */}
      <GalaxyBackground currentScene={currentScene} />

      {/* Persistent Ambient Sound Controller in top right */}
      <AmbientAudioControls isAudioOn={isAudioOn} onToggleAudio={handleToggleAudio} />

      {/* Floating Header */}
      <header className="fixed top-5 left-5 z-40 select-none">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
          <span className="font-cinzel text-xs font-semibold tracking-widest text-gold-300 drop-shadow-[0_0_8px_rgba(213,184,117,0.4)]">
            MARIA'S UNIVERSE
          </span>
        </div>
      </header>

      {/* Main Cinematic Stage */}
      <main className="relative min-h-screen w-full flex items-center justify-center py-16 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene}
            initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="w-full flex justify-center"
          >
            {currentScene === 1 && (
              <Scene1 
                onNext={() => handleNext(2)} 
                isAudioOn={isAudioOn} 
                onToggleAudio={handleToggleAudio} 
              />
            )}
            {currentScene === 2 && (
              <Scene2 
                onOpen={() => handleNext(3)} 
              />
            )}
            {currentScene === 3 && (
              <Scene3 
                onNext={() => handleNext(4)} 
              />
            )}
            {currentScene === 4 && (
              <Scene4 
                onNext={() => handleNext(5)} 
              />
            )}
            {currentScene === 5 && (
              <Scene5 
                onNext={() => handleNext(6)} 
              />
            )}
            {currentScene === 6 && (
              <Scene6 
                onNext={() => handleNext(7)} 
              />
            )}
            {currentScene === 7 && (
              <Scene7 
                onRestart={handleRestart} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Left/Right Cinematic Manual Chevrons */}
      {currentScene > 1 && currentScene < 7 && (
        <div className="fixed inset-x-6 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-30">
          {/* Back button */}
          <button
            id="btn-nav-prev"
            onClick={handleBack}
            className="cursor-pointer pointer-events-auto p-3 rounded-full border border-white/5 bg-black/40 backdrop-blur-md hover:bg-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all active:scale-90"
            title="Go to previous chapter"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          {/* Next button (Only if already unlocked) */}
          <button
            id="btn-nav-next"
            onClick={() => handleNext()}
            disabled={currentScene >= maxUnlockedScene}
            className={`pointer-events-auto p-3 rounded-full border transition-all active:scale-90 ${
              currentScene < maxUnlockedScene
                ? "cursor-pointer border-white/5 bg-black/40 hover:bg-white/5 hover:border-white/10 text-slate-400 hover:text-white"
                : "cursor-not-allowed border-transparent bg-white/0 text-slate-600 opacity-20"
            }`}
            title={currentScene < maxUnlockedScene ? "Go to next chapter" : "Complete the scene to unlock next chapter"}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Interactive Bottom Glassmorphic Timeline Tracker */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 select-none">
        <div className="flex items-center gap-3 p-2.5 px-4 rounded-full border border-white/10 bg-black/50 backdrop-blur-md shadow-2xl">
          <span className="text-[10px] font-sans tracking-widest text-slate-500 font-semibold uppercase pr-2">
            Universe Timeline
          </span>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map((num) => {
              const isCurrent = num === currentScene;
              const isUnlocked = num <= maxUnlockedScene;
              return (
                <button
                  key={num}
                  id={`btn-timeline-dot-${num}`}
                  onClick={() => handleJumpToScene(num)}
                  disabled={!isUnlocked}
                  className={`relative flex items-center justify-center transition-all duration-300 ${
                    isCurrent
                      ? "w-6 h-6 rounded-full bg-gold-400 text-slate-950 font-bold text-[10px] scale-110 shadow-[0_0_12px_rgba(251,191,36,0.5)] cursor-pointer"
                      : isUnlocked
                      ? "w-4 h-4 rounded-full bg-slate-800 border border-gold-400/50 hover:bg-gold-500/20 hover:scale-105 cursor-pointer flex items-center justify-center text-gold-300"
                      : "w-3 h-3 rounded-full bg-slate-900 border border-white/5 cursor-not-allowed"
                  }`}
                  title={
                    isCurrent 
                      ? `Currently in Chapter ${num}` 
                      : isUnlocked 
                      ? `Go to Chapter ${num}` 
                      : `Chapter ${num} is locked`
                  }
                >
                  {isCurrent ? (
                    num
                  ) : isUnlocked ? (
                    <Star className="w-2 h-2 fill-current" />
                  ) : null}
                  
                  {/* Glowing active ring around current dot */}
                  {isCurrent && (
                    <span className="absolute -inset-1 rounded-full border border-gold-300 animate-ping opacity-40 pointer-events-none" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
