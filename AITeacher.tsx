import React, { useState } from 'react';
import { useStore } from '../store';
import { 
  CheckCircle2, 
  Circle, 
  Github, 
  ChevronRight, 
  Zap, 
  Activity,
  Award,
  BookOpen,
  MessageSquare,
  Trophy,
  ChevronDown,
  ChevronUp,
  Code,
  Terminal,
  Lightbulb,
  AlertTriangle,
  FileCode,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CodeEditor } from './CodeEditor';
import { ConceptModal } from './ConceptModal';
import { TheoryBlock } from '../types';

export const Dashboard: React.FC = () => {
  const { 
    modules, 
    currentModuleId, 
    currentWeekId, 
    toggleTask, 
    toggleTheory,
    submitProject, 
    updateWeekStatus, 
    language, 
    userStats, 
    addXP 
  } = useStore();
  const [activeExerciseId, setActiveExerciseId] = useState<string | null>(null);
  const [showXPFeedback, setShowXPFeedback] = useState<{ show: boolean; xp: number; id: number }>({ show: false, xp: 0, id: 0 });
  const [selectedTheory, setSelectedTheory] = useState<TheoryBlock | null>(null);

  const currentModule = modules.find(m => m.id === currentModuleId);
  const currentWeek = currentModule?.weeks.find(w => w.id === currentWeekId);
  
  if (!currentModule || !currentWeek) {
    return (
      <div className="space-y-12 animate-pulse">
        <div className="h-48 bg-[#18181B] rounded-[2.5rem] border border-[#27272A]" />
        <div className="grid grid-cols-[1fr_380px] gap-12">
          <div className="space-y-8">
            <div className="h-32 bg-[#18181B] rounded-2xl border border-[#27272A]" />
            <div className="h-32 bg-[#18181B] rounded-2xl border border-[#27272A]" />
            <div className="h-32 bg-[#18181B] rounded-2xl border border-[#27272A]" />
          </div>
          <div className="h-96 bg-[#18181B] rounded-[2.5rem] border border-[#27272A]" />
        </div>
      </div>
    );
  }

  const weekTasks = currentWeek?.exercises ?? [];
  const completedTasks = currentWeek?.completedTasks ?? [];
  const completedTheory = currentWeek?.completedTheory ?? [];
  const isFinished = 
    weekTasks.length > 0 && 
    completedTasks.length === weekTasks.length && 
    completedTheory.length === (currentWeek.theory?.length || 0) &&
    !!currentWeek?.githubLink;

  const t = {
    pt: {
      week: 'Semana',
      objective: 'Objetivo Principal',
      theory: 'Arquitetura e Conceitos',
      exercises: 'Laboratórios de Prática',
      project: 'Projeto da Semana',
      submit: 'Confirmar Link GitHub',
      complete: 'Concluir Semana',
      congrats: 'Parabéns!',
      noTheory: 'Conteúdo teórico em breve...',
      noExercises: 'Nenhum laboratório disponível para esta semana.',
      theoryTypes: {
        concept: 'Conceito',
        analogy: 'Analogia Reais',
        'senior-tip': 'Senior Tech Guide',
        'common-error': 'Erro de Junior',
        'market-case': 'Caso de Mercado'
      },
      difficulty: { easy: 'Fácil', medium: 'Médio', hard: 'Difícil' },
      motivation: [
        `Mandou bem, ${userStats.name || 'Dev'}!`,
        "Um commit por dia, o sucesso viria.",
        "Mantenha a ofensiva acesa! 🔥",
        "Seu ritmo atual é excelente.",
        "O próximo nível está logo ali! ⚡"
      ]
    },
    en: {
      week: 'Week',
      objective: 'Primary Objective',
      theory: 'Architecture & Concepts',
      exercises: 'Practice Labs',
      project: 'Weekly Project',
      submit: 'Confirm GitHub Link',
      complete: 'Complete Week',
      congrats: 'Congratulations!',
      noTheory: 'Theoretical content coming soon...',
      noExercises: 'No labs available for this week.',
      theoryTypes: {
        concept: 'Concept',
        analogy: 'Real Analogy',
        'senior-tip': 'Senior Tech Guide',
        'common-error': 'Junior Mistake',
        'market-case': 'Market Case'
      },
      difficulty: { easy: 'Easy', medium: 'Medium', hard: 'Difficult' },
      motivation: [
        `Looking good, ${userStats.name || 'Dev'}!`,
        "Keep coding, keep growing.",
        "Stay curious, stay hungry! 🔥",
        "Your pace is impressive.",
        "Next level is just around the corner! ⚡"
      ]
    }
  }[language];

  const motivation = t.motivation[new Date().getDate() % t.motivation.length];

  const handleExerciseComplete = (exId: string, xp: number) => {
    if (!completedTasks.includes(exId)) {
      toggleTask(currentModuleId, currentWeekId, exId);
      setShowXPFeedback({ show: true, xp, id: Date.now() });
      setTimeout(() => setShowXPFeedback({ show: false, xp: 0, id: 0 }), 3000);
    }
  };

  const handleTheoryToggle = (e: React.MouseEvent, theoryId: string) => {
    e.stopPropagation();
    const isNowComplete = !completedTheory.includes(theoryId);
    toggleTheory(currentModuleId, currentWeekId, theoryId);
    if (isNowComplete) {
      setShowXPFeedback({ show: true, xp: 10, id: Date.now() });
      setTimeout(() => setShowXPFeedback({ show: false, xp: 0, id: 0 }), 3000);
    }
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Intro Section */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-blue-600/10 border border-blue-500/30 text-blue-400 rounded-full text-[10px] font-bold uppercase tracking-widest">
              {currentModule?.title?.[language] ?? 'Module'}
            </span>
            <ChevronRight className="w-4 h-4 text-[#71717A]" />
            <span className="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest">
              {t.week} {currentWeek?.weekNumber ?? '0'}
            </span>
          </div>
          <h1 className="text-5xl font-black text-white uppercase tracking-tighter leading-none mb-4">
            {currentWeek?.objective?.[language] ?? 'No Objective'}
          </h1>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[#71717A]">
               <MessageSquare className="w-4 h-4" />
               <p className="text-sm italic font-medium">"{motivation}"</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-6 bg-[#18181B] border border-[#27272A] rounded-2xl flex items-center gap-6">
            <div className="flex flex-col items-center">
               <span className="text-[10px] font-bold text-[#71717A] uppercase mb-1">Status</span>
               <div className={`w-3 h-3 rounded-full ${currentWeek?.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-blue-500 animate-pulse'}`} />
            </div>
            <div className="w-px h-10 bg-[#27272A]" />
            <div>
               <span className="text-[10px] font-bold text-[#71717A] uppercase block mb-1">Week XP</span>
               <span className="text-2xl font-mono font-bold text-white">+{(completedTasks.length * 25) + (completedTheory.length * 10)}</span>
            </div>
        </div>
      </div>

      {/* XP Floating Feedback */}
      <AnimatePresence mode="wait">
        {showXPFeedback.show && (
          <motion.div
            key={showXPFeedback.id}
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: -100, scale: 1.2 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
          >
            <div className="bg-blue-600 px-6 py-3 rounded-full shadow-[0_0_40px_rgba(37,99,235,0.4)] border border-blue-400/50 flex items-center gap-3">
              <Trophy className="w-6 h-6 text-yellow-300" />
              <span className="text-2xl font-black text-white italic">+{showXPFeedback.xp} XP</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-[1fr_380px] gap-12">
        <div className="space-y-12">
          {/* Syllabus Section (Theories) */}
          <section>
            <h2 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <BookOpen className="w-3 h-3" /> {t.theory}
            </h2>
            <div className="space-y-4">
              {(currentWeek?.theory ?? []).length === 0 && (
                <div className="p-8 border-2 border-dashed border-[#27272A] rounded-3xl text-center text-[#71717A] text-sm">
                  {t.noTheory}
                </div>
              )}
              {(currentWeek?.theory ?? []).map((theory) => {
                const isTheoryDone = completedTheory.includes(theory.id);
                return (
                  <div 
                    key={theory?.id ?? Math.random()} 
                    onClick={() => theory && setSelectedTheory(theory)}
                    className={`p-6 bg-[#18181B] border transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between ${
                      isTheoryDone 
                        ? 'border-emerald-500/30 bg-emerald-500/[0.02]' 
                        : 'border-[#27272A] hover:border-blue-500/50 hover:bg-[#1C1C21]'
                    } rounded-2xl`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          isTheoryDone ? 'bg-emerald-500/10 text-emerald-500' :
                          theory?.type === 'concept' ? 'bg-blue-500/10 text-blue-500' :
                          theory?.type === 'analogy' ? 'bg-emerald-500/10 text-emerald-500' :
                          theory?.type === 'senior-tip' ? 'bg-purple-500/10 text-purple-500' :
                          theory?.type === 'common-error' ? 'bg-red-500/10 text-red-500' :
                          'bg-yellow-500/10 text-yellow-500'
                        }`}>
                          {isTheoryDone ? <CheckCircle2 className="w-4 h-4" /> :
                           theory?.type === 'concept' ? <Terminal className="w-4 h-4" /> :
                           theory?.type === 'analogy' ? <Lightbulb className="w-4 h-4" /> :
                           theory?.type === 'senior-tip' ? <Award className="w-4 h-4" /> :
                           theory?.type === 'common-error' ? <AlertTriangle className="w-4 h-4" /> :
                           <Activity className="w-4 h-4" />}
                        </div>
                        <div>
                          <span className="text-[9px] font-black uppercase tracking-widest text-[#71717A]">
                            {t.theoryTypes?.[theory?.type ?? 'concept'] ?? 'Concept'}
                          </span>
                          <h3 className={`text-sm font-bold transition-colors ${isTheoryDone ? 'text-emerald-400' : 'text-white'}`}>
                            {theory?.title?.[language] ?? 'Untitled'}
                          </h3>
                        </div>
                      </div>

                      <button 
                        onClick={(e) => handleTheoryToggle(e, theory.id)}
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          isTheoryDone ? 'bg-emerald-500 text-white' : 'bg-[#0D0D0F] border border-[#27272A] text-[#3F3F46] hover:border-blue-500/50'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <p className={`text-sm leading-relaxed transition-colors ${isTheoryDone ? 'text-emerald-100/50' : 'text-[#A1A1AA]'}`}>
                      {theory?.content?.[language] ?? ''}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Exercises Section */}
          <section>
            <h2 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Activity className="w-3 h-3" /> {t.exercises}
            </h2>
            <div className="space-y-4">
              {weekTasks.length === 0 && (
                <div className="p-8 border-2 border-dashed border-[#27272A] rounded-3xl text-center text-[#71717A] text-sm">
                  {t.noExercises}
                </div>
              )}
              {weekTasks.map((ex) => {
                const isDone = completedTasks.includes(ex?.id ?? '');
                const isActive = activeExerciseId === ex?.id;
                
                return (
                  <div key={ex?.id ?? Math.random()} className="space-y-2">
                    <button
                      onClick={() => setActiveExerciseId(isActive ? null : ex.id)}
                      className={`w-full p-5 rounded-2xl border flex items-center justify-between transition-all group ${
                        isActive 
                          ? 'bg-[#18181B] border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                          : isDone 
                            ? 'bg-emerald-500/5 border-emerald-500/30 opacity-80' 
                            : 'bg-[#18181B] border-[#27272A] hover:border-[#3F3F46]'
                      }`}
                    >
                      <div className="flex items-center gap-5">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                          isDone ? 'bg-emerald-500 text-white' : 'bg-[#0D0D0F] text-[#3F3F46] group-hover:text-blue-500'
                        }`}>
                          {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Code className="w-6 h-6" />}
                        </div>
                        <div className="text-left">
                          <h4 className={`text-sm font-bold transition-colors ${isDone ? 'text-emerald-400' : 'text-white'}`}>{ex?.title?.[language] ?? 'Task'}</h4>
                          <div className="flex items-center gap-3 mt-1">
                             <span className={`text-[10px] font-bold uppercase ${
                                ex?.difficulty === 'easy' ? 'text-emerald-500' : ex?.difficulty === 'medium' ? 'text-yellow-500' : 'text-red-500'
                             }`}>
                                {t.difficulty[ex?.difficulty ?? 'easy']}
                             </span>
                             <span className="text-[10px] text-blue-500 font-bold">+{ex?.xp ?? 0} XP</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-[#71717A]">
                        {isActive ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </button>

                    <AnimatePresence mode="wait">
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-[#0D0D0F] border border-[#27272A] rounded-2xl p-6 space-y-6">
                            <div className="prose prose-invert max-w-none">
                              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                                {ex?.description?.[language] ?? ''}
                              </p>
                            </div>
                            
                            {ex?.initialCode && (
                              <CodeEditor 
                                exerciseId={ex.id}
                                initialCode={ex.initialCode}
                                solution={ex.solution || ''}
                                language={ex.language || 'html'}
                                hint={ex.hint}
                                isCompleted={isDone}
                                onComplete={() => handleExerciseComplete(ex.id, ex.xp)}
                              />
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          {/* Project Box */}
          <div className="p-10 bg-blue-600 rounded-[2.5rem] shadow-2xl shadow-blue-500/10 relative overflow-hidden group border-2 border-blue-400">
            <Zap className="absolute -right-12 -top-12 w-48 h-48 text-blue-400/20 rotate-12 group-hover:scale-110 transition-transform duration-700" />
            
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-blue-500/30 rounded-full text-[10px] font-black text-blue-100 uppercase tracking-widest mb-4">
                {t.project}
              </span>
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                {currentWeek?.project?.title?.[language] ?? 'New Project'}
              </h2>
              <p className="text-xs text-blue-100/80 mb-6 leading-relaxed">
                {currentWeek?.project?.description?.[language] ?? ''}
              </p>

              <div className="space-y-2 mb-8">
                {(currentWeek?.project?.requirements ?? []).map((req, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px] text-blue-100 font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{req?.[language] ?? ''}</span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4">
                <div className="relative">
                  <Github className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-blue-300" />
                  <input 
                    type="text"
                    placeholder="repository url..."
                    defaultValue={currentWeek?.githubLink || ''}
                    onBlur={(e) => currentModule && currentWeek && submitProject(currentModule.id, currentWeek.id, e.target.value)}
                    className="w-full bg-blue-700/50 border-2 border-blue-400/30 rounded-2xl py-4 pl-12 pr-4 text-sm text-white placeholder:text-blue-300 focus:outline-none focus:border-white transition-all font-mono"
                  />
                </div>
                <button 
                  disabled={!currentWeek?.githubLink}
                  className={`w-full py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] transition-all shadow-xl ${
                    currentWeek?.githubLink 
                      ? 'bg-white text-blue-600 hover:bg-blue-50 hover:scale-[1.02]' 
                      : 'bg-blue-400 text-blue-900 opacity-50 cursor-not-allowed'
                  }`}
                >
                  {t.submit}
                </button>
              </div>
            </div>
          </div>

          {/* Completion Status */}
          <div className="p-10 bg-[#18181B] border-2 border-[#27272A] rounded-[2.5rem]">
            <h3 className="text-[10px] font-bold text-[#71717A] uppercase tracking-widest mb-8 flex items-center gap-2">
               <Trophy className="w-3.5 h-3.5 text-yellow-500" /> Goal Progress
            </h3>
            <div className="space-y-8">
              <div className="flex justify-between items-end">
                <span className="text-5xl font-black text-white tracking-tighter">
                  {weekTasks.length > 0 ? Math.round((completedTasks.length / weekTasks.length) * 100) : 0}%
                </span>
                <span className="text-[11px] font-bold text-[#71717A] uppercase tracking-wider">
                   {completedTasks.length}/{weekTasks.length} Labs
                </span>
              </div>
              <div className="h-2.5 bg-[#0D0D0F] rounded-full overflow-hidden border border-[#27272A]">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${weekTasks.length > 0 ? (completedTasks.length / weekTasks.length) * 100 : 0}%` }}
                  className="h-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                />
              </div>

              <button 
                onClick={() => currentModule && currentWeek && updateWeekStatus(currentModule.id, currentWeek.id, 'completed')}
                disabled={!isFinished || currentWeek?.status === 'completed'}
                className={`w-full py-6 rounded-[1.5rem] font-black uppercase text-[11px] tracking-[0.25em] transition-all flex items-center justify-center gap-3 ${
                  currentWeek?.status === 'completed'
                    ? 'bg-emerald-500 border-2 border-emerald-400 text-white cursor-default'
                    : isFinished 
                      ? 'bg-white text-black hover:scale-[1.02] shadow-[0_0_30px_rgba(255,255,255,0.1)]' 
                      : 'bg-[#27272A] text-[#71717A] cursor-not-allowed'
                }`}
              >
                {currentWeek?.status === 'completed' ? (
                  <>
                    <Award className="w-5 h-5" /> COMPLETO
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" /> {t.complete}
                  </>
                )}
              </button>
            </div>
          </div>
        </aside>
      </div>
      {/* Achievement Popups could go here in the future */}

      <ConceptModal 
        isOpen={!!selectedTheory} 
        onClose={() => setSelectedTheory(null)} 
        theory={selectedTheory}
        language={language}
      />
    </div>
  );
};
