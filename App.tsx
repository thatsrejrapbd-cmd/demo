import React, { useState } from 'react';
import { ViewState } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import AiTutor from './components/AiTutor';
import RoutineGenerator from './components/RoutineGenerator';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'tutor':
        return <AiTutor />;
      case 'routine':
        return <RoutineGenerator />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 font-sans md:pl-64 flex flex-col relative overflow-x-hidden">
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0"></div>
      
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="w-full relative z-10 flex-1">
        {renderView()}
      </main>

      {/* REJ Neon Footer */}
      <footer className="w-full py-8 text-center relative z-10 bg-gradient-to-t from-black to-transparent mt-auto pb-24 md:pb-8">
        <div className="container mx-auto">
          <p className="text-[10px] text-gray-600 font-mono tracking-[0.2em] uppercase mb-2">Developed By</p>
          <h2 className="text-4xl font-bold neon-rej tracking-widest select-none cursor-default">
            REJ
          </h2>
          <div className="w-24 h-1 bg-neon-purple/50 mx-auto mt-2 blur-[2px]"></div>
        </div>
      </footer>
    </div>
  );
};

export default App;
