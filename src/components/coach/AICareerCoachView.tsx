import React, { useState, useRef, useEffect } from 'react';
import { Skill, Project, LearningTask, UserStats, ChatMessage, TabType } from '../../types';
import { generateAICoachResponse } from '../../utils/aiCoachEngine';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  HelpCircle, 
  ArrowRight,
  Terminal
} from 'lucide-react';

interface AICareerCoachViewProps {
  skills: Skill[];
  projects: Project[];
  tasks: LearningTask[];
  userStats: UserStats;
  setActiveTab: (tab: TabType) => void;
}

export const AICareerCoachView: React.FC<AICareerCoachViewProps> = ({
  skills,
  projects,
  tasks,
  userStats,
  setActiveTab
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `👋 Hello! I am your **AI Career & Learning Coach**.\n\nI continuously evaluate your **${skills.length} technical skills**, **${projects.length} portfolio projects**, and daily tasks stored locally in your AIOS database.\n\nAsk me anything or select a prompt chip below to get instant personalized recommendations!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      badge: 'Local AI Engine'
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "What should I learn today?",
    "Am I ready for a Python interview?",
    "What skill should I improve?",
    "How is my project portfolio looking?"
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsTyping(true);

    // Simulate AI response synthesis speed
    setTimeout(() => {
      const aiMsg = generateAICoachResponse(query, skills, projects, tasks, userStats);
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleActionClick = (actionText: string) => {
    if (actionText.toLowerCase().includes('task')) setActiveTab('tasks');
    else if (actionText.toLowerCase().includes('skill')) setActiveTab('skills');
    else if (actionText.toLowerCase().includes('project')) setActiveTab('projects');
    else if (actionText.toLowerCase().includes('readiness') || actionText.toLowerCase().includes('interview')) setActiveTab('interview');
    else handleSendMessage(actionText);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg ai-gradient-bg text-white flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">AI Career Coach</h1>
          </div>
          <p className="text-slate-500 text-sm mt-1">
            Contextual career & skill advisor evaluating your actual LocalStorage telemetry.
          </p>
        </div>

        <div className="hidden sm:flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-600">
          <Terminal className="w-3.5 h-3.5 text-blue-600" />
          <span>Local Engine • Offline Prepared</span>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[580px]">
        {/* Messages Container */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/40">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 max-w-3xl ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : ''
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-xs font-bold ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white'
                    : 'ai-gradient-bg text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
              </div>

              {/* Message Bubble */}
              <div className="space-y-2 max-w-xl">
                <div
                  className={`p-4 rounded-2xl shadow-xs text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-slate-900 text-white rounded-tr-xs'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs'
                  }`}
                >
                  {/* Badge header for AI */}
                  {msg.badge && (
                    <div className="flex items-center space-x-1.5 mb-2 pb-1.5 border-b border-slate-100 text-[11px] font-bold text-purple-600 uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{msg.badge}</span>
                    </div>
                  )}

                  {/* Message formatted lines */}
                  <div className="space-y-2 whitespace-pre-wrap">
                    {msg.text.split('\n').map((line, i) => {
                      if (line.startsWith('### ')) {
                        return <h4 key={i} className="font-bold text-base text-slate-900 mt-1">{line.replace('### ', '')}</h4>;
                      }
                      if (line.startsWith('- ')) {
                        return <div key={i} className="pl-2 font-medium">{line}</div>;
                      }
                      return <p key={i}>{line}</p>;
                    })}
                  </div>
                </div>

                {/* Optional Action Chips inside AI message */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.actions.map((act, i) => (
                      <button
                        key={i}
                        onClick={() => handleActionClick(act)}
                        className="text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1 rounded-lg transition-colors flex items-center space-x-1"
                      >
                        <span>{act}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Timestamp */}
                <span className="text-[10px] font-medium text-slate-400 block px-1">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl ai-gradient-bg text-white flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-xs flex items-center space-x-1.5 shadow-xs">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-3 bg-slate-100/70 border-t border-slate-200/80 flex items-center space-x-2 overflow-x-auto no-scrollbar">
          <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
          <span className="text-xs font-semibold text-slate-500 shrink-0">Quick Prompts:</span>
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="text-xs font-medium bg-white hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200 shrink-0 shadow-2xs transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-4 bg-white border-t border-slate-200 flex items-center space-x-3"
        >
          <input
            type="text"
            placeholder="Ask your AI Career OS (e.g. What should I learn today?)"
            value={inputQuery}
            onChange={e => setInputQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isTyping}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors flex items-center space-x-2 shrink-0"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
