import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info, Terminal, Lightbulb, AlertTriangle, Award, Activity } from 'lucide-react';
import { TheoryBlock, Language } from '../types';

interface ConceptModalProps {
  isOpen: boolean;
  onClose: () => void;
  theory: TheoryBlock | null;
  language: Language;
}

export const ConceptModal: React.FC<ConceptModalProps> = ({ isOpen, onClose, theory, language }) => {
  if (!theory) return null;

  const t = {
    pt: { close: 'Fechar', seniorInsight: 'Insight de Engenharia Sênior' },
    en: { close: 'Close', seniorInsight: 'Senior Engineering Insight' }
  }[language];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0D0D0F] border border-[#27272A] rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(37,99,235,0.15)]"
          >
            <div className="bg-[#18181B] p-6 border-b border-[#27272A] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  theory.type === 'concept' ? 'bg-blue-500/10 text-blue-500' :
                  theory.type === 'analogy' ? 'bg-emerald-500/10 text-emerald-500' :
                  theory.type === 'senior-tip' ? 'bg-purple-500/10 text-purple-500' :
                  theory.type === 'common-error' ? 'bg-red-500/10 text-red-500' :
                  'bg-yellow-500/10 text-yellow-500'
                }`}>
                  {theory.type === 'concept' ? <Terminal className="w-5 h-5" /> :
                   theory.type === 'analogy' ? <Lightbulb className="w-5 h-5" /> :
                   theory.type === 'senior-tip' ? <Award className="w-5 h-5" /> :
                   theory.type === 'common-error' ? <AlertTriangle className="w-5 h-5" /> :
                   <Activity className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">
                    {theory.title[language]}
                  </h3>
                  <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-widest">
                    {t.seniorInsight}
                  </span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-[#27272A] rounded-xl transition-colors text-[#71717A] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8">
              <div className="prose prose-invert max-w-none">
                <p className="text-[#A1A1AA] text-lg leading-relaxed mb-6 font-medium">
                  {theory.content[language]}
                </p>
                
                {/* Visual Accent */}
                <div className="mt-8 p-6 bg-blue-500/5 rounded-2xl border border-blue-500/10 flex gap-4">
                  <Info className="w-6 h-6 text-blue-500 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-wide">Pro Tip</h4>
                    <p className="text-sm text-[#71717A] leading-relaxed">
                      Lembre-se que em engenharia de software "it depends" é a resposta para quase tudo. Analise o trade-off de cada decisão técnica baseada no seu contexto atual de projeto.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-[#18181B] p-6 border-t border-[#27272A] flex justify-end">
              <button 
                onClick={onClose}
                className="px-6 py-2 bg-white text-black font-bold uppercase text-xs rounded-xl hover:bg-gray-200 transition-colors"
              >
                {t.close}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
