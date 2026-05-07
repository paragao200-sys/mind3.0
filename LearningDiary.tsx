import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Zap, Share2, Download } from 'lucide-react';
import { useStore } from '../store';

export const LevelCelebration: React.FC = () => {
  const [level, setLevel] = useState<string | null>(null);
  const { userStats, language } = useStore();

  useEffect(() => {
    const handleLevelUp = (e: any) => {
      setLevel(e.detail.level);
    };
    window.addEventListener('level-up', handleLevelUp);
    return () => window.removeEventListener('level-up', handleLevelUp);
  }, []);

  if (!level) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[500] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={() => setLevel(null)}
        />
        
        <motion.div 
          initial={{ scale: 0.5, opacity: 0, y: 100 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.5, opacity: 0, y: 100 }}
          className="relative bg-[#09090B] border-2 border-blue-500 rounded-[2.5rem] p-12 max-w-lg w-full text-center shadow-[0_0_100px_rgba(59,130,246,0.3)] overflow-hidden"
        >
          {/* Confetti simulation with particles can be too complex, let's use CSS and motion */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, x: Math.random() * 400 - 200, opacity: 1 }}
                animate={{ y: 500, rotate: 360, opacity: 0 }}
                transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                className="absolute w-2 h-2 bg-blue-500 rounded-sm"
              />
            ))}
          </div>

          <div className="relative z-10">
            <motion.div 
              animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-32 h-32 bg-blue-500 rounded-full mx-auto mb-8 flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.6)]"
            >
              <Trophy className="w-16 h-16 text-white" />
            </motion.div>

            <h2 className="text-5xl font-black text-white uppercase tracking-tighter mb-2 leading-none">LEVEL UP!</h2>
            <p className="text-blue-400 font-mono font-bold uppercase tracking-[0.3em] mb-8">{level}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-4">
                <span className="text-[10px] text-[#71717A] uppercase font-bold block mb-1">Current XP</span>
                <span className="text-2xl font-mono font-bold text-white tracking-widest">{userStats.xp}</span>
              </div>
              <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-4">
                <span className="text-[10px] text-[#71717A] uppercase font-bold block mb-1">Rank</span>
                <span className="text-2xl font-mono font-bold text-emerald-400 tracking-widest">#{userStats.streak}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={() => setLevel(null)}
                className="w-full bg-blue-600 py-4 rounded-2xl font-black text-white uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg active:scale-95"
              >
                Continuar Jornada
              </button>
              <div className="flex gap-2">
                <button className="flex-1 bg-[#18181B] border border-[#27272A] py-3 rounded-xl flex items-center justify-center gap-2 text-[11px] font-bold uppercase hover:bg-white hover:text-black transition-all">
                  <Share2 className="w-4 h-4" /> Share
                </button>
                <button className="flex-1 bg-[#18181B] border border-[#27272A] py-3 rounded-xl flex items-center justify-center gap-2 text-[11px] font-bold uppercase hover:bg-white hover:text-black transition-all">
                  <Download className="w-4 h-4" /> Download Card
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
