import React, { useState } from 'react';
import { generateStudyRoutine } from '../services/geminiService';
import { Clock, Book, Calendar, Zap, CheckCircle2 } from 'lucide-react';

const SUBJECTS = [
  "হিসাববিজ্ঞান", "ফিন্যান্স", "ম্যানেজমেন্ট", "মার্কেটিং", "বাংলা", "ইংরেজি", "আইসিটি"
];

const RoutineGenerator: React.FC = () => {
  const [hours, setHours] = useState<number>(3);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [routine, setRoutine] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const toggleSubject = (sub: string) => {
    if (selectedSubjects.includes(sub)) {
      setSelectedSubjects(selectedSubjects.filter(s => s !== sub));
    } else {
      setSelectedSubjects([...selectedSubjects, sub]);
    }
  };

  const handleGenerate = async () => {
    if (selectedSubjects.length === 0) return;
    setLoading(true);
    setRoutine(null);
    try {
      const result = await generateStudyRoutine(hours, selectedSubjects);
      if (result) setRoutine(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 pb-24 md:p-8 max-w-3xl mx-auto space-y-8 font-sans">
      <div className="border-b border-dark-border pb-4 mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
           <Calendar className="text-neon-blue" /> রুটিন জেনারেটর
        </h2>
        <p className="text-gray-400 text-sm mt-1">তোমার সময় কাজে লাগাও এবং সিলেবাস শেষ করো।</p>
      </div>

      <div className="bg-dark-card p-6 rounded-2xl border border-dark-border relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-40 h-40 bg-neon-blue/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
        
        {/* Time Slider */}
        <div className="space-y-4 mb-8">
          <div className="flex justify-between items-center">
             <label className="text-sm text-gray-300 flex items-center gap-2 font-medium">
                <Clock size={18} className="text-neon-blue"/> পড়ার সময় (ঘণ্টা)
             </label>
             <span className="bg-neon-blue/10 text-neon-blue border border-neon-blue/30 px-3 py-1 rounded-md text-sm font-bold">{hours} ঘণ্টা</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="12" 
            value={hours} 
            onChange={(e) => setHours(parseInt(e.target.value))}
            className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neon-blue"
          />
          <div className="flex justify-between text-[10px] text-gray-500 font-mono">
            <span>১ ঘ.</span>
            <span>১২ ঘ.</span>
          </div>
        </div>

        {/* Subject Selection */}
        <div className="space-y-4 mb-8">
           <label className="text-sm text-gray-300 flex items-center gap-2 font-medium">
                <Book size={18} className="text-neon-blue"/> বিষয় নির্বাচন করো
           </label>
           <div className="flex flex-wrap gap-2">
             {SUBJECTS.map(sub => (
                <button
                  key={sub}
                  onClick={() => toggleSubject(sub)}
                  className={`px-4 py-2 text-sm rounded-lg border transition-all ${
                    selectedSubjects.includes(sub)
                    ? 'bg-neon-blue text-black border-neon-blue font-bold shadow-[0_0_10px_rgba(0,243,255,0.3)]'
                    : 'bg-black text-gray-400 border-gray-800 hover:border-gray-600'
                  }`}
                >
                  {sub}
                </button>
             ))}
           </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={selectedSubjects.length === 0 || loading}
          className="w-full bg-white text-black py-4 rounded-xl font-bold text-sm hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex justify-center items-center gap-2 group border border-transparent hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          {loading ? (
             <span className="animate-pulse">রুটিন তৈরি হচ্ছে...</span>
          ) : (
             <>
               রুটিন তৈরি করুন <Zap size={18} className="group-hover:text-neon-yellow fill-current"/>
             </>
          )}
        </button>
      </div>

      {/* Result Display */}
      {routine && (
        <div className="bg-black border border-neon-blue/30 rounded-2xl p-1 relative animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="bg-gray-900/80 p-6 rounded-xl backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-3">
                 <CheckCircle2 size={20} className="text-neon-green" />
                 <h3 className="text-white font-bold">তোমার স্পেশাল রুটিন</h3>
              </div>
              <div className="prose prose-invert max-w-none text-sm leading-relaxed text-gray-300 font-sans whitespace-pre-wrap">
                 {routine}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default RoutineGenerator;