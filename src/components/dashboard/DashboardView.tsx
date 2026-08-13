import React from 'react';
import { Skill, Project, LearningTask, UserStats, TabType } from '../../types';
import { calculateDashboardStats } from '../../utils/storage';
import { 
  TrendingUp, 
  Target, 
  CheckCircle2, 
  Flame, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  BrainCircuit, 
  FolderGit2,
  CheckSquare
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';

interface DashboardViewProps {
  skills: Skill[];
  projects: Project[];
  tasks: LearningTask[];
  userStats: UserStats;
  onToggleTask: (taskId: string) => void;
  setActiveTab: (tab: TabType) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  skills,
  projects,
  tasks,
  userStats,
  onToggleTask,
  setActiveTab
}) => {
  const stats = calculateDashboardStats(skills, projects, tasks, userStats);

  // Mock historical progress data for Recharts area chart
  const historicalData = [
    { day: 'Mon', progress: Math.max(30, stats.overallLearningProgress - 15) },
    { day: 'Tue', progress: Math.max(35, stats.overallLearningProgress - 12) },
    { day: 'Wed', progress: Math.max(42, stats.overallLearningProgress - 9) },
    { day: 'Thu', progress: Math.max(50, stats.overallLearningProgress - 6) },
    { day: 'Fri', progress: Math.max(58, stats.overallLearningProgress - 3) },
    { day: 'Sat', progress: Math.max(62, stats.overallLearningProgress - 1) },
    { day: 'Sun', progress: stats.overallLearningProgress },
  ];

  // Colors for skill bar chart
  const skillColors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#6366f1'];

  return (
    <div className="space-y-6">
      {/* Top Welcome & AI OS Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-32 bottom-0 w-48 h-48 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-medium text-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>AI Career Assistant Online</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back to your Learning OS 🚀
          </h1>
          <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
            Your personal AI engine is actively tracking <strong>{skills.length} technical skills</strong>, <strong>{projects.length} portfolio projects</strong>, and daily interview preparation targets.
          </p>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Learning Progress */}
        <div 
          onClick={() => setActiveTab('skills')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Learning Progress</span>
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900">{stats.overallLearningProgress}%</div>
            <div className="w-full bg-slate-100 rounded-full h-2 mt-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${stats.overallLearningProgress}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">Average across {skills.length} tracked skills</p>
          </div>
        </div>

        {/* Card 2: Interview Readiness */}
        <div 
          onClick={() => setActiveTab('interview')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Interview Readiness</span>
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900">{stats.interviewReadiness}%</div>
            <div className="w-full bg-slate-100 rounded-full h-2 mt-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-purple-500 to-indigo-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${stats.interviewReadiness}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">Evaluated on technical & coding prep</p>
          </div>
        </div>

        {/* Card 3: Projects Completed */}
        <div 
          onClick={() => setActiveTab('projects')}
          className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Projects Completed</span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900">{stats.completedProjectsCount} <span className="text-lg font-medium text-slate-400">/ {stats.totalProjectsCount}</span></div>
            <div className="w-full bg-slate-100 rounded-full h-2 mt-3 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(stats.completedProjectsCount / Math.max(1, stats.totalProjectsCount)) * 100}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">{stats.overallProjectProgress}% total portfolio complete</p>
          </div>
        </div>

        {/* Card 4: Learning Streak */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-amber-300 hover:shadow-md transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Current Streak</span>
            <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900">{stats.learningStreak} <span className="text-lg font-medium text-slate-400">Days</span></div>
            <div className="w-full bg-amber-100 rounded-full h-2 mt-3 overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full w-full" />
            </div>
            <p className="text-xs text-slate-500 mt-2">Active daily learning activity</p>
          </div>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-slate-900 text-base">AI OS Recommendation</span>
              <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-full">Top Priority</span>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Your <strong>Generative AI & Machine Learning</strong> skills are ready for a boost. Complete your pending task on <em>Prompting & RAG</em> today to push your Interview Readiness past <strong>70%</strong>!
            </p>
          </div>
        </div>
        <button 
          onClick={() => setActiveTab('coach')}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm hover:shadow flex items-center space-x-2 shrink-0 transition-colors"
        >
          <span>Ask AI Coach</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Charts & Skills Overview Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Learning Progress Chart */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <h2 className="font-bold text-slate-900 text-base">7-Day Learning Velocity</h2>
            </div>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">Weekly Trend</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none', color: '#fff' }}
                  formatter={(val: number) => [`${val}%`, 'Progress']}
                />
                <Area type="monotone" dataKey="progress" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorProgress)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Skill Mastery Breakdown */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BrainCircuit className="w-5 h-5 text-purple-600" />
              <h2 className="font-bold text-slate-900 text-base">Skills Progress Overview</h2>
            </div>
            <button 
              onClick={() => setActiveTab('skills')} 
              className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center space-x-1"
            >
              <span>View All ({skills.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skills} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} interval={0} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none', color: '#fff' }}
                  formatter={(val: number) => [`${val}%`, 'Mastery']}
                />
                <Bar dataKey="progress" radius={[6, 6, 0, 0]}>
                  {skills.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={skillColors[index % skillColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Projects & Today's Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress Widget */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <FolderGit2 className="w-5 h-5 text-emerald-600" />
              <h2 className="font-bold text-slate-900 text-base">Portfolio Projects</h2>
            </div>
            <button 
              onClick={() => setActiveTab('projects')}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
            >
              <span>Manage Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-sm">{project.name}</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    project.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' :
                    project.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium line-clamp-1">{project.technology}</p>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${project.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-600'}`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">{project.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Tasks Widget */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <CheckSquare className="w-5 h-5 text-blue-600" />
              <h2 className="font-bold text-slate-900 text-base">Today's Learning Tasks</h2>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-slate-500">{stats.completedTasksCount}/{stats.totalTasksCount} Completed</span>
              <button 
                onClick={() => setActiveTab('tasks')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div 
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
                  task.completed 
                    ? 'bg-slate-50/70 border-slate-200 text-slate-400' 
                    : 'bg-white border-slate-200 hover:border-blue-300 text-slate-800 shadow-2xs'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                  task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white'
                }`}>
                  {task.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                    {task.title}
                  </p>
                  <span className="text-[11px] font-semibold text-slate-400">{task.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
