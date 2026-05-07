import React, { useState } from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';

export const Flashcards: React.FC = () => {
  const { flashcards, language, addXP } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedTech, setSelectedTech] = useState('HTML');

  const filteredCards = (flashcards || []).filter(c => c.tech === selectedTech);
  const card = filteredCards[currentIndex];

  const handleNext = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handleAssessment = (difficulty: string) => {
    const xpMap: Record<string, number> = { easy: 10, hard: 5, forgot: 2 };
    addXP(xpMap[difficulty] || 0);
    handleNext();
  };

  const t = {
    pt: {
      title: 'Flashcards de Estudo',
      easy: 'Fácil',
      hard: 'Difícil',
      forgot: 'Não sabia',
      stats: 'Cards vistos'
    },
    en: {
      title: 'Study Flashcards',
      easy: 'Easy',
      hard: 'Hard',
      forgot: "Didn't know",
      stats: 'Cards viewed'
    }
  }[language];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
        <h2 className="text-xl font-bold uppercase tracking-tighter flex items-center gap-3">
          <Layers className="w-6 h-6 text-blue-500" /> {t.title}
        </h2>
        <div className="flex gap-2">
          {['HTML', 'CSS', 'JS'].map(tech => (
            <button
              key={tech}
              onClick={() => { setSelectedTech(tech); setCurrentIndex(0); setIsFlipped(false); }}
              className={`px-4 py-1.5 rounded-full text-[10px] font-bold transition-all border ${
                selectedTech === tech ? 'bg-blue-500 border-blue-400 text-white' : 'bg-[#18181B] border-[#27272A] text-[#71717A]'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-10">
        <div className="w-full max-w-lg aspect-[3/2] card-3d">
          <div className={`card-3d-inner w-full h-full relative cursor-pointer ${isFlipped ? 'card-3d-flipped' : ''}`} onClick={() => setIsFlipped(!isFlipped)}>
            {/* Front */}
            <div className="card-3d-front bg-[#18181B] border-2 border-[#27272A] rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-2xl">
              <span className="text-[10px] font-mono text-blue-500 absolute top-6 uppercase tracking-widest">{selectedTech} // Question</span>
              {card ? (
                <p className="text-2xl font-bold font-outfit">{card.front[language]}</p>
              ) : (
                <p className="text-xl text-[#71717A] italic">Nenhum card encontrado para esta categoria.</p>
              )}
              <div className="absolute bottom-6 flex items-center gap-2 text-[10px] text-[#A1A1AA] uppercase font-bold">
                <RotateCcw className="w-3 h-3" /> Click to flip
              </div>
            </div>

            {/* Back */}
            <div className="card-3d-back bg-blue-600 border-2 border-blue-400 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-2xl">
              <span className="text-[10px] font-mono text-blue-100 absolute top-6 uppercase tracking-widest">{selectedTech} // Answer</span>
              {card && <p className="text-xl font-bold text-white leading-relaxed">{card.back[language]}</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 pb-10">
        <button onClick={() => handleAssessment('forgot')} className="px-6 py-3 bg-[#18181B] border border-red-500/30 text-red-400 font-bold uppercase text-[10px] rounded-lg hover:bg-red-500/10 transition-colors">
          {t.forgot} (+2XP)
        </button>
        <button onClick={() => handleAssessment('hard')} className="px-6 py-3 bg-[#18181B] border border-orange-500/30 text-orange-400 font-bold uppercase text-[10px] rounded-lg hover:bg-orange-500/10 transition-colors">
          {t.hard} (+5XP)
        </button>
        <button onClick={() => handleAssessment('easy')} className="px-6 py-3 bg-[#18181B] border border-emerald-500/30 text-emerald-400 font-bold uppercase text-[10px] rounded-lg hover:bg-emerald-500/10 transition-colors">
          {t.easy} (+10XP)
        </button>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-[#71717A] uppercase tracking-widest">
        <span>{t.stats}: {currentIndex + 1} / {filteredCards.length}</span>
        <div className="flex gap-4">
          <button onClick={handleNext} className="hover:text-white transition-colors">NEXT →</button>
        </div>
      </div>
    </div>
  );
};
