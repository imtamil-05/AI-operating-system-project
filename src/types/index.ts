export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type SkillStatus = 'Learning' | 'Mastered' | 'To Learn';

export interface Skill {
  id: string;
  name: string;
  category: string;
  progress: number; // 0 to 100
  level: SkillLevel;
  status: SkillStatus;
}

export type ProjectStatus = 'In Progress' | 'Completed' | 'Planned';

export interface Project {
  id: string;
  name: string;
  technology: string;
  status: ProjectStatus;
  progress: number; // 0 to 100
  description: string;
}

export interface LearningTask {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  dueDate: string;
}

export interface InterviewReadiness {
  technicalReadiness: number;
  codingReadiness: number;
  communicationReadiness: number;
  projectReadiness: number;
  overallReadiness: number;
  strengths: string[];
  weakAreas: string[];
  recommendedTopics: string[];
}

export interface UserStats {
  learningStreak: number;
  lastActiveDate: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  badge?: string;
  actions?: string[];
}

export type TabType = 'dashboard' | 'skills' | 'projects' | 'tasks' | 'interview' | 'coach';
