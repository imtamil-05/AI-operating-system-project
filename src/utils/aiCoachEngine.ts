import { Skill, Project, LearningTask, ChatMessage, UserStats } from '../types';
import { calculateInterviewReadiness, calculateDashboardStats } from './storage';

export function generateAICoachResponse(
  question: string,
  skills: Skill[],
  projects: Project[],
  tasks: LearningTask[],
  userStats: UserStats
): ChatMessage {
  const lowerQ = question.toLowerCase().trim();
  const readiness = calculateInterviewReadiness(skills, projects, tasks);
  const stats = calculateDashboardStats(skills, projects, tasks, userStats);

  // Helper date formatter
  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // 1. Prompt: What should I learn today?
  if (lowerQ.includes('what should i learn today') || lowerQ.includes('today\'s plan') || lowerQ.includes('learning plan')) {
    const uncompletedTasks = tasks.filter(t => !t.completed);
    const lowestSkill = [...skills].sort((a, b) => a.progress - b.progress)[0];

    let taskText = '';
    if (uncompletedTasks.length > 0) {
      taskText = `You currently have **${uncompletedTasks.length} pending task(s)** for today:\n` +
        uncompletedTasks.map(t => `- 🎯 **${t.title}** (${t.category})`).join('\n');
    } else {
      taskText = `🎉 Great job! You've finished all your scheduled daily tasks for today.`;
    }

    let skillRec = '';
    if (lowestSkill) {
      skillRec = `\n\n💡 **Focus Area Recommendation:**\nYour skill with the highest growth potential is **${lowestSkill.name}** (currently at **${lowestSkill.progress}%**). Spending 30 minutes practicing ${lowestSkill.name} fundamentals today will boost your Technical Readiness score!`;
    }

    return {
      id: Date.now().toString(),
      sender: 'ai',
      text: `Based on your AIOS telemetry (7-day streak 🔥 & ${stats.overallLearningProgress}% overall progress):\n\n${taskText}${skillRec}`,
      timestamp: timeStr,
      badge: 'AI OS Learning Strategy',
      actions: ['Mark pending tasks completed', 'Start 30m practice session']
    };
  }

  // 2. Prompt: Am I ready for a Python interview? (or Java, SQL, ML, etc.)
  if (lowerQ.includes('python interview') || lowerQ.includes('ready for python')) {
    const pythonSkill = skills.find(s => s.name.toLowerCase() === 'python');
    const pythonProjects = projects.filter(p => p.technology.toLowerCase().includes('python'));

    if (pythonSkill) {
      const isReady = pythonSkill.progress >= 75;
      const statusIcon = isReady ? '🚀 READY' : '⏳ IN PROGRESS';
      
      return {
        id: Date.now().toString(),
        sender: 'ai',
        text: `### Python Interview Evaluation — ${statusIcon}\n\n` +
          `- **Python Skill Mastery:** ${pythonSkill.progress}% (${pythonSkill.level} Level)\n` +
          `- **Related Projects:** ${pythonProjects.length} (${pythonProjects.map(p => p.name).join(', ') || 'None yet'})\n` +
          `- **Coding Readiness Score:** ${readiness.codingReadiness}%\n\n` +
          (isReady 
            ? `✅ **Verdict:** You have a solid grasp of Python! You are well-positioned for entry-level to intermediate Python technical rounds. Be ready to discuss data structures, decorators, list comprehensions, and memory management.`
            : `⚠️ **Verdict:** You're getting close! We recommend increasing your Python progress above 75% by completing 2 more coding challenges on data structures and algorithms.`),
        timestamp: timeStr,
        badge: 'Python Specialist Evaluation',
        actions: ['Practice Python Data Structures', 'Review Mock Python Questions']
      };
    }
  }

  // Generic interview readiness question
  if (lowerQ.includes('ready for an interview') || lowerQ.includes('interview readiness') || lowerQ.includes('am i ready')) {
    return {
      id: Date.now().toString(),
      sender: 'ai',
      text: `### Overall Interview Readiness Assessment: **${readiness.overallReadiness}%**\n\n` +
        `Here is your breakdown across key criteria:\n` +
        `- 🛠️ **Technical Knowledge:** ${readiness.technicalReadiness}%\n` +
        `- 💻 **Coding & Problem Solving:** ${readiness.codingReadiness}%\n` +
        `- 📁 **Project Portfolio:** ${readiness.projectReadiness}%\n` +
        `- 🗣️ **Technical Communication:** ${readiness.communicationReadiness}%\n\n` +
        `**Key Strengths:** ${readiness.strengths.slice(0, 2).join(', ')}\n` +
        `**Target Weak Areas:** ${readiness.weakAreas.slice(0, 2).join(', ')}`,
      timestamp: timeStr,
      badge: 'AI Career Assessment',
      actions: ['View Detailed Interview Readiness', 'Practice Technical Scenarios']
    };
  }

  // 3. Prompt: What skill should I improve?
  if (lowerQ.includes('what skill should i improve') || lowerQ.includes('improve') || lowerQ.includes('weakness')) {
    const sortedSkills = [...skills].sort((a, b) => a.progress - b.progress);
    const lowestTwo = sortedSkills.slice(0, 2);

    const lowestList = lowestTwo.map(s => `- **${s.name}**: ${s.progress}% (${s.level}) — *Status: ${s.status}*`).join('\n');

    return {
      id: Date.now().toString(),
      sender: 'ai',
      text: `### Priority Skill Upgrades Identified:\n\n${lowestList}\n\n` +
        `🎯 **Action Plan:**\n` +
        `Focus on **${lowestTwo[0]?.name}** first. Elevating this skill from ${lowestTwo[0]?.progress}% to 70%+ will yield the highest jump in your overall interview readiness score!`,
      timestamp: timeStr,
      badge: 'Skill Gap Optimizer',
      actions: [`Add Task for ${lowestTwo[0]?.name}`, 'Explore Skill Roadmap']
    };
  }

  // 4. Prompt: Project advice
  if (lowerQ.includes('project') || lowerQ.includes('portfolio') || lowerQ.includes('build')) {
    const inProgressProject = projects.find(p => p.status === 'In Progress');
    const completedCount = projects.filter(p => p.status === 'Completed').length;

    let projText = `You have **${completedCount} completed project(s)** in your portfolio. `;
    if (inProgressProject) {
      projText += `Your current focus project is **'${inProgressProject.name}'** (${inProgressProject.progress}% complete). Completing this project will boost your Project Readiness to 100%!`;
    } else {
      projText += `You have finished all active projects! Consider starting a new Full-Stack or AI application project to demonstrate end-to-end architecture.`;
    }

    return {
      id: Date.now().toString(),
      sender: 'ai',
      text: `### Portfolio & Project Guidance 🚀\n\n${projText}\n\n` +
        `💡 *Recruiter Insight:* Highlighting live interactive demos and clean README documentation on GitHub makes candidate portfolios 3x more engaging for tech hiring managers!`,
      timestamp: timeStr,
      badge: 'Portfolio Advisor',
      actions: ['Go to Projects View', 'Update Project Progress']
    };
  }

  // 5. Default Fallback context-aware response
  return {
    id: Date.now().toString(),
    sender: 'ai',
    text: `### AI Career OS Insight 🤖\n\n` +
      `Thank you for asking! Based on your current profile:\n` +
      `- **Overall Skills Progress:** ${stats.overallLearningProgress}%\n` +
      `- **Active Learning Streak:** ${stats.learningStreak} days\n` +
      `- **Projects Completed:** ${stats.completedProjectsCount} of ${stats.totalProjectsCount}\n\n` +
      `To optimize your career trajectory today, I recommend keeping your daily learning streak active and tackling pending tasks under the **Learning Tasks** section!`,
    timestamp: timeStr,
    badge: 'AIOS Career Assistant',
    actions: ['Check Daily Tasks', 'View Interview Readiness']
  };
}
