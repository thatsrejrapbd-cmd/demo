import React from 'react';
import { ViewState } from '../types';
import { COMMERCE_SYLLABUS } from '../constants';
import { TrendingUp, Target, Zap, ArrowRight, Quote } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  // Simple check for total items (mock calculation based on stored data would be better in prod)
  const totalTopics = COMMERCE_SYLLABUS.reduce((acc, sub) => 
    acc + sub.chapters.reduce((cAcc, chap) => cAcc + chap.topics.length, 0), 0);
  
  // Retrieve completion count mock
  const saved = localStorage.getItem('ninja_syllabus_progress');
  const completedCount = saved ? Object.values(JSON.parse(saved)).filter(Boolean).length : 0;
  const percentage = Math.round((completedCount / totalTopics) * 100) || 0;

  return (
    <div className="p-4 pb-24 md:p-8 max-w-5xl mx-auto space-y-6">
      
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            স্বাগতম, <span className="text-emerald-600">Future Leader!</span> 👋
          </h1>
          <p className="text-gray-500 mt-1">HSC '26 মিশন: ঢাকা সিটি কলেজ</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
           <span className="text-sm font-medium text-gray-600">৭২৫ দিন বাকি (আনুমানিক)</span>
        </div>
      </div>

      {/* Quote Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <Quote className="absolute top-4 right-4 text-white/10" size={64} />
        <p className="text-lg md:text-xl font-medium relative z-10 leading-relaxed">
          "সাফল্য কোনো দুর্ঘটনা নয়। এটি কঠোর পরিশ্রম, অধ্যবসায়, শেখার আগ্রহ এবং ত্যাগের ফল।"
        </p>
        <p className="mt-3 text-white/70 text-sm font-light">— পেলে</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-3">
            <Target size={20} />
          </div>
          <p className="text-gray-500 text-xs">সিলেবাস সম্পন্ন</p>
          <h3 className="text-2xl font-bold text-gray-800">{percentage}%</h3>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-3">
            <Zap size={20} />
          </div>
          <p className="text-gray-500 text-xs">স্ট্রিক (Streak)</p>
          <h3 className="text-2xl font-bold text-gray-800">৩ দিন 🔥</h3>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm col-span-2 md:col-span-2 flex flex-col justify-center items-start">
           <h4 className="font-bold text-gray-800 mb-2">আজকের হ্যাক 💡</h4>
           <p className="text-xs text-gray-600 leading-snug">
             অ্যাকাউন্টিং করার সময় 'জাবেদা' মুখস্থ না করে, "কেন ডেবিট বা ক্রেডিট হলো" - এই কারণটা খুঁজবে। বেসিক স্ট্রং হবে।
           </p>
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <div 
          onClick={() => onNavigate('syllabus')}
          className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
          <h3 className="text-lg font-bold text-gray-800 mb-2 relative z-10">সিলেবাস কভার করো</h3>
          <p className="text-gray-500 text-sm mb-4 relative z-10">তোমার বাকি টপিকগুলো দেখে নাও এবং চেকলিস্ট পূরণ করো।</p>
          <div className="flex items-center text-emerald-600 font-medium text-sm relative z-10">
            শুরু করি <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div 
           onClick={() => onNavigate('tutor')}
           className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
          <h3 className="text-lg font-bold text-gray-800 mb-2 relative z-10">AI টিউটরের সাহায্য নাও</h3>
          <p className="text-gray-500 text-sm mb-4 relative z-10">পড়তে গিয়ে আটকে গেছো? নিনজা মেন্টরকে প্রশ্ন করো।</p>
           <div className="flex items-center text-purple-600 font-medium text-sm relative z-10">
            কথা বলি <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
