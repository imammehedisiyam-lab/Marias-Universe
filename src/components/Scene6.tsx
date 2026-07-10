import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Sparkles, ArrowRight } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface Scene6Props {
  onNext: () => void;
}

interface ConstellationPoint {
  x: number;
  y: number;
  starSize: number;
}

interface ConstellationLine {
  from: number;
  to: number;
}

// Coordinate grid maps M-A-R-I-A onto an exact responsive aspect ratio
// Based on a canonical 1000 x 400 space, scaled dynamically to the canvas size
const canonicalPoints: ConstellationPoint[] = [
  // M
  { x: 100, y: 320, starSize: 4 }, // 0
  { x: 100, y: 120, starSize: 5 }, // 1
  { x: 170, y: 220, starSize: 4 }, // 2
  { x: 240, y: 120, starSize: 5 }, // 3
  { x: 240, y: 320, starSize: 4 }, // 4

  // A
  { x: 300, y: 320, starSize: 4 }, // 5
  { x: 360, y: 120, starSize: 6 }, // 6 (Apex)
  { x: 420, y: 320, starSize: 4 }, // 7
  { x: 330, y: 230, starSize: 3 }, // 8 (Crossbar Left)
  { x: 390, y: 230, starSize: 3 }, // 9 (Crossbar Right)

  // R
  { x: 480, y: 320, starSize: 4 }, // 10
  { x: 480, y: 120, starSize: 5 }, // 11
  { x: 570, y: 120, starSize: 5 }, // 12
  { x: 570, y: 220, starSize: 4 }, // 13
  { x: 480, y: 220, starSize: 4 }, // 14
  { x: 520, y: 220, starSize: 3 }, // 15
  { x: 580, y: 320, starSize: 5 }, // 16

  // I
  { x: 670, y: 120, starSize: 4 }, // 17
  { x: 730, y: 120, starSize: 4 }, // 18
  { x: 700, y: 120, starSize: 5 }, // 19 (Center Top)
  { x: 700, y: 320, starSize: 5 }, // 20 (Center Bottom)
  { x: 670, y: 320, starSize: 4 }, // 21
  { x: 730, y: 320, starSize: 4 }, // 22

  // A
  { x: 790, y: 320, starSize: 4 }, // 23
  { x: 850, y: 120, starSize: 6 }, // 24 (Apex)
  { x: 910, y: 320, starSize: 4 }, // 25
  { x: 820, y: 230, starSize: 3 }, // 26 (Crossbar Left)
  { x: 880, y: 230, starSize: 3 }  // 27 (Crossbar Right)
];

const lines: ConstellationLine[] = [
  // M
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },

  // A
  { from: 5, to: 6 },
  { from: 6, to: 7 },
  { from: 8, to: 9 },

  // R
  { from: 10, to: 11 },
  { from: 11, to: 12 },
  { from: 12, to: 13 },
  { from: 13, to: 14 },
  { from: 15, to: 16 },

  // I
  { from: 17, to: 18 },
  { from: 19, to: 20 },
  { from: 21, to: 22 },

  // A
  { from: 23, to: 24 },
  { from: 24, to: 25 },
  { from: 26, to: 27 }
];

