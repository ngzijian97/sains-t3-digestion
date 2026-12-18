import React from 'react';
import { ClassroomProvider, useClassroom } from './context/ClassroomContext';
import { TopNav } from './components/layout/TopNav';
import { TeacherControlBar } from './components/layout/TeacherControlBar';
import { CoverView } from './components/cover/CoverView';
import { PreTestView } from './modules/preTest/PreTestView';
import { SqueezeSimView } from './modules/squeezeSim/SqueezeSimView';
import { DigestionJourneyView } from './modules/digestionJourney/DigestionJourneyView';
import { BehaviorChallengeView } from './modules/behaviorChallenge/BehaviorChallengeView';

const ClassroomStage: React.FC = () => {
  const { showCover, activeTab } = useClassroom();

  if (showCover) {
    return <CoverView />;
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-cream-100 text-ink-900">
      <TopNav />
      <main className="flex-1 min-h-0 overflow-hidden">
        {activeTab === 'pre-test' && <PreTestView />}
        {activeTab === 'squeeze-sim' && <SqueezeSimView />}
        {activeTab === 'digestion-journey' && <DigestionJourneyView />}
        {activeTab === 'behavior-challenge' && <BehaviorChallengeView />}
      </main>
      <TeacherControlBar />
    </div>
  );
};

export function App() {
  return (
    <ClassroomProvider>
      <ClassroomStage />
    </ClassroomProvider>
  );
}

export default App;
