import React, { useState, useEffect } from 'react';
import { TabType, Skill, Project, LearningTask, UserStats } from './types';
import { 
  loadSkills, 
  saveSkills, 
  loadProjects, 
  saveProjects, 
  loadTasks, 
  saveTasks, 
  loadUserStats, 
  saveUserStats, 
  resetToSeedData 
} from './utils/storage';
import { Navbar } from './components/layout/Navbar';
import { DashboardView } from './components/dashboard/DashboardView';
import { SkillsView } from './components/skills/SkillsView';
import { ProjectsView } from './components/projects/ProjectsView';
import { TasksView } from './components/tasks/TasksView';
import { InterviewReadinessView } from './components/interview/InterviewReadinessView';
import { AICareerCoachView } from './components/coach/AICareerCoachView';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  // Core Persistent States
  const [skills, setSkills] = useState<Skill[]>(() => loadSkills());
  const [projects, setProjects] = useState<Project[]>(() => loadProjects());
  const [tasks, setTasks] = useState<LearningTask[]>(() => loadTasks());
  const [userStats, setUserStats] = useState<UserStats>(() => loadUserStats());

  // Save to LocalStorage whenever state updates
  useEffect(() => {
    saveSkills(skills);
  }, [skills]);

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveUserStats(userStats);
  }, [userStats]);

  // Skill Handlers
  const handleAddSkill = (newSkill: Omit<Skill, 'id'>) => {
    const skill: Skill = {
      ...newSkill,
      id: 's_' + Date.now(),
    };
    setSkills(prev => [skill, ...prev]);
  };

  const handleUpdateSkill = (updatedSkill: Skill) => {
    setSkills(prev => prev.map(s => (s.id === updatedSkill.id ? updatedSkill : s)));
  };

  const handleDeleteSkill = (id: string) => {
    setSkills(prev => prev.filter(s => s.id !== id));
  };

  // Project Handlers
  const handleAddProject = (newProj: Omit<Project, 'id'>) => {
    const proj: Project = {
      ...newProj,
      id: 'p_' + Date.now(),
    };
    setProjects(prev => [proj, ...prev]);
  };

  const handleUpdateProject = (updatedProj: Project) => {
    setProjects(prev => prev.map(p => (p.id === updatedProj.id ? updatedProj : p)));
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  // Task Handlers
  const handleToggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = (newTask: Omit<LearningTask, 'id' | 'completed'>) => {
    const task: LearningTask = {
      ...newTask,
      id: 't_' + Date.now(),
      completed: false,
    };
    setTasks(prev => [task, ...prev]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Reset Data Handler
  const handleResetData = () => {
    if (window.confirm('Reset all AIOS local state back to initial default seed data?')) {
      const seeded = resetToSeedData();
      setSkills(seeded.skills);
      setProjects(seeded.projects);
      setTasks(seeded.tasks);
      setUserStats(seeded.stats);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Top Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streak={userStats.learningStreak}
        onResetData={handleResetData}
      />

      {/* Main OS View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            skills={skills}
            projects={projects}
            tasks={tasks}
            userStats={userStats}
            onToggleTask={handleToggleTask}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsView
            skills={skills}
            onAddSkill={handleAddSkill}
            onUpdateSkill={handleUpdateSkill}
            onDeleteSkill={handleDeleteSkill}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsView
            projects={projects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
          />
        )}

        {activeTab === 'tasks' && (
          <TasksView
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewReadinessView
            skills={skills}
            projects={projects}
            tasks={tasks}
            onNavigateToCoach={() => setActiveTab('coach')}
          />
        )}

        {activeTab === 'coach' && (
          <AICareerCoachView
            skills={skills}
            projects={projects}
            tasks={tasks}
            userStats={userStats}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 font-medium">
        AI Learning & Career OS v1.0 • Built with React, Vite, TypeScript & LocalStorage
      </footer>
    </div>
  );
};

export default App;
