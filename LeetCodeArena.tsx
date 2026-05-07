import React, { useEffect, useRef } from 'react';
import { useStore } from '../store';
import { TrendingUp, Clock, Target } from 'lucide-react';

export const AnalyticsPanel: React.FC = () => {
  const { xpHistory, studyHistory, language, modules } = useStore();
  const xpCanvasRef = useRef<HTMLCanvasElement>(null);
  const timeCanvasRef = useRef<HTMLCanvasElement>(null);

  const t = {
    pt: {
      xpTitle: 'Evolução de XP',
      timeTitle: 'Tempo por Tecnologia',
      stats: 'Estatísticas',
      streak: 'Ofensiva Atual',
      prediction: 'Previsão de Conclusão',
      months: 'meses',
      days: 'dias'
    },
    en: {
      xpTitle: 'XP Evolution',
      timeTitle: 'Time per tech',
      stats: 'Statistics',
      streak: 'Current Streak',
      prediction: 'Completion Projection',
      months: 'months',
      days: 'days'
    }
  }[language];

  // Logic for completion prediction
  const safeModules = modules || [];
  const safeXP = xpHistory || [];
  const safeStudy = studyHistory || {};

  const totalWeeks = safeModules.reduce((acc, m) => acc + (m?.weeks?.length || 0), 0);
  const completedWeeks = safeModules.reduce((acc, m) => acc + (m?.weeks?.filter(w => w.status === 'completed').length || 0), 0);
  const progressRate = completedWeeks > 0 ? completedWeeks / (Object.keys(safeStudy).length || 1) : 0;
  const remainingWeeks = totalWeeks - completedWeeks;
  const predictedDays = progressRate > 0 ? Math.ceil(remainingWeeks / progressRate) : Infinity;

  useEffect(() => {
    // XP Evolution Line Chart (Canvas API)
    const ctx = xpCanvasRef.current?.getContext('2d');
    if (!ctx || safeXP.length < 2) return;

    const width = 600;
    const height = 200;
    ctx.clearRect(0, 0, width, height);

    const maxXP = Math.max(...safeXP.map(h => h.xp)) || 1000;
    const padding = 30;
    
    ctx.beginPath();
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';

    safeXP.slice(-10).forEach((p, i) => {
      const x = padding + (i * (width - 2 * padding)) / 9;
      const y = height - padding - (p.xp * (height - 2 * padding)) / maxXP;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);

      // Dots
      ctx.fillStyle = '#3B82F6';
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.stroke();

    // Gradient below
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
    ctx.fillStyle = gradient;
    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.fill();

  }, [xpHistory]);

  useEffect(() => {
    // Time per Tech Bar Chart (Canvas API) - Simulation based on history keys for now
    const ctx = timeCanvasRef.current?.getContext('2d');
    if (!ctx) return;

    const width = 400;
    const height = 200;
    ctx.clearRect(0, 0, width, height);

    const techs = ['HTML', 'CSS', 'JS', 'React', 'TS'];
    const mockData = [45, 60, 120, 90, 30]; // This would ideally come from refined studyHistory
    const maxVal = Math.max(...mockData);
    const barWidth = 40;
    const spacing = 30;

    mockData.forEach((val, i) => {
      const h = (val / maxVal) * (height - 60);
      const x = 50 + i * (barWidth + spacing);
      const y = height - 40 - h;

      ctx.fillStyle = '#10B981';
      ctx.fillRect(x, y, barWidth, h);

      // Labels
      ctx.fillStyle = '#71717A';
      ctx.font = '10px JetBrains Mono';
      ctx.fillText(techs[i], x, height - 20);
      ctx.fillStyle = '#FFF';
      ctx.fillText(`${val}h`, x, y - 10);
    });
  }, [studyHistory]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-[#18181B] border border-[#27272A] rounded-xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-500" /> {t.xpTitle}
          </h3>
          <canvas ref={xpCanvasRef} width={600} height={200} className="w-full h-auto" />
        </div>

        <div className="bg-[#18181B] border border-[#27272A] rounded-xl p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-500" /> {t.timeTitle}
          </h3>
          <canvas ref={timeCanvasRef} width={400} height={200} className="w-full h-auto" />
        </div>
      </div>

      <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-tighter text-lg">{t.prediction}</h4>
            <p className="text-blue-200 text-sm italic">
              {language === 'pt' 
                ? `No seu ritmo atual, você termina em ${predictedDays === Infinity ? '??' : Math.ceil(predictedDays / 30)} ${t.months} 🎯`
                : `At your current pace, you will finish in ${predictedDays === Infinity ? '??' : Math.ceil(predictedDays / 30)} ${t.months} 🎯`}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-blue-400 font-bold uppercase block mb-1">Global Completion</span>
          <span className="text-2xl font-mono font-bold text-white tracking-widest leading-none">
            {Math.round((completedWeeks / totalWeeks) * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};
