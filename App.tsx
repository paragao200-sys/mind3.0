import React, { useState } from 'react';
import { useStore } from '../store';
import { Calendar, Search, BookOpen, Save, Download } from 'lucide-react';

export const LearningDiary: React.FC = () => {
  const { diary, saveDiaryEntry, language } = useStore();
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [entry, setEntry] = useState(diary[today] || '');

  const handleSave = () => {
    saveDiaryEntry(selectedDate, entry);
  };

  const t = {
    pt: {
      title: 'Diário de Aprendizado',
      placeholder: 'O que você aprendeu hoje? O que foi difícil? O que quer revisar?',
      save: 'Salvar Entrada',
      history: 'Histórico',
      search: 'Buscar no diário...',
      export: 'Exportar .txt'
    },
    en: {
      title: 'Learning Diary',
      placeholder: 'What did you learn today? What was difficult? What do you want to review?',
      save: 'Save Entry',
      history: 'History',
      search: 'Search diary...',
      export: 'Export .txt'
    }
  }[language];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
        <h2 className="text-xl font-bold uppercase tracking-tighter flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-blue-500" /> {t.title}
        </h2>
        <button className="text-[10px] uppercase font-bold text-[#71717A] flex items-center gap-2 hover:text-white transition-colors">
          <Download className="w-4 h-4" /> {t.export}
        </button>
      </div>

      <div className="flex-1 grid grid-cols-[1fr_300px] gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-widest">Entry for {selectedDate}</span>
            <button 
              onClick={handleSave}
              className="px-4 py-1.5 bg-blue-600 rounded-lg text-white text-[10px] font-bold uppercase hover:bg-blue-500 transition-all flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" /> {t.save}
            </button>
          </div>
          <textarea
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            placeholder={t.placeholder}
            className="flex-1 w-full bg-[#18181B] border border-[#27272A] rounded-2xl p-6 text-sm text-[#E4E4E7] focus:outline-none focus:border-blue-500/50 transition-all resize-none font-sans leading-relaxed"
          />
        </div>

        <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-6 flex flex-col gap-6">
          <h3 className="text-[10px] font-bold text-[#71717A] uppercase tracking-widest flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" /> {t.history}
          </h3>
          
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]" />
            <input 
              type="text" 
              placeholder={t.search} 
              className="w-full bg-[#0D0D0F] border border-[#27272A] rounded-lg py-2 pl-9 pr-4 text-[10px] text-[#A1A1AA] focus:outline-none focus:border-blue-500/50"
            />
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2">
            {Object.keys(diary).sort((a,b) => b.localeCompare(a)).map(date => (
              <button
                key={date}
                onClick={() => {
                  setSelectedDate(date);
                  setEntry(diary[date] || '');
                }}
                className={`w-full p-3 rounded-xl border text-left transition-all ${
                  selectedDate === date 
                    ? 'bg-blue-500/10 border-blue-500/30' 
                    : 'bg-[#0D0D0F] border-[#27272A] hover:border-[#3F3F46]'
                }`}
              >
                <span className="text-[10px] font-bold text-white block mb-1">{date}</span>
                <p className="text-[10px] text-[#71717A] truncate">{diary[date]}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
