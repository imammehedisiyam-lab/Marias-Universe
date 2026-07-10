import { motion } from 'motion/react';
import { Calendar, Heart, Sparkles, Compass, Star, ArrowRight } from 'lucide-react';

interface Scene5Props {
  onNext: () => void;
}

const memories = [
  {
    id: 1,
    title: "The Beginning",
    sub: "The day our friendship began.",
    desc: "Among billions of paths in the universe, ours crossed. What started as simple words grew into a bond that is rare, pure, and forever treasured.",
    icon: Calendar,
    color: "from-blue-500/10 to-indigo-500/10",
    borderColor: "hover:border-blue-400/30",
    iconColor: "text-blue-300",
    gridClass: "md:col-span-3"
  },
  {
    id: 2,
    title: "Pure Admiration",
    sub: "One thing I admire about you.",
    desc: "Your absolute authenticity. You stay completely true to who you are, lifting up everyone around you. You are a genuine, shining light.",
    icon: Heart,
    color: "from-rose-500/10 to-pink-500/10",
    borderColor: "hover:border-rose-400/30",
    iconColor: "text-rose-300",
    gridClass: "md:col-span-2 md:row-span-2"
  },
  {
    id: 3,
    title: "Gentle Impact",
    sub: "Your kindness inspires people.",
    desc: "You make empathy look effortless. Your warm spirit inspires others to be softer, kinder, and more honest.",
    icon: Sparkles,
    color: "from-amber-500/10 to-orange-500/10",
    borderColor: "hover:border-amber-400/30",
    iconColor: "text-amber-300",
    gridClass: "md:col-span-2"
  },
  {
    id: 4,
    title: "Unwavering Belief",
    sub: "Never stop believing in yourself.",
    desc: "You possess a quiet strength that can overcome any storm. Whenever doubt creeps in, remember that I believe in you completely.",
    icon: Compass,
    color: "from-emerald-500/10 to-teal-500/10",
    borderColor: "hover:border-emerald-400/30",
    iconColor: "text-emerald-300",
    gridClass: "md:col-span-3"
  },
  {
    id: 5,
    title: "Celestial Blessing",
    sub: "May every dream in your heart come true.",
    desc: "May the cosmos align to fulfill your deepest hopes. Your future is as bright and infinite as the night sky itself.",
    icon: Star,
    color: "from-gold-500/15 to-amber-600/15",
    borderColor: "border-gold-400/30 hover:border-gold-300/60 shadow-[0_0_20px_rgba(213,184,117,0.15)]",
    iconColor: "text-gold-300",
    gridClass: "md:col-span-5"
  }
];

export default function Scene5({ onNext }: Scene5Props) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 15 } }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 select-none z-10 relative overflow-y-auto">
      <div className="max-w-5xl w-full flex flex-col items-center space-y-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="px-3 py-1.5 rounded-full text-[10px] tracking-widest uppercase bg-gold-400/10 text-gold-200 border border-gold-300/20 font-sans font-semibold">
            Chapter V
          </span>
          <h2 className="font-cinzel text-3xl md:text-4xl text-white font-medium tracking-wide">
            Friendship Memories
          </h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Instead of capturing simple photos, these cards hold the true essence of what makes you so special.
          </p>
        </div>

        {/* Bento Grid layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-5 w-full"
        >
          {memories.map((card) => {
            const Icon = card.icon;
            const isSpecial = card.id === 5;
            return (
              <motion.div
                key={card.id}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.01 }}
                className={`group rounded-2xl border border-white/5 bg-gradient-to-br ${card.color} ${card.borderColor} backdrop-blur-md p-6 md:p-8 flex flex-col justify-between transition-all duration-300 shadow-xl ${card.gridClass}`}
              >
                <div className="space-y-4">
                  {/* Icon Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-widest uppercase font-sans text-slate-500 font-semibold">
                      {card.title}
                    </span>
                    <div className={`p-2 rounded-xl bg-white/[0.03] border border-white/5 ${card.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 fill-current" />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="space-y-2">
                    <h3 className={`font-cinzel text-base md:text-lg font-bold ${isSpecial ? 'text-gold-200' : 'text-white'}`}>
                      {card.sub}
                    </h3>
                    <p className="font-serif text-sm text-slate-300 leading-relaxed font-light">
                      {card.desc}
                    </p>
                  </div>
                </div>

                {/* Subtle bottom detail */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-sans font-medium">
                  <span>MARIA'S UNIVERSE</span>
                  <span className={`${card.iconColor} opacity-40 group-hover:opacity-100 transition-opacity duration-300`}>✦ ✦ ✦</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Next step */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="pt-4"
        >
          <button
            id="btn-scene5-next"
            onClick={onNext}
            className="cursor-pointer px-8 py-3.5 rounded-full font-medium text-xs tracking-widest uppercase transition-all duration-300 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-slate-950 hover:scale-105 active:scale-95 shadow-[0_4px_25px_rgba(213,184,117,0.35)] flex items-center gap-2 group"
          >
            Make a Wish
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
