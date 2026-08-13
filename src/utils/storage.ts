import { Skill, Project, LearningTask, UserStats, InterviewReadiness } from '../types';
import { INITIAL_SKILLS, INITIAL_PROJECTS, INITIAL_TASKS, INITIAL_USER_STATS } from './initialData';

const KEYS = {
  SKILLS: 'aios_skills',
  PROJECTS: 'aios_projects',
  TASKS: 'aios_tasks',
  STATS: 'aios_user_stats',
};

// Helper to safely load data from LocalStorage or seed defaults
export function loadSkills(): Skill[] {
  try {
    const data = localStorage.getItem(KEYS.SKILLS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading skills from localStorage:', e);
  }
  saveSkills(INITIAL_SKILLS);
  return INITIAL_SKILLS;
}

export function saveSkills(skills: Skill[]): void {
  try {
    localStorage.setItem(KEYS.SKILLS, JSON.stringify(skills));
  } catch (e) {
    console.error('Error saving skills:', e);
  }
}

export function loadProjects(): Project[] {
  try {
    const data = localStorage.getItem(KEYS.PROJECTS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading projects from localStorage:', e);
  }
  saveProjects(INITIAL_PROJECTS);
  return INITIAL_PROJECTS;
}

export function saveProjects(projects: Project[]): void {
  try {
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
  } catch (e) {
    console.error('Error saving projects:', e);
  }
}

export function loadTasks(): LearningTask[] {
  try {
    const data = localStorage.getItem(KEYS.TASKS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading tasks from localStorage:', e);
  }
  saveTasks(INITIAL_TASKS);
  return INITIAL_TASKS;
}

export function saveTasks(tasks: LearningTask[]): void {
  try {
    localStorage.setItem(KEYS.TASKS, JSON.stringify(tasks));
  } catch (e) {
    console.error('Error saving tasks:', e);
  }
}

export function loadUserStats(): UserStats {
  try {
    const data = localStorage.getItem(KEYS.STATS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading user stats:', e);
  }
  saveUserStats(INITIAL_USER_STATS);
  return INITIAL_USER_STATS;
}

export function saveUserStats(stats: UserStats): void {
  try {
    localStorage.setItem(KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Error saving user stats:', e);
  }
}

// Reset all local storage to fresh initial seed state
export function resetToSeedData(): {
  skills: Skill[];
  projects: Project[];
  tasks: LearningTask[];
  stats: UserStats;
} {
  saveSkills(INITIAL_SKILLS);
  saveProjects(INITIAL_PROJECTS);
  saveTasks(INITIAL_TASKS);
  saveUserStats(INITIAL_USER_STATS);
  return {
    skills: INITIAL_SKILLS,
    projects: INITIAL_PROJECTS,
    tasks: INITIAL_TASKS,
    stats: INITIAL_USER_STATS,
  };
}

// Calculated Statistics helper functions
export function calculateDashboardStats(
  skills: Skill[],
  projects: Project[],
  tasks: LearningTask[],
  userStats: UserStats
) {
  // Overall Learning Progress (average skill progress)
  const totalSkillProgress = skills.reduce((acc, s) => acc + s.progress, 0);
  const overallLearningProgress = skills.length > 0 
    ? Math.round(totalSkillProgress / skills.length) 
    : 0;

  // Projects Stats
  const completedProjectsCount = projects.filter(p => p.status === 'Completed').length;
  const totalProjectProgress = projects.reduce((acc, p) => acc + p.progress, 0);
  const overallProjectProgress = projects.length > 0
    ? Math.round(totalProjectProgress / projects.length)
    : 0;

  // Tasks Progress
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const taskCompletionPercentage = tasks.length > 0
    ? Math.round((completedTasksCount / tasks.length) * 100)
    : 0;

  // Calculated Interview Readiness
  const readiness = calculateInterviewReadiness(skills, projects, tasks);

  return {
    overallLearningProgress,
    learningStreak: userStats.learningStreak,
    completedProjectsCount,
    totalProjectsCount: projects.length,
    overallProjectProgress,
    completedTasksCount,
    totalTasksCount: tasks.length,
    taskCompletionPercentage,
    interviewReadiness: readiness.overallReadiness,
    readinessBreakdown: readiness,
  };
}

export function calculateInterviewReadiness(
  skills: Skill[],
  projects: Project[],
  tasks: LearningTask[]
): InterviewReadiness {
  if (skills.length === 0) {
    return {
      technicalReadiness: 0,
      codingReadiness: 0,
      communicationReadiness: 0,
      projectReadiness: 0,
      overallReadiness: 0,
      strengths: [],
      weakAreas: [],
      recommendedTopics: [],
    };
  }

  // 1. Technical Readiness (avg of technical skills)
  const techSkillSum = skills.reduce((acc, s) => acc + s.progress, 0);
  const technicalReadiness = Math.round(techSkillSum / skills.length);

  // 2. Coding Readiness (weighting Python, JS, Java + project avg)
  const coreCodingSkills = skills.filter(s => 
    ['Python', 'Java', 'JavaScript', 'SQL', 'Flutter'].includes(s.name)
  );
  const codingSkillAvg = coreCodingSkills.length > 0
    ? coreCodingSkills.reduce((a, b) => a + b.progress, 0) / coreCodingSkills.length
    : technicalReadiness;
  
  const completedProjectsAvg = projects.length > 0
    ? projects.reduce((a, b) => a + b.progress, 0) / projects.length
    : 50;

  const codingReadiness = Math.round((codingSkillAvg * 0.6) + (completedProjectsAvg * 0.4));

  // 3. Communication Readiness (based on task completion + completed project descriptions presentation)
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const taskFactor = tasks.length > 0 ? (completedTasksCount / tasks.length) * 30 : 20;
  const projectFactor = projects.filter(p => p.status === 'Completed').length * 15;
  const communicationReadiness = Math.min(95, Math.round(50 + taskFactor + projectFactor));

  // 4. Project Readiness (average project completion rate)
  const projectReadiness = projects.length > 0
    ? Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length)
    : 40;

  // 5. Overall Interview Readiness (weighted average)
  const overallReadiness = Math.round(
    (technicalReadiness * 0.35) +
    (codingReadiness * 0.30) +
    (projectReadiness * 0.20) +
    (communicationReadiness * 0.15)
  );

  // Derive Strengths & Weak Areas
  const strengths = skills
    .filter(s => s.progress >= 70 || s.status === 'Mastered')
    .map(s => `${s.name} (${s.progress}%)`);

  const weakAreas = skills
    .filter(s => s.progress < 70)
    .map(s => `${s.name} (${s.progress}%)`);

  // Recommended Topics derived dynamically
  const recommendedTopics: string[] = [];

  const lowSkills = skills.filter(s => s.progress < 65);
  lowSkills.forEach(s => {
    recommendedTopics.push(`Deep dive into ${s.name} core fundamentals`);
  });

  if (projects.some(p => p.status !== 'Completed')) {
    const inProg = projects.find(p => p.status === 'In Progress');
    if (inProg) {
      recommendedTopics.push(`Finish implementation of '${inProg.name}'`);
    }
  }

  if (tasks.some(t => !t.completed)) {
    const pendingTask = tasks.find(t => !t.completed);
    if (pendingTask) {
      recommendedTopics.push(`Complete task: ${pendingTask.title}`);
    }
  }

  // Fallbacks if lists are sparse
  if (strengths.length === 0) strengths.push('Strong dedication to continuous learning');
  if (weakAreas.length === 0) weakAreas.push('Advanced system design concepts');
  if (recommendedTopics.length === 0) recommendedTopics.push('Practice mock coding interviews');

  return {
    technicalReadiness,
    codingReadiness,
    communicationReadiness,
    projectReadiness,
    overallReadiness,
    strengths,
    weakAreas,
    recommendedTopics,
  };
}
