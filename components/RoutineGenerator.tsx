import React, { useState } from 'react';
import { generateStudyRoutine } from '../services/geminiService';
import { Clock, Book, Sparkles, AlertCircle } from 'lucide-react';

const SUBJECTS = [
  "হিসাববিজ্ঞান", "ফিন্যান্স", "ব্যবসায় সংগঠন", "মার্কেটিং", "বাংলা", "ইংরেজি", "আইসিটি"
];

const RoutineGenerator: React.FC = () => {
  const [hours, setHours] = useState<number>(2);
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
    <div className="p-4 pb-24 md:p-8 max-w-3xl mx-auto space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold text-gray-800">রুটিন জেনারেটর ⚡</h2>
        <p className="text-gray-500 text-sm">তোমার হাতে কতটুকু সময় আছে? আমরা বেস্ট প্ল্যান দিবো।</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
        
        {/* Time Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
             <label className="font-medium text-gray-700 flex items-center gap-2">
                <Clock size={18} className="text-emerald-500"/> পড়ার সময়
             </label>
             <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-bold">{hours} ঘণ্টা</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="12" 
            value={hours} 
            onChange={(e) => setHours(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>১ ঘণ্টা</span>
            <span>১২ ঘণ্টা</span>
          </div>
        </div>

        {/* Subject Selection */}
        <div className="space-y-3">
           <label className="font-medium text-gray-700 flex items-center gap-2">
                <Book size={18} className="text-emerald-500"/> বিষয় নির্বাচন করো
           </label>
           <div className="flex flex-wrap gap-2">
             {SUBJECTS.map(sub => (
                <button
                  key={sub}
                  onClick={() => toggleSubject(sub)}
                  className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                    selectedSubjects.includes(sub)
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md transform scale-105'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300'
                  }`}
                >
                  {sub}
                </button>
             ))}
           </div>
           {selectedSubjects.length === 0 && (
             <p className="text-xs text-red-400 flex items-center gap-1">
               <AlertCircle size={12}/> অন্তত ১টি বিষয় সিলেক্ট করো
             </p>
           )}
        </div>

        <button
          onClick={handleGenerate}
          disabled={selectedSubjects.length === 0 || loading}
          className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex justify-center items-center gap-2"
        >
          {loading ? (
             <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
          ) : (
             <>
               <Sparkles size={20} className="text-yellow-400"/> রুটিন তৈরি করো
             </>
          )}
        </button>
      </div>

      {/* Result Display */}
      {routine && (
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="bg-emerald-50 p-4 border-b border-emerald-100 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              <h3 className="font-bold text-emerald-800">তোমার কাস্টম রুটিন</h3>
           </div>
           <div className="p-6 prose prose-emerald max-w-none text-sm md:text-base leading-relaxed text-gray-700">
              <div className="whitespace-pre-wrap">{routine}</div>
           </div>
           <div className="bg-yellow-50 p-4 text-yellow-800 text-xs text-center border-t border-yellow-100">
              * রুটিনটি ফলো করার চেষ্টা করো, তবে ব্রেক নিতে ভুলো না!
           </div>
        </div>
      )}
    </div>
  );
};

export default RoutineGenerator;
