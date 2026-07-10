import { motion } from 'motion/react';
import { Heart, Sparkles, Navigation, ArrowRight } from 'lucide-react';

interface Scene3Props {
  onNext: () => void;
}

export default function Scene3({ onNext }: Scene3Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center select-none z-10 relative">
      <div className="max-w-3xl w-full space-y-12">
        
        {/* Decorative Floating Sparkles */}
        <div className="flex justify-center gap-6 text-gold-300">
          <motion.div
            animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          >
            <Sparkles className="w-6 h-6 filter drop-shadow-[0_0_8px_rgba(213,184,117,0.6)]" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.5 }}
            className="text-red-400"
          >
            <Heart className="w-8 h-8 fill-current filter drop-shadow-[0_0_12px_rgba(239,68,68,0.5)]" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0], opacity: [0.5, 0.9, 0.5] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: 1 }}
          >
            <Sparkles className="w-5 h-5 filter drop-shadow-[0_0_6px_rgba(213,184,117,0.5)]" />
          </motion.div>
        </div>

        {/* Core Message in gorgeous glassmorphism */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="p-8 md:p-12 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-8 relative overflow-hidden"
        >
          {/* Top light sweep ornament */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />
          
          <div className="space-y-4">
            <span className="text-xs tracking-widest font-sans uppercase text-gold-300 font-semibold block">
              ✦ The Magic is Awake ✦
            </span>
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gold-100 to-gold-300 pl-2">
              Let the Stars Align
            </h2>
          </div>

          <p className="font-serif italic text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
            "Every particle floating around you is a reflection of the warmth you bring into the world. Every rose petal, every heart, and every shining star is here to remind you of how deeply you are valued."
          </p>

          <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
            Take a deep breath, listen to the gentle celestial breeze, and let yourself be carried away by a message waiting just for you.
          </p>

          <div className="pt-4 flex justify-center">
            <button
              id="btn-scene3-next"
              onClick={onNext}
              className="cursor-pointer px-8 py-3.5 rounded-full font-medium text-xs tracking-widest uppercase transition-all duration-300 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 hover:scale-105 active:scale-95 shadow-[0_4px_25px_rgba(213,184,117,0.35)] flex items-center gap-2 group"
            >
              Read Your Letter
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
