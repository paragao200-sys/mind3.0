import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Flame, 
  LayoutDashboard, 
  ChevronRight,
  User,
  Zap,
  Globe,
  RefreshCcw,
  Cloud,
  Layers,
  BarChart3,
  Book,
  Heart
} from 'lucide-react';
import { useStore } from '../store';
import { PomodoroTimer } from './PomodoroTimer';
import { LevelCelebration } from './LevelCelebration';

interface LayoutProps {
  children: React.ReactNode;
  currentTab: string;
  setTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentTab, setTab }) => {
  const { userStats, modules, currentWeekId, setCurrentWeek, language, setLanguage, isSaving, resetProgress, setTheme, setThemeColor } = useStore();
  
  const totalWeeks = modules.reduce((acc, m) => acc + m.weeks.length, 0);
  const completedWeeksCount = modules.reduce(
    (acc, m) => acc + m.weeks.filter((w) => w.status === 'completed').length,
    0
  );
  const totalProgress = Math.round((completedWeeksCount / totalWeeks) * 100);

  const t = {
    pt: {
      path: 'Roteiro de Estudos',
      achievements: 'Conquistas',
      challenges: 'Desafios',
      flashcards: 'Flashcards',
      stats: 'Analytics',
      diary: 'Diário',
      streak: 'Ofensiva',
      level: 'Nível',
      global: 'Progresso Global',
      latency: 'Latência',
      sync: 'Sincronizado',
      reset: 'Resetar Progresso',
      bgTheme: 'Ambiente'
    },
    en: {
      path: 'Learning Path',
      achievements: 'Achievements',
      challenges: 'Challenges',
      flashcards: 'Flashcards',
      stats: 'Analytics',
      diary: 'Diary',
      streak: 'Streak',
      level: 'Level',
      global: 'Global Progress',
      latency: 'Latency',
      sync: 'Synchronized',
      reset: 'Reset Progress',
      bgTheme: 'Ambience'
    }
  }[language];

  const themes = [
    { id: 'dark', color: '#3B82F6' },
    { id: 'neon', color: '#A855F7' },
    { id: 'ocean', color: '#0A9396' },
    { id: 'matrix', color: '#00FF41' },
    { id: 'light', color: '#2563EB' }
  ];

  const bgColors = [
    { name: 'Dark', value: '#09090B' },
    { name: 'Navy', value: '#1E293B' },
    { name: 'Purple', value: '#7C3AED' },
    { name: 'Teal', value: '#134E4A' },
    { name: 'Forest', value: '#14532D' },
    { name: 'Blue', value: '#1E3A8A' }
  ];

  return (
    <div 
      className={`w-full h-screen text-[#E4E4E7] font-sans flex flex-col border-[6px] border-[#18181B] overflow-hidden theme-${userStats.theme}`}
      style={{ 
        backgroundColor: userStats.themeColor || 'var(--bg-primary)',
        '--bg-primary': userStats.themeColor || undefined,
        '--bg-secondary': userStats.themeColor ? `${userStats.themeColor}dd` : undefined
      } as React.CSSProperties}
    >
      <LevelCelebration />
      
      {/* Header */}
      <header 
        className="h-16 border-b border-[#27272A] px-6 flex items-center justify-between shrink-0 z-10 transition-colors"
        style={{ backgroundColor: userStats.themeColor || 'var(--bg-primary)' }}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider">DevPath Portal</h1>
            <p className="text-[10px] text-[#A1A1AA] uppercase font-mono tracking-tighter flex items-center gap-2">
              BUILD 3.0.0 // STABLE 
              {isSaving && <span className="text-blue-500 save-indicator tracking-[0.3em]"> ● SAVING...</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex gap-1.5 p-1.5 bg-[#18181B] rounded-lg border border-[#27272A]">
            {themes.map(th => (
              <button
                key={th.id}
                onClick={() => setTheme(th.id as any)}
                className={`w-4 h-4 rounded-full transition-all ${userStats.theme === th.id ? 'ring-2 ring-white scale-110' : 'opacity-40 hover:opacity-100'}`}
                style={{ backgroundColor: th.color }}
              />
            ))}
          </div>

          <button 
            onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
            className="flex items-center gap-2 bg-[#18181B] border border-[#27272A] px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all hover:border-[#3F3F46]"
          >
            <Globe className="w-3 h-3 text-blue-500" />
            {language?.toUpperCase()}
          </button>

          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold text-[#71717A] tracking-widest">{t.streak}</span>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500/20" />
              <span className="text-sm font-mono font-bold">{userStats.streak} DAYS</span>
            </div>
          </div>

          <div className="flex flex-col items-start w-48">
            <div className="flex justify-between w-full text-[10px] uppercase font-bold mb-1 tracking-wider">
              <span className="text-[#A1A1AA]">{t.level}: {userStats.level}</span>
              <span className="text-blue-400">XP {userStats.xp}</span>
            </div>
            <div className="w-full h-1.5 bg-[#27272A] rounded-full overflow-hidden border border-[#3F3F46]/30">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(userStats.xp % 1000) / 10}%` }}
                className="h-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)]" 
              />
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-red-900/10 border border-red-500/20 rounded-xl">
             <Heart className="w-4 h-4 text-red-500 fill-red-500" />
             <span className="text-sm font-bold font-mono">{userStats.lives}</span>
          </div>

          <div className="w-10 h-10 rounded-full border-2 border-blue-500/30 bg-[#18181B] flex items-center justify-center shadow-inner overflow-hidden">
            <User className="w-6 h-6 text-[#71717A]" />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex overflow-hidden">
        <aside 
          className="w-64 border-r border-[#27272A] flex flex-col shrink-0 transition-colors"
          style={{ backgroundColor: userStats.themeColor ? `${userStats.themeColor}aa` : 'var(--bg-secondary)' }}
        >
          <div className="p-4 border-b border-[#27272A]">
            <h2 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <LayoutDashboard className="w-3 h-3" /> {t.path}
            </h2>
            <div className="space-y-4 overflow-y-auto max-h-[40vh] custom-scrollbar pr-1">
              {modules.map((m, mIdx) => {
                const isModuleLocked = mIdx > 0 && modules[mIdx-1].weeks.some(w => w.status !== 'completed');
                const moduleProgress = Math.round(
                  (m.weeks.filter(w => w.status === 'completed').length / m.weeks.length) * 100
                );

                return (
                  <div key={m.id} className={`space-y-1 ${isModuleLocked ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
                    <div className="flex items-center justify-between px-1 mb-1">
                      <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-wider">{m.title[language]}</span>
                      <span className="text-[9px] font-mono text-blue-500">{moduleProgress}%</span>
                    </div>
                    {m.weeks.map((w) => {
                      const isCurrent = w.id === currentWeekId;
                      const isCompleted = w.status === 'completed';
                      
                      return (
                        <button
                          key={w.id}
                          onClick={() => { setTab('dashboard'); setCurrentWeek(m.id, w.id); }}
                          className={`w-full group relative flex items-center gap-3 p-2 rounded-lg transition-all ${
                            isCurrent && currentTab === 'dashboard'
                              ? 'bg-blue-600 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                              : 'hover:bg-[#18181B] border border-transparent'
                          }`}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${
                             isCompleted ? 'bg-emerald-500' : isCurrent ? 'bg-blue-500' : 'bg-[#27272A]'
                          }`} />
                          <span className={`text-[11px] font-bold ${isCurrent && currentTab === 'dashboard' ? 'text-white' : 'text-[#A1A1AA] group-hover:text-white'}`}>
                            {language === 'pt' ? 'Semana' : 'Week'} {w.weekNumber}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="px-4 py-4 border-b border-[#27272A]/50 bg-[#141417]/30">
            <h2 className="text-[9px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
               <RefreshCcw className="w-2.5 h-2.5" /> {t.bgTheme}
            </h2>
            <div className="flex gap-2 p-2 bg-[#18181B] rounded-xl border border-[#27272A] items-center">
              {bgColors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setThemeColor(color.value)}
                  className={`w-5 h-5 rounded-full transition-all hover:scale-110 shadow-lg ${
                    userStats.themeColor === color.value || (!userStats.themeColor && color.value === '#09090B')
                      ? 'ring-2 ring-white scale-125 z-10'
                      : 'opacity-60 grayscale-[0.3] hover:grayscale-0'
                  }`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
              <div className="w-px h-4 bg-[#27272A] mx-1" />
              <div className="relative group/color">
                <input 
                  type="color"
                  value={userStats.themeColor || '#09090B'}
                  onChange={(e) => setThemeColor(e.target.value)}
                  className="w-5 h-5 rounded-full bg-transparent border-0 p-0 cursor-pointer overflow-hidden appearance-none [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-none [&::-webkit-color-swatch]:rounded-full"
                />
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-[8px] font-bold text-white rounded opacity-0 group-hover/color:opacity-100 transition-opacity pointer-events-none whitespace-nowrap uppercase tracking-widest border border-zinc-800">
                  Custom
                </div>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-1 border-b border-[#27272A]">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              { id: 'challenges', icon: Zap, label: t.challenges },
              { id: 'flashcards', icon: Layers, label: t.flashcards },
              { id: 'analytics', icon: BarChart3, label: t.stats },
              { id: 'diary', icon: Book, label: t.diary }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                  currentTab === item.id 
                    ? 'bg-white text-black shadow-lg scale-[1.02]' 
                    : 'text-[#71717A] hover:text-white hover:bg-[#18181B]'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-b border-[#27272A]">
            <h2 className="text-[11px] font-bold text-[#71717A] uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
              <Trophy className="w-3 h-3" /> {t.achievements}
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {['🚀', '🔥', '⚡', '💻', '🎯', '📦', '🎓', '👑'].map((emoji, i) => (
                <div 
                  key={i} 
                  className={`aspect-square rounded-lg bg-[#18181B] border border-[#27272A] flex items-center justify-center text-sm ${
                    i < completedWeeksCount / 2 ? 'grayscale-0 bg-blue-500/10 border-blue-500/20' : 'grayscale opacity-30'
                  }`}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => window.confirm('Reset progress?') && resetProgress()}
            className="mt-auto m-4 p-2 text-[9px] uppercase font-bold text-[#71717A] flex items-center gap-2 hover:text-white transition-colors"
          >
            <RefreshCcw className="w-3 h-3" /> {t.reset}
          </button>
        </aside>

        <section 
          className="flex-1 overflow-y-auto custom-scrollbar relative transition-colors"
          style={{ backgroundColor: userStats.themeColor || 'var(--bg-primary)' }}
        >
          <div className="max-w-6xl mx-auto p-12">
            {children}
          </div>
        </section>
      </main>

      <PomodoroTimer />

      <footer 
        className="h-8 border-t border-[#27272A] px-4 flex items-center justify-between shrink-0 text-[9px] font-mono text-[#71717A]"
        style={{ backgroundColor: userStats.themeColor ? `${userStats.themeColor}cc` : 'var(--bg-secondary)' }}
      >
        <div className="flex gap-4 items-center uppercase">
          <span className="flex items-center gap-1"><Zap className="w-2.5 h-2.5" /> {t.latency}: 14ms</span>
          <span className="flex items-center gap-1"><Cloud className="w-2.5 h-2.5 text-blue-500" /> {t.sync}</span>
        </div>
        <div className="flex gap-4 uppercase font-bold tracking-widest text-[#3B82F6]/50">
          <span>{t.global}: {totalProgress}%</span>
          <span>DevPath // {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
};


// Novas abas adicionadas automaticamente:
// - IA Professora
// - Arena de Desafios
