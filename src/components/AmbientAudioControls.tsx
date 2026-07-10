import { useEffect, useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface AmbientAudioControlsProps {
  isAudioOn: boolean;
  onToggleAudio: (status: boolean) => void;
}

export default function AmbientAudioControls({ isAudioOn, onToggleAudio }: AmbientAudioControlsProps) {
  const [volume, setVolume] = useState(0.6);
  const [showSlider, setShowSlider] = useState(false);
  const sliderTimeoutRef = useRef<number | null>(null);

  const handleTogglePlay = () => {
    if (isAudioOn) {
      audioEngine.stopMusic();
      onToggleAudio(false);
    } else {
      audioEngine.startMusic();
      onToggleAudio(true);
    }
  };

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioEngine.setVolume(val);
    if (val === 0) {
      audioEngine.stopMusic();
      onToggleAudio(false);
    } else if (!isAudioOn) {
      audioEngine.startMusic();
      onToggleAudio(true);
    }

    // Keep slider open while interacting
    resetSliderTimer();
  };

  const resetSliderTimer = () => {
    if (sliderTimeoutRef.current) {
      clearTimeout(sliderTimeoutRef.current);
    }
    sliderTimeoutRef.current = window.setTimeout(() => {
      setShowSlider(false);
    }, 3000);
  };

  const handleMouseEnter = () => {
    setShowSlider(true);
    if (sliderTimeoutRef.current) {
      clearTimeout(sliderTimeoutRef.current);
    }
  };

  const handleMouseLeave = () => {
    resetSliderTimer();
  };

  useEffect(() => {
    return () => {
      if (sliderTimeoutRef.current) {
        clearTimeout(sliderTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="fixed top-5 right-5 z-50 flex items-center gap-3 select-none"
    >
      {/* Volume Slider Drawer */}
      <AnimatePresence>
        {showSlider && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex items-center gap-2 p-2 px-3 rounded-full border border-white/10 bg-black/60 backdrop-blur-md shadow-2xl h-10"
          >
            <input
              id="volume-slider"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 md:w-24 accent-gold-400 cursor-pointer h-1 rounded-lg bg-white/20 outline-none"
            />
            <span className="text-[10px] font-mono text-gold-300 w-6 text-center">
              {Math.round(volume * 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Music Button Dock */}
      <div className="flex items-center gap-2 p-1 px-2 rounded-full border border-white/10 bg-black/50 backdrop-blur-md shadow-lg h-10 hover:border-white/20 transition-all duration-300">
        
        {/* Equalizer Visualizer (Renders cute pulsing audio bars) */}
        <div className="flex items-end gap-[2px] h-4 px-2 select-none pointer-events-none">
          {[1, 2, 3, 4].map((bar) => (
            <div
              key={bar}
              className="w-[2px] bg-gradient-to-t from-gold-500 to-gold-300 rounded-full"
              style={{
                height: isAudioOn ? '100%' : '20%',
                animation: isAudioOn 
                  ? `equalizer-pulse-${bar} ${0.6 + bar * 0.15}s ease-in-out infinite alternate`
                  : 'none',
                transformOrigin: 'bottom'
              }}
            />
          ))}
        </div>

        {/* Play / Pause Toggle Trigger */}
        <button
          id="btn-music-toggle"
          onClick={handleTogglePlay}
          className="cursor-pointer p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-all active:scale-95 flex items-center justify-center"
          title={isAudioOn ? "Mute Music" : "Play Celestial Music"}
        >
          {isAudioOn ? (
            <Volume2 className="w-4 h-4 text-gold-300 animate-[pulse_2s_infinite]" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>
      </div>

      {/* Styled inline animation for equalizer bars */}
      <style>{`
        @keyframes equalizer-pulse-1 {
          0% { transform: scaleY(0.2); }
          100% { transform: scaleY(1.0); }
        }
        @keyframes equalizer-pulse-2 {
          0% { transform: scaleY(0.3); }
          100% { transform: scaleY(0.95); }
        }
        @keyframes equalizer-pulse-3 {
          0% { transform: scaleY(0.15); }
          100% { transform: scaleY(0.85); }
        }
        @keyframes equalizer-pulse-4 {
          0% { transform: scaleY(0.4); }
          100% { transform: scaleY(1.0); }
        }
      `}</style>
    </div>
  );
}
