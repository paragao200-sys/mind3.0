import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Target, 
  CheckCircle2, 
  Circle, 
  Github, 
  ExternalLink, 
  BookOpen,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../store';
import { Week } from '../types';

interface WeekModalProps {
  isOpen: boolean;
  onClose: () => void;
  week: Week;
  moduleId: string;
}

export const WeekModal: React.FC<WeekModalProps> = ({ isOpen, onClose, week, moduleId }) => {
  const { language, toggleTask, toggleTheory, toggleDailyTask, submitProject, updateWeekStatus } = useStore();
  const [gitInput, setGitInput] = useState(week.githubLink || '');

  const t = {
    pt: {
      objective: 'Objetivo da Semana',
      syllabus: 'Conteúdo Detalhado',
      exercises: 'Exercícios Práticos',
      daily: 'Checklist Diário',
      project: 'Projeto da Semana',
      submit: 'Entregar Projeto',
      finish: 'Concluir Semana',
      resources: 'Recursos Extra'
    },
    en: {
      objective: 'Weekly Objective',
      syllabus: 'Detailed Syllabus',
      exercises: 'Practical Exercises',
      daily: 'Daily Checklist',
      project: 'Weekly Project',
      submit: 'Submit Project',
      finish: 'Complete Week',
      resources: 'Extra Resources'
    }
  }[language];

  if (!isOpen || !week) return null;

  const safeTheory = week.theory || [];
  const safeExercises = week.exercises || [];
  const safeCompletedTasks = week.completedTasks || [];
  const safeCompletedTheory = week.completedTheory || [];
  const safeDailyTasks = week.dailyTasks || [];

  const isWeekReady = safeCompletedTasks.length === safeExercises.length && 
                      safeCompletedTheory.length === safeTheory.length &&
                      !!week.githubLink && 
                      safeDailyTasks.every(t => t?.completed);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative bg-[#0D0D0F] border border-[#27272A] rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#27272A] bg-[#18181B] flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-blue-500 font-mono text-[10px] uppercase tracking-widest">Week {week.weekNumber ?? '0'}</span>
              <ChevronRight className="w-3 h-3 text-[#3F3F46]" />
              <span className="text-[#71717A] text-[10px] uppercase font-bold tracking-tight">Technical Module</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">{week?.objective?.[language] ?? 'Objective'}</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#27272A] rounded-lg transition-colors text-[#71717A] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 grid grid-cols-12 gap-8">
          {/* Left Column: Content & Exercises */}
          <div className="col-span-12 lg:col-span-12 space-y-8">
            <section>
              <h3 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <BookOpen className="w-3 h-3" /> {t.syllabus}
              </h3>
              <div className="space-y-4">
                {safeTheory.length === 0 && <p className="text-xs text-[#71717A] italic">No theory available.</p>}
                {safeTheory.map((theory) => {
                  const isTheoryDone = safeCompletedTheory.includes(theory?.id ?? '');
                  return (
                    <div 
                      key={theory?.id ?? Math.random()} 
                      onClick={() => theory?.id && toggleTheory(moduleId, week.id, theory.id)}
                      className={`p-4 border rounded-xl cursor-pointer transition-all ${isTheoryDone ? 'bg-blue-500/5 border-blue-500/20' : 'bg-[#18181B] border-[#27272A] hover:border-[#3F3F46]'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-black uppercase text-blue-500 tracking-widest">{theory?.type ?? 'concept'}</span>
                          <h4 className={`text-xs font-bold transition-colors ${isTheoryDone ? 'text-blue-100/50 line-through' : 'text-white'}`}>{theory?.title?.[language] ?? 'Untitled'}</h4>
                        </div>
                        {isTheoryDone ? <CheckCircle2 className="w-4 h-4 text-blue-500" /> : <Circle className="w-4 h-4 text-[#3F3F46]" />}
                      </div>
                      <p className={`text-[11px] leading-relaxed transition-colors ${isTheoryDone ? 'text-[#3F3F46]' : 'text-[#A1A1AA]'}`}>
                        {theory?.content?.[language] ?? ''}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <h3 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <Target className="w-3 h-3" /> {t.exercises}
              </h3>
              <div className="space-y-3">
                {safeExercises.length === 0 && <p className="text-xs text-[#71717A] italic">No exercises available.</p>}
                {safeExercises.map((ex) => {
                  const isDone = safeCompletedTasks.includes(ex?.id ?? '');
                  return (
                    <div 
                      key={ex?.id ?? Math.random()}
                      onClick={() => ex?.id && toggleTask(moduleId, week.id, ex.id)}
                      className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-all ${isDone ? 'bg-green-500/5 border-green-500/20 shadow-[inset_0_0_10px_rgba(34,197,94,0.05)]' : 'bg-[#18181B] border-[#27272A] hover:border-[#3F3F46]'}`}
                    >
                      {isDone ? <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> : <Circle className="w-5 h-5 text-[#3F3F46] shrink-0" />}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <p className={`text-sm font-bold ${isDone ? 'text-green-100/70 line-through' : 'text-white'}`}>{ex?.title?.[language] ?? 'Task'}</p>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter ${ex?.difficulty === 'easy' ? 'bg-green-500/10 text-green-500' : ex?.difficulty === 'medium' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'}`}>
                            {ex?.difficulty ?? 'easy'} • {ex?.xp ?? 0}XP
                          </span>
                        </div>
                        <p className="text-xs text-[#71717A] leading-relaxed">{ex?.description?.[language] ?? ''}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section>
                <h3 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3" /> {t.daily}
                </h3>
                <div className="space-y-2">
                  {safeDailyTasks.length === 0 && <p className="text-xs text-[#71717A] italic">No daily tasks.</p>}
                  {safeDailyTasks.map((task) => (
                    <div 
                      key={task?.id ?? Math.random()}
                      onClick={() => task?.id && toggleDailyTask(moduleId, week.id, task.id)}
                      className="flex items-center gap-3 p-3 bg-[#18181B] border border-[#27272A] rounded-lg cursor-pointer hover:bg-[#1D1D20] transition-colors"
                    >
                      {task?.completed ? <CheckCircle2 className="w-4 h-4 text-blue-500" /> : <Circle className="w-4 h-4 text-[#3F3F46]" />}
                      <span className={`text-xs ${task?.completed ? 'text-[#71717A] line-through' : 'text-[#E4E4E7]'}`}>{task?.label?.[language] ?? 'Task'}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <Github className="w-3 h-3" /> {t.project}
                </h3>
                <div className="p-4 bg-[#18181B] border border-[#27272A] rounded-lg">
                  <h4 className="text-xs text-white font-bold mb-1 uppercase tracking-tight">{week?.project?.title?.[language] ?? 'Project'}</h4>
                  <p className="text-[10px] text-[#71717A] mb-4 leading-tight">{week?.project?.description?.[language] ?? ''}</p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Repo Link"
                      className="flex-1 bg-[#09090B] border border-[#27272A] rounded px-3 py-2 text-xs text-[#E4E4E7] focus:border-blue-500/50 outline-none"
                      value={gitInput}
                      onChange={(e) => setGitInput(e.target.value)}
                    />
                    <button 
                      onClick={() => submitProject(moduleId, week.id, gitInput)}
                      className="px-3 py-2 bg-blue-600 text-white text-[10px] font-bold uppercase rounded hover:bg-blue-500 transition-colors shrink-0"
                    >
                      {t.submit}
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-[#27272A] bg-[#0D0D0F] flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="flex flex-col">
               <span className="text-[10px] text-[#71717A] uppercase font-bold tracking-widest">{week.githubLink ? 'Project Status' : 'Syllabus Progress'}</span>
               <span className={`text-xs font-mono font-bold ${isWeekReady ? 'text-green-500' : 'text-blue-400'}`}>
                 {isWeekReady ? 'READY FOR COMPLETION' : 'TASKS_REMAINING'}
               </span>
             </div>
          </div>
          <button 
            onClick={() => {
              updateWeekStatus(moduleId, week.id, 'completed');
              onClose();
            }}
            disabled={!isWeekReady || week.status === 'completed'}
            className="px-8 py-3 bg-white text-black font-bold text-xs uppercase rounded-lg hover:bg-zinc-200 disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-all shadow-xl shadow-white/5 flex items-center gap-2"
          >
            <ArrowRight className="w-4 h-4" /> {t.finish}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
