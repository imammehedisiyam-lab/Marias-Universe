import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Sparkles, Heart } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface Scene1Props {
  onNext: () => void;
  isAudioOn: boolean;
  onToggleAudio: (status: boolean) => void;
}

export default function Scene1({ onNext, isAudioOn, onToggleAudio }: Scene1Props) {
  const [step, setStep] = useState<'quote' | 'star-reveal' | 'name-reveal'>('quote');

  useEffect(() => {
    // Stage 1: Display quote, then fade out and show glowing star
    const quoteTimer = setTimeout(() => {
      setStep('star-reveal');
    }, 4500);

    // Stage 2: Star blooms into the name Maria
    const starTimer = setTimeout(() => {
      setStep('name-reveal');
    }, 8500);

    return () => {
      clearTimeout(quoteTimer);
      clearTimeout(starTimer);
    };
  }, []);

  const handleStartWithSound = () => {
    onToggleAudio(true);
    audioEngine.startMusic();
    onNext();
  };

  const handleStartWithoutSound = () => {
    onToggleAudio(false);
    onNext();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center select-none z-10 relative">
      <AnimatePresence mode="wait">
        {step === 'quote' && (
          <motion.div
            key="quote"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="max-w-xl space-y-4"
          >
            <p className="font-cinzel text-xl md:text-2xl text-gold-200 tracking-wider font-light leading-relaxed">
              « Among billions of stars in the universe... »
            </p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 1.5 }}
              className="font-serif italic text-base md:text-lg text-slate-400 tracking-wide"
            >
              some shine a little brighter.
            </motion.p>
          </motion.div>
        )}

        {step === 'star-reveal' && (
          <motion.div
            key="star"
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: 1, scale: [0.2, 1.2, 1] }}
            exit={{ opacity: 0, scale: 3, filter: 'blur(10px)' }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            className="flex flex-col items-center justify-center"
          >
            {/* The single brightest star */}
            <div className="relative">
              <div className="absolute inset-0 bg-gold-300 rounded-full blur-3xl opacity-60 w-32 h-32 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-80 w-16 h-16 -translate-x-1/2 -translate-y-1/2" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                className="w-12 h-12 text-gold-300 relative"
              >
                <Sparkles className="w-full h-full fill-current filter drop-shadow-[0_0_15px_rgba(213,184,117,0.8)]" />
              </motion.div>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="mt-8 font-serif text-sm tracking-widest uppercase text-slate-400"
            >
              Aligning the cosmos for you...
            </motion.p>
          </motion.div>
        )}

        {step === 'name-reveal' && (
          <motion.div
            key="name"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="space-y-8 flex flex-col items-center"
          >
            <div className="relative">
              {/* Cinematic background flare */}
              <div className="absolute -inset-10 bg-radial from-gold-400/20 via-transparent to-transparent blur-2xl animate-pulse" />
              
              <motion.h1
                initial={{ letterSpacing: '0.2em' }}
                animate={{ letterSpacing: '0.4em' }}
                transition={{ duration: 2.5, ease: 'easeOut' }}
                className="font-cinzel text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-100 via-gold-300 to-white drop-shadow-[0_0_35px_rgba(213,184,117,0.45)] pl-[0.4em]"
              >
                ✨ MARIA ✨
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-serif italic text-base md:text-lg text-slate-300 max-w-md leading-relaxed"
            >
              A cosmic gift crafted with appreciation and kindness.
            </motion.p>

            {/* Audio Interaction / Gateway Choice */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 1.2 }}
              className="pt-6 space-y-4 max-w-md w-full"
            >
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md shadow-2xl space-y-4">
                <p className="text-xs tracking-wider uppercase font-sans text-gold-300 font-semibold flex items-center justify-center gap-2">
                  <Volume2 className="w-4 h-4 animate-bounce" /> Recommended: Sound On
                </p>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  This universe features custom-synthesized ambient celestial music that changes with the scenes. Turn your volume up for the full cinematic experience.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                  <button
                    id="btn-sound-on"
                    onClick={handleStartWithSound}
                    className="cursor-pointer px-6 py-3 rounded-xl font-medium text-xs tracking-widest uppercase transition-all duration-300 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(213,184,117,0.3)] flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 fill-current" /> Begin with Music
                  </button>
                  <button
                    id="btn-sound-off"
                    onClick={handleStartWithoutSound}
                    className="cursor-pointer px-6 py-3 rounded-xl font-medium text-xs tracking-widest uppercase transition-all duration-300 border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-slate-300 hover:text-white flex items-center justify-center gap-2"
                  >
                    Enter in Silence
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
