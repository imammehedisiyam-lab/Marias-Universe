import { motion } from 'motion/react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

interface Scene7Props {
  onRestart: () => void;
}

export default function Scene7({ onRestart }: Scene7Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center select-none z-10 relative overflow-hidden">
      
      {/* Visual focal ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-radial from-rose-500/10 to-transparent blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-2xl w-full space-y-10 relative">
        
        {/* Glowing Heart Seal */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: [1, 1.1, 1], rotate: 0 }}
          transition={{
            scale: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' },
            default: { type: 'spring', damping: 10 }
          }}
          className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-rose-600 to-red-500 shadow-[0_0_40px_rgba(239,68,68,0.5)] border border-red-400/40 flex items-center justify-center text-white"
        >
          <Heart className="w-8 h-8 fill-current text-white" />
        </motion.div>

        {/* Grand Finale Cinematic Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="p-8 md:p-12 rounded-3xl border border-white/10 bg-white/[0.01] backdrop-blur-xl shadow-[0_30px_70px_rgba(0,0,0,0.7)] space-y-8 relative overflow-hidden"
        >
          {/* Accent Borders */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-rose-500/20 to-transparent" />

          <div className="space-y-4">
            <span className="text-[10px] tracking-widest font-sans uppercase text-gold-300 font-semibold block flex items-center justify-center gap-2 animate-pulse">
              <Sparkles className="w-3.5 h-3.5 fill-current" /> GRAND FINALE <Sparkles className="w-3.5 h-3.5 fill-current" />
            </span>
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gold-200 to-rose-200 pl-2 leading-tight">
              Thank You for Being My Precious Friend.
            </h2>
          </div>

          <div className="space-y-6 font-serif">
            <p className="italic text-base md:text-lg text-slate-100 leading-relaxed max-w-lg mx-auto">
              "No matter where life takes us, I hope you always remember that someone once created an entire little universe just to make you smile."
            </p>
          </div>

          <div className="pt-6 border-t border-white/5 space-y-2">
            <p className="text-[10px] uppercase font-sans tracking-widest text-slate-500 font-medium">
              Hand-crafted with infinite care
            </p>
            <p className="font-cinzel font-semibold text-lg text-gold-300 flex items-center justify-center gap-2">
              Made with love by Siyam ❤️
            </p>
          </div>
        </motion.div>

        {/* Replay action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="pt-2"
        >
          <button
            id="btn-replay"
            onClick={onRestart}
            className="cursor-pointer px-6 py-3 rounded-full border border-white/10 hover:border-gold-300/30 bg-white/[0.02] hover:bg-gold-400/5 text-xs text-slate-400 hover:text-gold-200 font-medium tracking-widest uppercase transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Experience the Magic Again
          </button>
        </motion.div>

      </div>
    </div>
  );
}
