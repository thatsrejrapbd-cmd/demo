import React from 'react';
import { ViewState } from '../types';
import { GraduationCap, LayoutDashboard, CalendarClock, Zap } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'tutor', label: 'AI টিউটর', icon: GraduationCap },
    { id: 'routine', label: 'রুটিন জেনারেটর', icon: CalendarClock },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 h-screen bg-dark-bg border-r border-dark-border fixed left-0 top-0 z-50">
        <div className="p-6 border-b border-dark-border">
          <h1 className="text-xl font-bold text-neon-green tracking-wider font-mono flex items-center gap-2">
            <Zap size={24} className="animate-pulse" />
            COMMERCE<span className="text-white">NINJA</span>
          </h1>
          <p className="text-[10px] text-gray-500 mt-2 font-mono uppercase tracking-widest leading-relaxed">
            Dhaka City College<br/>HSC '26 Edition
          </p>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-3">
          {navItems.map((item) => {
             const Icon = item.icon;
             const isActive = currentView === item.id;
             const isTutor = item.id === 'tutor';

             let buttonClasses = "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 font-sans font-medium text-sm ";
             
             if (isActive) {
               // Active State (Green)
               buttonClasses += 'border border-neon-green/30 bg-neon-green/10 text-neon-green shadow-[0_0_15px_rgba(0,255,65,0.1)]';
             } else if (isTutor) {
               // Tutor Always Highlighted State (Purple/Blue Glow when not active)
               buttonClasses += 'border border-neon-purple/50 text-neon-purple bg-neon-purple/5 shadow-[0_0_10px_rgba(188,19,254,0.15)] hover:bg-neon-purple/10 hover:shadow-[0_0_15px_rgba(188,19,254,0.25)]';
             } else {
               // Default State
               buttonClasses += 'border border-transparent text-gray-400 hover:text-white hover:bg-gray-900';
             }

             return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as ViewState)}
                className={buttonClasses}
              >
                <Icon size={18} className={isTutor && !isActive ? "animate-pulse" : ""} />
                {item.label}
                {isTutor && !isActive && <span className="ml-auto w-2 h-2 rounded-full bg-neon-purple animate-ping"></span>}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-dark-border">
            <div className="text-[10px] text-gray-600 font-mono text-center flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></div>
                সিস্টেম অ্যাক্টিভ
            </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-bg/95 backdrop-blur-md border-t border-dark-border z-50 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            const isTutor = item.id === 'tutor';
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as ViewState)}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all ${
                  isActive 
                    ? 'text-neon-green drop-shadow-[0_0_5px_rgba(0,255,65,0.5)]' 
                    : isTutor 
                      ? 'text-neon-purple drop-shadow-[0_0_5px_rgba(188,19,254,0.5)]' // Always glow purple if not active
                      : 'text-gray-600 hover:text-gray-400'
                }`}
              >
                <div className="relative">
                  <Icon size={20} strokeWidth={isActive || isTutor ? 2.5 : 2} />
                  {isTutor && !isActive && (
                    <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-neon-purple rounded-full animate-pulse"></span>
                  )}
                </div>
                <span className={`text-[10px] font-sans font-medium ${isTutor && !isActive ? 'font-bold' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navigation;