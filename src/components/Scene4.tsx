import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';

interface Scene4Props {
  onNext: () => void;
}

const letterLines = [
  "Dear Maria,",
  "",
  "This isn't just a website.",
  "It's a small universe created with appreciation and kindness.",
  "",
  "Thank you for being such a wonderful, caring, and genuine friend.",
  "",
  "Your smile, your kindness, and your presence make the world a little brighter.",
  "",
  "I hope you continue chasing your dreams and always find happiness wherever life takes you.",
  "",
  "If you ever wonder whether someone appreciates you, remember this little universe.",
  "It was created especially for you.",
  "",
  "You'll always be my Precious Friend.",
  "",
  "— Siyam ❤️"
];

export default function Scene4({ onNext }: Scene4Props) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDone, setIsDone] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (currentLineIndex >= letterLines.length) {
      setIsDone(true);
      return;
    }

    const fullLine = letterLines[currentLineIndex];
    
    // If it's an empty line, add it immediately and move on
    if (fullLine === "") {
      setVisibleLines(prev => [...prev, ""]);
      setCurrentLineIndex(prev => prev + 1);
      return;
    }

    let charIndex = 0;
    setCurrentText("");

    const interval = setInterval(() => {
      if (charIndex < fullLine.length) {
        setCurrentText(prev => prev + fullLine[charIndex]);
        charIndex++;
        
        // Auto scroll to keep typewriter in view on small devices
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
        }
      } else {
        clearInterval(interval);
        // Add complete line to list
        setVisibleLines(prev => [...prev, fullLine]);
        setCurrentText("");
        // Move to next line after a short delay for pacing
        setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1);
        }, 350);
      }
    }, 28); // super smooth typing speed

    return () => clearInterval(interval);
  }, [currentLineIndex]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 select-none z-10 relative">
      <div className="max-w-2xl w-full flex flex-col items-center space-y-6">
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-2"
        >
          <span className="px-3 py-1 rounded-full text-[10px] tracking-widest uppercase bg-rose-400/10 text-rose-300 border border-rose-300/20 font-sans font-semibold">
            Scene IV
          </span>
          <h2 className="font-cinzel text-2xl md:text-3xl text-white font-medium tracking-wide">
            A Heartfelt Letter
          </h2>
        </motion.div>

        {/* Letter Canvas Container */}
        <div 
          ref={scrollContainerRef}
          className="w-full max-h-[60vh] md:max-h-[55vh] overflow-y-auto scrollbar-thin p-6 md:p-10 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative flex flex-col space-y-3"
        >
          {/* Subtle Corner Accents (Vintage Letter Style) */}
          <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-gold-400/20" />
          <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-gold-400/20" />
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-gold-400/20" />
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-gold-400/20" />

          {/* Render fully typed lines */}
          {visibleLines.map((line, idx) => {
            const isSignature = line.startsWith("—");
            const isDear = line.startsWith("Dear");
            return (
              <p
                key={idx}
                className={`font-serif leading-relaxed text-sm md:text-base ${
                  isSignature 
                    ? "text-right font-cinzel text-gold-300 font-semibold pt-4 text-base md:text-lg"
                    : isDear
                    ? "text-gold-200 font-semibold text-base md:text-lg"
                    : "text-slate-200"
                }`}
              >
                {line === "" ? "\u00A0" : line}
              </p>
            );
          })}

          {/* Render currently typing line */}
          {currentLineIndex < letterLines.length && currentText && (
            <p
              className={`font-serif leading-relaxed text-sm md:text-base text-slate-200 ${
                letterLines[currentLineIndex].startsWith("—") 
                  ? "text-right font-cinzel text-gold-300 font-semibold pt-4 text-base md:text-lg" 
                  : letterLines[currentLineIndex].startsWith("Dear")
                  ? "text-gold-200 font-semibold text-base md:text-lg"
                  : ""
              }`}
            >
              {currentText}
              <span className="inline-block w-[2px] h-[1em] bg-gold-400 animate-[ping_0.8s_infinite] ml-0.5 align-middle" />
            </p>
          )}

          {/* Letter Seal decoration at completion */}
          <AnimatePresence>
            {isDone && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 15, delay: 0.5 }}
                className="flex justify-center pt-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-red-500/20 rounded-full blur-lg animate-pulse" />
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-red-600 to-rose-500 border border-red-400/40 shadow-xl flex items-center justify-center text-white">
                    <Heart className="w-6 h-6 fill-current" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Reveal */}
        <AnimatePresence>
          {isDone && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="pt-2"
            >
              <button
                id="btn-scene4-next"
                onClick={onNext}
                className="cursor-pointer px-8 py-3.5 rounded-full font-medium text-xs tracking-widest uppercase transition-all duration-300 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 hover:scale-105 active:scale-95 shadow-[0_4px_25px_rgba(213,184,117,0.35)] flex items-center gap-2"
              >
                Explore Memories
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
