import { Skill, Project, LearningTask, UserStats } from '../types';

export const INITIAL_SKILLS: Skill[] = [
  {
    id: 's1',
    name: 'Python',
    category: 'Programming Languages',
    progress: 85,
    level: 'Advanced',
    status: 'Mastered'
  },
  {
    id: 's2',
    name: 'Java',
    category: 'Programming Languages',
    progress: 60,
    level: 'Intermediate',
    status: 'Learning'
  },
  {
    id: 's3',
    name: 'SQL',
    category: 'Databases & Querying',
    progress: 75,
    level: 'Intermediate',
    status: 'Mastered'
  },
  {
    id: 's4',
    name: 'Machine Learning',
    category: 'AI & Data Science',
    progress: 65,
    level: 'Intermediate',
    status: 'Learning'
  },
  {
    id: 's5',
    name: 'Generative AI',
    category: 'AI & Data Science',
    progress: 50,
    level: 'Beginner',
    status: 'Learning'
  },
  {
    id: 's6',
    name: 'Flutter',
    category: 'Mobile Development',
    progress: 40,
    level: 'Beginner',
    status: 'Learning'
  },
  {
    id: 's7',
    name: 'JavaScript',
    category: 'Web Development',
    progress: 80,
    level: 'Advanced',
    status: 'Mastered'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'AI Interview Preparation Coach',
    technology: 'Python, React, Generative AI',
    status: 'Completed',
    progress: 100,
    description: 'An interactive AI coach built with Python backend and React frontend that simulates technical interviews and provides real-time feedback.'
  },
  {
    id: 'p2',
    name: 'IT Ticket Priority Prediction System',
    technology: 'Python, Machine Learning, SQL',
    status: 'Completed',
    progress: 100,
    description: 'NLP and classification pipeline predicting IT ticket severity levels and auto-routing them to appropriate support tiers.'
  },
  {
    id: 'p3',
    name: 'WhatsApp Chat Application',
    technology: 'Flutter, Firebase, JavaScript',
    status: 'Completed',
    progress: 100,
    description: 'Cross-platform mobile messaging application featuring real-time socket chat, voice note sharing, and end-to-end encryption.'
  },
  {
    id: 'p4',
    name: 'Food Delivery Application',
    technology: 'Java, React, SQL',
    status: 'In Progress',
    progress: 65,
    description: 'Full-stack food ordering marketplace with dynamic cart management, live driver location updates, and secure payment processing.'
  }
];

export const INITIAL_TASKS: LearningTask[] = [
  {
    id: 't1',
    title: 'Practice Python Data Structures & Algorithmic Complexities',
    category: 'Python',
    completed: true,
    dueDate: 'Today'
  },
  {
    id: 't2',
    title: 'Study Machine Learning Supervised Classification & Loss Functions',
    category: 'Machine Learning',
    completed: true,
    dueDate: 'Today'
  },
  {
    id: 't3',
    title: 'Learn Generative AI Prompting & Retrieval Augmented Generation (RAG)',
    category: 'Generative AI',
    completed: false,
    dueDate: 'Today'
  },
  {
    id: 't4',
    title: 'Practice SQL Window Functions & Indexing Strategies',
    category: 'SQL',
    completed: true,
    dueDate: 'Today'
  },
  {
    id: 't5',
    title: 'Complete 5 Core Technical Interview Mock Questions',
    category: 'Interview Prep',
    completed: false,
    dueDate: 'Today'
  }
];

export const INITIAL_USER_STATS: UserStats = {
  learningStreak: 7,
  lastActiveDate: new Date().toISOString().split('T')[0]
};