export default function Scene6({ onNext }: Scene6Props) {
  const [stage, setStage] = useState<'prompt' | 'drawing' | 'completed'>('prompt');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // Animation state tracking
  const currentLineIndexRef = useRef(0);
  const lineProgressRef = useRef(0); // 0 to 1 for current drawing segment

  const triggerConstellation = () => {
    if (stage !== 'prompt') return;
    setStage('drawing');
    
    // Play spark arpeggio
    audioEngine.triggerSparkle();
  };

  useEffect(() => {
    if (stage !== 'drawing') return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = Math.min(container.clientHeight, 400));

    const handleResize = () => {
      if (!canvas || !container) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = Math.min(container.clientHeight, 400);
    };
    window.addEventListener('resize', handleResize);

    // Scaling helpers: coordinates map onto a responsive box inside the container
    const scalePoint = (p: ConstellationPoint) => {
      const padding = 40;
      const targetWidth = width - padding * 2;
      const targetHeight = height - padding * 2;
      
      // Keep aspect ratio
      const scaleX = targetWidth / 1000;
      const scaleY = targetHeight / 400;
      const scale = Math.min(scaleX, scaleY);
      
      const offsetX = padding + (targetWidth - 1000 * scale) / 2;
      const offsetY = padding + (targetHeight - 400 * scale) / 2;

      return {
        x: offsetX + p.x * scale,
        y: offsetY + p.y * scale,
        starSize: p.starSize
      };
    };

    let lastSoundTime = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Render all scale-adjusted stars (points)
      canonicalPoints.forEach((p, idx) => {
        const scaled = scalePoint(p);
        
        // Glow effect
        const pulse = 2 + Math.sin(Date.now() * 0.005 + idx) * 1.5;
        ctx.shadowBlur = 10 + pulse;
        ctx.shadowColor = '#fbbf24';

        // Star core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(scaled.x, scaled.y, scaled.starSize / 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Cross flare on stars
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(scaled.x - 6, scaled.y);
        ctx.lineTo(scaled.x + 6, scaled.y);
        ctx.moveTo(scaled.x, scaled.y - 6);
        ctx.lineTo(scaled.x, scaled.y + 6);
        ctx.stroke();
      });
      ctx.shadowBlur = 0; // Reset

      // 2. Render already fully completed lines
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
      ctx.lineWidth = 2.0;
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(251, 191, 36, 0.6)';

      for (let i = 0; i < currentLineIndexRef.current; i++) {
        const line = lines[i];
        const fromP = scalePoint(canonicalPoints[line.from]);
        const toP = scalePoint(canonicalPoints[line.to]);

        ctx.beginPath();
        ctx.moveTo(fromP.x, fromP.y);
        ctx.lineTo(toP.x, toP.y);
        ctx.stroke();
      }

      // 3. Draw active drawing line segment
      if (currentLineIndexRef.current < lines.length) {
        const line = lines[currentLineIndexRef.current];
        const fromP = scalePoint(canonicalPoints[line.from]);
        const toP = scalePoint(canonicalPoints[line.to]);

        // Draw partial line segment
        const currentX = fromP.x + (toP.x - fromP.x) * lineProgressRef.current;
        const currentY = fromP.y + (toP.y - fromP.y) * lineProgressRef.current;

        ctx.beginPath();
        ctx.moveTo(fromP.x, fromP.y);
        ctx.lineTo(currentX, currentY);
        ctx.stroke();

        // Increment drawing segment
        lineProgressRef.current += 0.024; // speed of drawing trace

        if (lineProgressRef.current >= 1.0) {
          lineProgressRef.current = 0;
          currentLineIndexRef.current += 1;

          // Trigger deep celestial chime when segment connects
          audioEngine.triggerConstellationNode(currentLineIndexRef.current);
        }
      } else {
        // Drawing complete! Move to completed stage
        setStage('completed');
        return;
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [stage]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center select-none z-10 relative">
      <div className="max-w-4xl w-full flex flex-col items-center space-y-8">
        
        {/* Stage 1: The Touch Prompt */}
        <AnimatePresence mode="wait">
          {stage === 'prompt' && (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1 }}
              className="space-y-8 flex flex-col items-center cursor-pointer"
              onClick={triggerConstellation}
            >
              <div className="space-y-3">
                <span className="px-3 py-1.5 rounded-full text-[10px] tracking-widest uppercase bg-gold-400/10 text-gold-200 border border-gold-300/20 font-sans font-semibold">
                  Scene VI
                </span>
                <h2 className="font-cinzel text-3xl md:text-4xl text-white font-medium tracking-wide">
                  "Touch the brightest star."
                </h2>
                <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                  Deep within the cosmos lies a sleeping constellation. Touch the beacon star to bring it to life.
                </p>
              </div>

              {/* Glowing, pulsing golden beacon star */}
              <div className="relative h-44 w-44 flex items-center justify-center mt-4">
                <div className="absolute inset-0 bg-gold-400/25 rounded-full blur-2xl animate-ping opacity-60" />
                <div className="absolute inset-4 bg-gold-300/20 rounded-full blur-xl animate-pulse" />
                
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative p-6 rounded-full border border-gold-300/30 bg-black/40 backdrop-blur-md shadow-[0_0_40px_rgba(213,184,117,0.4)] text-gold-300 cursor-pointer group transition-all duration-300"
                >
                  <Star className="w-12 h-12 fill-current filter drop-shadow-[0_0_15px_rgba(251,191,36,0.8)] group-hover:rotate-45 transition-transform duration-500" />
                  
                  {/* Subtle orbital dots */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-dashed border-gold-300/10 rounded-full animate-[spin_10s_linear_infinite]" />
                </motion.div>
              </div>

              <span className="text-xs tracking-widest text-gold-300/80 animate-pulse uppercase font-semibold">
                ✦ CLICK THE STAR TO WISH ✦
              </span>
            </motion.div>
          )}

          {/* Stage 2 & 3: Constellation Board Drawing & Completion */}
          {stage !== 'prompt' && (
            <motion.div
              key="board"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="w-full flex flex-col items-center space-y-6"
            >
              <div className="text-center space-y-2">
                <span className="text-xs tracking-widest font-sans uppercase text-gold-300 font-semibold block animate-pulse">
                  {stage === 'drawing' ? "✧ TRACING CONSTELLATION ✧" : "✦ THE SKY SPELLS YOUR NAME ✦"}
                </span>
                <p className="text-slate-400 text-xs md:text-sm">
                  {stage === 'drawing' 
                    ? "Connecting stardust across the infinite night..." 
                    : "A celestial tribute drawn permanently in the night sky."}
                </p>
              </div>

              {/* Responsive drawing area */}
              <div 
                ref={containerRef}
                className="w-full h-80 border border-white/5 rounded-3xl bg-black/30 backdrop-blur-sm relative overflow-hidden flex items-center justify-center shadow-[inset_0_0_30px_rgba(251,191,36,0.03)]"
              >
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
              </div>

              {/* Stage 3: Blessing Reveal */}
              <AnimatePresence>
                {stage === 'completed' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="space-y-6 flex flex-col items-center"
                  >
                    <p className="font-serif italic text-lg md:text-xl text-gold-100 max-w-lg leading-relaxed drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
                      « "May every dream in your heart find its way to reality." »
                    </p>

                    <button
                      id="btn-scene6-next"
                      onClick={onNext}
                      className="cursor-pointer px-8 py-3.5 rounded-full font-medium text-xs tracking-widest uppercase transition-all duration-300 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 hover:scale-105 active:scale-95 shadow-[0_4px_25px_rgba(213,184,117,0.35)] flex items-center gap-2 group"
                    >
                      Enter the Finale
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
