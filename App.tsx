import React, { useState } from 'react';
import { ViewState } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import SyllabusTracker from './components/SyllabusTracker';
import AiTutor from './components/AiTutor';
import RoutineGenerator from './components/RoutineGenerator';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'syllabus':
        return <SyllabusTracker />;
      case 'tutor':
        return <AiTutor />;
      case 'routine':
        return <RoutineGenerator />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 font-sans md:pl-64">
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      <main className="min-h-screen w-full">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
