import React, { useEffect } from 'react';
import { useStore } from '../store';
import { Target, Zap, Clock, Trophy, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const ChallengeBoard: React.FC = () => {
  const { missions, language, completeMission, userStats, checkLives, regenerateDailyMissions } = useStore();

  useEffect(() => {
    if (missions.length === 0) {
      regenerateDailyMissions();
    }
    checkLives();
  }, []);

  const t = {
    pt: {
      dailyTitle: 'Missões Diárias',
      weeklyTitle: 'Desafios Semanais',
      xpReward: 'Recompensa',
      completed: 'Concluído',
      lives: 'Vidas Restantes',
      emergency: 'MODO EMERGÊNCIA'
    },
    en: {
      dailyTitle: 'Daily Missions',
      weeklyTitle: 'Weekly Challenges',
      xpReward: 'Reward',
      completed: 'Completed',
      lives: 'Lives Left',
      emergency: 'EMERGENCY MODE'
    }
  }[language];

  return (
    <div className="space-y-10">
      {/* Lives Section */}
      <div className={`p-6 rounded-2xl border-2 flex items-center justify-between ${userStats.lives === 0 ? 'bg-red-950 border-red-500 animate-pulse' : 'bg-[#18181B] border-[#27272A]'}`}>
        <div className="flex items-center gap-6">
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <Heart 
                key={i} 
                className={`w-10 h-10 ${i <= userStats.lives ? 'text-red-500 fill-red-500 animate-bounce' : 'text-[#27272A]'} transition-all`} 
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase tracking-tighter text-white">
              {userStats.lives === 0 ? t.emergency : t.lives}
            </h3>
            <p className="text-[#A1A1AA] text-sm font-medium">
              {userStats.lives === 0 
                ? 'Complete missões agora para recuperar suas vidas!' 
                : 'Mantenha sua frequência para não perder corações.'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-4xl font-black text-white">{userStats.lives}/3</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Daily Missions */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#71717A] flex items-center gap-3">
            <Zap className="w-4 h-4 text-yellow-500" /> {t.dailyTitle}
          </h3>
          <div className="space-y-3">
            {missions.filter(m => m.type === 'daily').map(mission => (
              <div 
                key={mission.id}
                className={`p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${
                  mission.completed 
                    ? 'bg-emerald-500/5 border-emerald-500/30' 
                    : 'bg-[#18181B] border-[#27272A] hover:border-[#3F3F46]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${mission.completed ? 'bg-emerald-500 text-white' : 'bg-[#0D0D0F] text-[#71717A]'}`}>
                    {mission.completed ? <Trophy className="w-5 h-5" /> : <Target className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold uppercase leading-none mb-1 ${mission.completed ? 'text-emerald-400' : 'text-white'}`}>
                      {mission.label[language]}
                    </h4>
                    <span className="text-[10px] text-[#71717A] font-mono">{t.xpReward}: +{mission.xp} XP</span>
                  </div>
                </div>
                {!mission.completed && (
                  <button 
                    onClick={() => completeMission(mission.id)}
                    className="opacity-0 group-hover:opacity-100 bg-[#27272A] px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase transition-all hover:bg-white hover:text-black"
                  >
                    Claim
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Boss of the Week / Module */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#71717A] flex items-center gap-3">
            <Trophy className="w-4 h-4 text-purple-500" /> {t.weeklyTitle}
          </h3>
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-2 border-purple-500/30 rounded-2xl p-8 relative overflow-hidden group">
            <div className="relative z-10">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block mb-1">Weekly Boss Challenge</span>
              <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 leading-none">The CSS Architect</h4>
              <p className="text-sm text-purple-100/70 mb-6 max-w-[200px]">Clone o dashboard da Netflix usando apenas CSS puro e Flexbox.</p>
              
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[10px] text-purple-400 font-bold block">REWARD</span>
                  <span className="text-xl font-mono font-bold text-white tracking-widest">+500 XP</span>
                </div>
                <button className="bg-purple-600 px-6 py-2 rounded-xl text-xs font-bold uppercase hover:bg-purple-500 transition-all shadow-lg shadow-purple-900/40">
                  Fight Boss
                </button>
              </div>
            </div>
            {/* Visual background deco */}
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Trophy className="w-48 h-48 text-white rotate-12" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
