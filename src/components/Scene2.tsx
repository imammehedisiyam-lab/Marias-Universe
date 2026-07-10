import { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Sparkles, Heart } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface Scene2Props {
  onOpen: () => void;
}

export default function Scene2({ onOpen }: Scene2Props) {
  const [isOpening, setIsOpening] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    
    // Play magical chime sweep!
    audioEngine.triggerSparkle();

    // Staggered transition to Scene 3
    setTimeout(() => {
      onOpen();
    }, 1800);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center select-none z-10 relative">
      <div className="max-w-2xl w-full flex flex-col items-center space-y-8">
        
        {/* Descriptive intro */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="space-y-4"
        >
          <span className="px-4 py-1.5 rounded-full text-xs tracking-widest uppercase bg-gold-400/10 text-gold-200 border border-gold-300/20 font-sans font-medium">
            A Cosmic Surprise
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl text-white font-medium tracking-wide">
            "Someone created this little universe just for you."
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
            A secret box floating in the cosmos, carrying a touch of magic. Click it to reveal what's inside.
          </p>
        </motion.div>

        {/* 3D Gift Box Interactive Container */}
        <div className="relative h-72 w-72 flex items-center justify-center py-6">
          {/* Background Ambient Glow */}
          <div className={`absolute inset-0 bg-radial from-gold-300/20 via-transparent to-transparent blur-3xl rounded-full transition-all duration-1000 ${isHovered ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} />
          
          <motion.div
            animate={
              isOpening
                ? { 
                    scale: [1, 0.9, 1.4, 0],
                    rotate: [0, -10, 15, -20, 360],
                    filter: ['blur(0px)', 'blur(0px)', 'blur(5px)', 'blur(15px)']
                  }
                : isHovered
                ? { y: -10 }
                : { y: [0, -6, 0] }
            }
            transition={
              isOpening
                ? { duration: 1.5, ease: 'easeInOut' }
                : { repeat: Infinity, duration: 4, ease: 'easeInOut' }
            }
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleOpenGift}
            className="relative cursor-pointer group"
          >
            {/* Elegant Magical Sparkles surrounding the box */}
            <div className="absolute -inset-6 border border-gold-400/15 rounded-full animate-[spin_15s_linear_infinite]" />
            <div className="absolute -inset-12 border border-dashed border-white/5 rounded-full animate-[spin_25s_linear_infinite_reverse]" />

            {/* Glowing floating hearts when hovered */}
            {isHovered && !isOpening && (
              <>
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 0 }}
                  animate={{ opacity: 0.8, scale: 1, y: -40 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-6 top-0 text-red-400"
                >
                  <Heart className="w-5 h-5 fill-current" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 0 }}
                  animate={{ opacity: 0.8, scale: 0.8, y: -50, x: 30 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-4 top-2 text-rose-300"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 0 }}
                  animate={{ opacity: 0.9, scale: 0.7, y: -30, x: -30 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-2 top-4 text-gold-300"
                >
                  <Sparkles className="w-4 h-4 fill-current" />
                </motion.div>
              </>
            )}

            {/* Premium Gold/Midnight-Blue Gift Box Design */}
            <div className="relative w-40 h-40">
              {/* Box Lid */}
              <motion.div
                animate={isOpening ? { y: -120, x: 30, rotate: 45, opacity: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 rounded-md shadow-lg z-10 flex items-center justify-center border-b border-gold-300/30"
              >
                {/* Bow */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-6 flex justify-between z-20">
                  <div className="w-6 h-6 border-4 border-gold-300 rounded-full rotate-45 transform origin-bottom-right" />
                  <div className="w-6 h-6 border-4 border-gold-300 rounded-full -rotate-45 transform origin-bottom-left" />
                </div>
                {/* Horizontal Ribbon on Lid */}
                <div className="w-6 h-full bg-slate-900 border-x border-gold-300/50" />
              </motion.div>

              {/* Box Body */}
              <div className="absolute bottom-0 left-1 right-1 h-32 bg-slate-900 border border-gold-400/40 rounded-b-lg overflow-hidden flex shadow-2xl justify-center">
                {/* Vertical Ribbon */}
                <div className="w-6 h-full bg-gradient-to-b from-gold-500 via-gold-400 to-gold-600 border-x border-gold-300/50 flex items-center justify-center">
                  <motion.div
                    animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
                    className="text-slate-950 font-bold"
                  >
                    <Gift className="w-4 h-4" />
                  </motion.div>
                </div>

                {/* Left Side Gold Filigree */}
                <div className="absolute left-2 top-4 bottom-4 w-12 border-l border-y border-gold-400/10 rounded-l-md pointer-events-none" />
                {/* Right Side Gold Filigree */}
                <div className="absolute right-2 top-4 bottom-4 w-12 border-r border-y border-gold-400/10 rounded-r-md pointer-events-none" />
                
                {/* Inner Glow emanating upward */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gold-400/20 to-transparent opacity-50" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action Call */}
        <motion.div
          animate={isOpening ? { opacity: 0 } : { opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-xs font-sans tracking-widest text-gold-300 font-semibold cursor-pointer select-none"
          onClick={handleOpenGift}
        >
          {isOpening ? "REVEALING UNIVERSE..." : "✦ TAP THE BOX TO UNLOCK THE MAGIC ✦"}
        </motion.div>
      </div>
    </div>
  );
}
