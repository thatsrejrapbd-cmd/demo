import React from 'react';
import { ViewState } from '../types';
import { Zap, ArrowRight, BookOpen, Star, Trophy, Sparkles } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="p-4 pb-24 md:p-8 max-w-5xl mx-auto space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col gap-2 border-l-4 border-neon-green pl-6 py-2">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          স্বাগতম, <span className="text-neon-green">ফিউচার লিডার!</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-base">
          ঢাকা সিটি কলেজের কমার্স স্টুডেন্টদের আল্টিমেট স্টাডি হাব। এইচএসসি ২০২৬ প্রস্তুতি হোক স্মার্ট।
        </p>
      </div>

      {/* Hero Card */}
      <div className="bg-dark-card border border-neon-purple/30 p-6 rounded-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3 text-neon-purple">
            <Sparkles size={18} className="animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase">ডেইলি মোটিভেশন</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-100 mb-3 leading-relaxed">
            "সাফল্য কোনো দুর্ঘটনা নয়, এটি কঠোর পরিশ্রম, অধ্যবসায় এবং শেখার ফল।"
          </h2>
          <p className="text-gray-400 text-sm">
            তোমার আজকের ছোট ছোট প্রচেষ্টা আগামীকালের বড় সাফল্যের ভিত্তি। সময় নষ্ট না করে ফোকাস ধরে রাখো।
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* Card 1 */}
        <div className="bg-dark-card p-5 rounded-xl border border-dark-border hover:border-neon-green/50 transition-colors group cursor-default">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-gray-900 rounded-lg text-gray-400 group-hover:text-neon-green transition-colors">
              <BookOpen size={20} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white">প্রস্তুতি</h3>
          <p className="text-xs text-gray-500 mt-1">লজিক দিয়ে পড়ো</p>
        </div>
        
        {/* Card 2 */}
        <div className="bg-dark-card p-5 rounded-xl border border-dark-border hover:border-neon-blue/50 transition-colors group cursor-default">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-gray-900 rounded-lg text-gray-400 group-hover:text-neon-blue transition-colors">
              <Zap size={20} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white">এনার্জি</h3>
          <p className="text-xs text-neon-blue mt-1">ব্রেক নিয়ে পড়ো</p>
        </div>

        {/* Card 3 - Quick Tip */}
        <div className="col-span-2 md:col-span-1 bg-gradient-to-br from-gray-900 to-black p-5 rounded-xl border border-dark-border flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 p-3 opacity-10">
             <Trophy size={50} className="text-white" />
           </div>
           <h4 className="text-neon-blue font-bold text-sm mb-2 uppercase tracking-wider flex items-center gap-2">
             <Star size={14} fill="currentColor" /> কুইক টিপস
           </h4>
           <p className="text-xs text-gray-400 leading-relaxed">
             ফিন্যান্সের ম্যাথ করার সময় সুত্রের লজিক বুঝার চেষ্টা করো, শুধু মুখস্থ করলে ভুলে যাবে।
           </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid md:grid-cols-2 gap-4">
        <button 
           onClick={() => onNavigate('tutor')}
           className="group bg-dark-card p-6 rounded-xl border border-dark-border hover:border-neon-green hover:bg-neon-green/5 transition-all relative overflow-hidden text-left"
        >
          <div className="flex items-center justify-between mb-2">
             <h3 className="text-lg font-bold text-white group-hover:text-neon-green transition-colors">
               AI টিউটর এর সাহায্য নাও
             </h3>
             <ArrowRight size={20} className="text-gray-600 group-hover:text-neon-green group-hover:translate-x-1 transition-all" />
          </div>
          <p className="text-gray-500 text-sm">যেকোনো জটিল টপিক সহজ করে বুঝে নাও।</p>
        </button>

        <button 
           onClick={() => onNavigate('routine')}
           className="group bg-dark-card p-6 rounded-xl border border-dark-border hover:border-neon-blue hover:bg-neon-blue/5 transition-all relative overflow-hidden text-left"
        >
           <div className="flex items-center justify-between mb-2">
             <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors">
               পড়ার রুটিন তৈরি করো
             </h3>
             <ArrowRight size={20} className="text-gray-600 group-hover:text-neon-blue group-hover:translate-x-1 transition-all" />
          </div>
          <p className="text-gray-500 text-sm">তোমার সময় অনুযায়ী সেরা রুটিন জেনারেট করো।</p>
        </button>
      </div>

    </div>
  );
};

export default Dashboard;