import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Coffee, Play, Pause, RotateCcw, X, Zap } from 'lucide-react';
import { useStore } from '../store';

export const PomodoroTimer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [focusTime, setFocusTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const { logStudySession, addXP, language } = useStore();

  const t = {
    pt: { focus: 'Foco', break: 'Pausa', start: 'Iniciar', pause: 'Pausar', reset: 'Resetar' },
    en: { focus: 'Focus', break: 'Break', start: 'Start', pause: 'Pause', reset: 'Reset' }
  }[language];

  const switchMode = useCallback((newMode: 'focus' | 'break') => {
    setMode(newMode);
    setTimeLeft((newMode === 'focus' ? focusTime : breakTime) * 60);
    setIsActive(false);
  }, [focusTime, breakTime]);

  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (mode === 'focus') {
        logStudySession(25);
        addXP(5);
        new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3').play().catch(() => {});
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, logStudySession, addXP]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-12 right-12 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-[#0D0D0F] border border-[#27272A] rounded-xl p-4 w-64 shadow-2xl mb-4"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#71717A]">Pomodoro Studio</h3>
              <button onClick={() => setIsOpen(false)} className="text-[#3F3F46] hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2 mb-6">
              <button 
                onClick={() => switchMode('focus')}
                className={`flex-1 py-1 rounded text-[10px] font-bold uppercase transition-all ${mode === 'focus' ? 'bg-blue-500 text-white' : 'bg-[#18181B] text-[#71717A]'}`}
              >
                {t.focus}
              </button>
              <button 
                onClick={() => switchMode('break')}
                className={`flex-1 py-1 rounded text-[10px] font-bold uppercase transition-all ${mode === 'break' ? 'bg-green-500 text-white' : 'bg-[#18181B] text-[#71717A]'}`}
              >
                {t.break}
              </button>
            </div>

            <div className="text-center mb-6 relative group">
              {isActive ? (
                <span className="text-4xl font-mono font-bold tracking-tighter text-white">
                  {formatTime(timeLeft)}
                </span>
              ) : (
                <div className="flex flex-col items-center">
                  <input 
                    type="number"
                    value={mode === 'focus' ? focusTime : breakTime}
                    onChange={(e) => {
                      const val = Math.max(1, Math.min(120, Number(e.target.value)));
                      if (mode === 'focus') {
                        setFocusTime(val);
                        setTimeLeft(val * 60);
                      } else {
                        setBreakTime(val);
                        setTimeLeft(val * 60);
                      }
                    }}
                    className="w-full bg-transparent text-4xl font-mono font-bold tracking-tighter text-white text-center outline-none focus:text-blue-500 transition-colors"
                  />
                  <span className="text-[8px] text-[#3F3F46] uppercase font-black tracking-widest -mt-1">Minutes</span>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setIsActive(!isActive)}
                className="flex-1 bg-white text-black py-2 rounded flex items-center justify-center gap-2 font-bold text-xs uppercase hover:bg-zinc-200 transition-colors"
              >
                {isActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isActive ? t.pause : t.start}
              </button>
              <button 
                onClick={() => setTimeLeft((mode === 'focus' ? focusTime : breakTime) * 60)}
                className="p-2 bg-[#18181B] border border-[#27272A] rounded text-[#71717A] hover:text-white transition-colors"
                title={t.reset}
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
            
            {mode === 'focus' && (
              <p className="mt-3 text-[9px] text-[#71717A] flex items-center gap-1 justify-center">
                <Zap className="w-2 h-2 text-blue-500" /> +5 XP per cycle
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/20 relative"
      >
        <Timer className="w-6 h-6" />
        {isActive && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-[#09090B] rounded-full animate-pulse" />
        )}
      </motion.button>
    </div>
  );
};
