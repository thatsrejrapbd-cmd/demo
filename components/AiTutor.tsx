import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { getGeminiResponse } from '../services/geminiService';

const SUGGESTED_QUESTIONS = [
  "অর্থের সময়মূল্য কি?",
  "জাবেদা ও খতিয়ানের পার্থক্য",
  "মার্কেটিং মিক্স (4P) কি?",
  "অংশীদারি কারবারের বৈশিষ্ট্য"
];

const AiTutor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'হ্যালো! আমি ঢাকা সিটি কলেজের স্টুডেন্টদের জন্য স্পেশাল AI টিউটর। কমার্সের যেকোনো বিষয় নিয়ে প্রশ্ন করতে পারো।',
      timestamp: new Date()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (textToSend: string = input) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.slice(-10).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await getGeminiResponse(textToSend, history);

      if (responseText) {
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: responseText,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMsg]);
      }
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'দুঃখিত, একটু সমস্যা হচ্ছে। আবার চেষ্টা করো।',
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] md:h-screen bg-dark-bg text-gray-200 font-sans">
      {/* Header */}
      <div className="bg-dark-card border-b border-dark-border p-4 flex items-center justify-between sticky top-0 z-10 shadow-lg shadow-black/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-neon-green/10 border border-neon-green/30 rounded-full flex items-center justify-center text-neon-green">
            <Bot size={22} />
          </div>
          <div>
            <h2 className="font-bold text-white text-base">স্মার্ট টিউটর</h2>
            <p className="text-[11px] text-gray-400">সব সময় সাহায্যের জন্য প্রস্তুত</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl ${
                msg.role === 'user'
                  ? 'bg-neon-green/20 border border-neon-green/30 text-white rounded-br-sm'
                  : 'bg-gray-900 border border-gray-800 text-gray-200 rounded-bl-sm'
              } ${msg.isError ? 'border-neon-red/50 text-neon-red' : ''}`}
            >
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</div>
              <div className={`text-[10px] mt-2 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl rounded-bl-sm flex items-center gap-3">
              <Loader2 size={16} className="animate-spin text-neon-blue" />
              <span className="text-xs text-gray-400 animate-pulse">উত্তর তৈরি হচ্ছে...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length < 3 && !loading && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-500 mb-2 ml-1">সাজেশন:</p>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="flex-shrink-0 bg-gray-900 border border-dark-border text-gray-300 text-xs px-4 py-2 rounded-full hover:border-neon-green hover:text-neon-green transition-all whitespace-nowrap"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-dark-card border-t border-dark-border sticky bottom-0">
        <div className="flex items-end gap-2 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="তোমার প্রশ্ন লিখো..."
              className="w-full bg-black border border-gray-800 text-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-neon-green/50 focus:shadow-[0_0_15px_rgba(0,255,65,0.1)] transition-all resize-none font-sans"
              rows={1}
            />
          </div>
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="bg-neon-green text-black p-3 rounded-xl hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_10px_rgba(0,255,65,0.4)] flex-shrink-0"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiTutor;