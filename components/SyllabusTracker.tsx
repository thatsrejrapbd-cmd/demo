import React, { useState, useEffect } from 'react';
import { Subject, Chapter, SubTopic } from '../types';
import { COMMERCE_SYLLABUS } from '../constants';
import { ChevronDown, ChevronRight, CheckCircle2, Circle } from 'lucide-react';

const SyllabusTracker: React.FC = () => {
  const [syllabus, setSyllabus] = useState<Subject[]>(COMMERCE_SYLLABUS);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  // Load progress from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ninja_syllabus_progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge saved completed status with initial syllabus structure
        const merged = COMMERCE_SYLLABUS.map(sub => ({
          ...sub,
          chapters: sub.chapters.map(chap => ({
            ...chap,
            topics: chap.topics.map(top => ({
              ...top,
              completed: parsed[top.id] || false
            }))
          }))
        }));
        setSyllabus(merged);
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }
  }, []);

  const toggleTopic = (subjectId: string, chapterId: string, topicId: string) => {
    const newSyllabus = syllabus.map(sub => {
      if (sub.id !== subjectId) return sub;
      return {
        ...sub,
        chapters: sub.chapters.map(chap => {
          if (chap.id !== chapterId) return chap;
          return {
            ...chap,
            topics: chap.topics.map(top => {
              if (top.id !== topicId) return top;
              return { ...top, completed: !top.completed };
            })
          };
        })
      };
    });

    setSyllabus(newSyllabus);

    // Save simple map of ID -> boolean to localStorage
    const progressMap: Record<string, boolean> = {};
    newSyllabus.forEach(s => s.chapters.forEach(c => c.topics.forEach(t => {
      progressMap[t.id] = t.completed;
    })));
    localStorage.setItem('ninja_syllabus_progress', JSON.stringify(progressMap));
  };

  const calculateProgress = (subject: Subject) => {
    let total = 0;
    let completed = 0;
    subject.chapters.forEach(c => c.topics.forEach(t => {
      total++;
      if (t.completed) completed++;
    }));
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  return (
    <div className="p-4 pb-24 md:p-8 space-y-6 max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 p-6 rounded-2xl text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-2">স্মার্ট সিলেবাস ট্র্যাকার</h2>
        <p className="opacity-90">তোমার অগ্রগতি ট্র্যাক করো এবং কনফিডেন্স বাড়াও।</p>
      </div>

      <div className="grid gap-6">
        {syllabus.map((subject) => {
          const progress = calculateProgress(subject);
          return (
            <div key={subject.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-5 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-3">
                  <span className="text-3xl bg-white p-2 rounded-lg shadow-sm">{subject.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{subject.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                       <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                       </div>
                       <span className="text-xs font-semibold text-emerald-600">{progress}% শেষ</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {subject.chapters.map((chapter) => (
                  <div key={chapter.id} className="bg-white">
                    <button
                      onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left"
                    >
                      <span className="font-medium text-gray-700">{chapter.title}</span>
                      {expandedChapter === chapter.id ? <ChevronDown size={18} className="text-gray-400"/> : <ChevronRight size={18} className="text-gray-400"/>}
                    </button>
                    
                    {expandedChapter === chapter.id && (
                      <div className="bg-gray-50/50 px-4 pb-4 pt-2 space-y-2 animate-in slide-in-from-top-2 duration-200">
                        {chapter.topics.map((topic) => (
                          <div 
                            key={topic.id}
                            onClick={() => toggleTopic(subject.id, chapter.id, topic.id)}
                            className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
                          >
                            <div className={`text-${topic.completed ? 'emerald-500' : 'gray-300'} transition-colors`}>
                              {topic.completed ? <CheckCircle2 size={22} fill="#ecfdf5" /> : <Circle size={22} />}
                            </div>
                            <span className={`flex-1 text-sm ${topic.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                              {topic.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SyllabusTracker;
