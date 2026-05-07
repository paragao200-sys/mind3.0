import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Flashcards } from './components/Flashcards';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { ChallengeBoard } from './components/ChallengeBoard';
import { LearningDiary } from './components/LearningDiary';
import { AITeacher } from './components/AITeacher';
import { LeetCodeArena } from './components/LeetCodeArena';

import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard': return <Dashboard />;
      case 'flashcards': return <Flashcards />;
      case 'analytics': return <AnalyticsPanel />;
      case 'challenges': return <ChallengeBoard />;
      case 'diary': return <LearningDiary />;
      case 'ai': return <AITeacher />;
      case 'arena': return <LeetCodeArena />;
      default: return <Dashboard />;
    }
  };

  return (
    <ErrorBoundary>
      <Layout currentTab={currentTab} setTab={setCurrentTab}>
        {renderContent()}
      </Layout>
    </ErrorBoundary>
  );
}
