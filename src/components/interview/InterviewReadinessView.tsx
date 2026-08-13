import React, { useState } from 'react';
import { Skill, Project, LearningTask } from '../../types';
import { calculateInterviewReadiness } from '../../utils/storage';
import { 
  Target, 
  Code, 
  MessageSquare, 
  FolderGit2, 
  BrainCircuit, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

interface InterviewReadinessViewProps {
  skills: Skill[];
  projects: Project[];
  tasks: LearningTask[];
  onNavigateToCoach: () => void;
}

export const InterviewReadinessView: React.FC<InterviewReadinessViewProps> = ({
  skills,
  projects,
  tasks,
  onNavigateToCoach
}) => {
  const readiness = calculateInterviewReadiness(skills, projects, tasks);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditNotice, setAuditNotice] = useState<string | null>(null);

  const pillars = [
    {
      title: 'Technical Knowledge',
      score: readiness.technicalReadiness,
      desc: 'Mastery of programming languages, SQL, & ML fundamentals',
      icon: <BrainCircuit className="w-5 h-5 text-blue-600" />,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Coding Readiness',
      score: readiness.codingReadiness,
      desc: 'Data structures, algorithm complexity & project implementation',
      icon: <Code className="w-5 h-5 text-purple-600" />,
      color: 'from-purple-500 to-violet-600'
    },
    {
      title: 'Project Portfolio',
      score: readiness.projectReadiness,
      desc: 'Completed production-grade fullstack & AI applications',
      icon: <FolderGit2 className="w-5 h-5 text-emerald-600" />,
      color: 'from-emerald-500 to-teal-600'
    },
    {
      title: 'Communication & Verbal Prep',
      score: readiness.communicationReadiness,
      desc: 'Explaining design choices, trade-offs, and task completion',
      icon: <MessageSquare className="w-5 h-5 text-amber-600" />,
      color: 'from-amber-500 to-orange-600'
    },
  ];

  const handleRunAudit = () => {
    setIsAuditing(true);
    setAuditNotice(null);
    setTimeout(() => {
      setIsAuditing(false);
      setAuditNotice(`AI OS Telemetry audit complete! Your overall interview readiness is recalculated at ${readiness.overallReadiness}%.`);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center space-x-2 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-semibold text-purple-200">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span>AI OS Evaluation Matrix</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Interview Readiness Audit</h1>
          <p className="text-purple-100/90 text-sm leading-relaxed">
            Real-time evaluation based on your tracked technical skills, project portfolio completion, and daily learning task execution.
          </p>
          <div className="flex items-center space-x-3 pt-2">
            <button
              onClick={handleRunAudit}
              disabled={isAuditing}
              className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow flex items-center space-x-2 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isAuditing ? 'animate-spin' : ''}`} />
              <span>{isAuditing ? 'Auditing Telemetry...' : 'Recalculate Readiness'}</span>
            </button>
            <button
              onClick={onNavigateToCoach}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-xl backdrop-blur-md border border-white/20 transition-colors"
            >
              Ask AI Coach For Feedback
            </button>
          </div>
        </div>

        {/* Big Overall Gauge Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center min-w-[220px] shadow-2xl flex flex-col items-center justify-center shrink-0">
          <span className="text-xs uppercase font-bold tracking-widest text-purple-200">Overall Score</span>
          <div className="text-5xl font-black text-white my-2 tracking-tight">
            {readiness.overallReadiness}%
          </div>
          <span className="text-xs text-purple-200 font-medium">
            {readiness.overallReadiness >= 75 ? '🔥 High Readiness' : readiness.overallReadiness >= 60 ? '⚡ Good Progress' : '⏳ Building Foundation'}
          </span>
        </div>
      </div>

      {auditNotice && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{auditNotice}</span>
        </div>
      )}

      {/* 4 Pillars Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pillars.map((pillar, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                {pillar.icon}
              </div>
              <span className="text-2xl font-extrabold text-slate-900">{pillar.score}%</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">{pillar.title}</h3>
              <p className="text-xs text-slate-500 mt-1 leading-snug">{pillar.desc}</p>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`bg-gradient-to-r ${pillar.color} h-full rounded-full transition-all duration-500`}
                style={{ width: `${pillar.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Strengths & Weak Areas Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h2 className="font-bold text-slate-900 text-base">Key Technical Strengths</h2>
          </div>
          <div className="space-y-2.5">
            {readiness.strengths.map((str, idx) => (
              <div key={idx} className="flex items-center space-x-3 p-3 bg-emerald-50/60 rounded-xl border border-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-sm font-semibold text-emerald-950">{str}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weak Areas Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h2 className="font-bold text-slate-900 text-base">Target Growth & Weak Areas</h2>
          </div>
          <div className="space-y-2.5">
            {readiness.weakAreas.map((weak, idx) => (
              <div key={idx} className="flex items-center space-x-3 p-3 bg-amber-50/60 rounded-xl border border-amber-100">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="text-sm font-semibold text-amber-950">{weak}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Topics List */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-purple-600" />
            <h2 className="font-bold text-slate-900 text-base">AI Recommended Topics to Master</h2>
          </div>
          <span className="text-xs font-semibold bg-purple-50 text-purple-700 px-2.5 py-1 rounded-full">
            Actionable Roadmap
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {readiness.recommendedTopics.map((topic, i) => (
            <div key={i} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-3">
              <div className="w-6 h-6 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                {i + 1}
              </div>
              <span className="text-sm font-medium text-slate-800">{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
