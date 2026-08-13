# GEMINI.md — AI Learning & Career OS

## 1. Project Role

You are an expert product designer, UX designer, frontend engineer,
and AI application architect.

Build a modern, professional and beginner-friendly web application
called **AI Learning & Career OS**.

This application is a personal learning and career management system
for students, freshers and developers.

The application should feel like a personal AI operating system,
not a generic admin dashboard.

---

## 2. Main Goal

The application should help users:

1. Track their technical skills.
2. Track their projects.
3. Manage daily learning tasks.
4. Monitor interview readiness.
5. Understand their strengths and weak areas.
6. Get AI-style learning and career recommendations.

---

## 3. Main Sections

Create the following sections:

### Dashboard

Display:

- Overall learning progress
- Learning streak
- Skills progress
- Project progress
- Today's learning tasks
- Interview readiness
- AI recommendation

### Skills

Allow the user to view and manage skills such as:

- Python
- Java
- SQL
- Machine Learning
- Generative AI
- Flutter
- JavaScript

Each skill should have:

- Skill name
- Category
- Progress percentage
- Current level
- Status

### Projects

Display projects with:

- Project name
- Technology
- Status
- Progress
- Description

Use sample projects such as:

- AI Interview Preparation Coach
- IT Ticket Priority Prediction System
- WhatsApp Chat Application
- Food Delivery Application

### Learning Tasks

Allow users to:

- View today's learning tasks
- Mark tasks as completed
- See completion progress

Sample tasks:

- Practice Python
- Study Machine Learning
- Learn Generative AI
- Practice SQL
- Complete interview questions

### Interview Readiness

Display:

- Technical readiness
- Coding readiness
- Communication readiness
- Project readiness
- Overall interview readiness

Also display:

- Strengths
- Weak areas
- Recommended topics

### AI Career Coach

Create an AI-style chat/advice section.

The user should be able to enter questions such as:

"What should I learn today?"

"Am I ready for a Python interview?"

"What skill should I improve?"

Provide useful mock/local AI responses based on the user's
skills, projects and progress.

Do NOT require a real AI API for the first version.

---

## 4. Dashboard Example

The dashboard should contain cards such as:

Learning Progress: 68%

Interview Readiness: 64%

Projects Completed: 3

Current Learning Streak: 7 days

Then show:

- Skills overview
- Learning progress chart
- Project progress
- Today's tasks
- AI recommendation

---

## 5. Design

Use a modern AI-themed professional design.

Visual direction:

- Clean
- Modern
- Minimal
- Professional
- Beginner-friendly
- Responsive

Use:

- Blue and purple as primary accents
- Light background
- White cards
- Subtle shadows
- Rounded corners
- Clear typography
- Progress bars
- Charts
- Icons

Avoid:

- Excessive animations
- Excessive gradients
- Clutter
- Generic admin-dashboard appearance

The application should look like a real modern AI productivity product.

---

## 6. Technology

Use:

- React
- Vite
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

Use React state/hooks for interactions.

Use LocalStorage for persistent local data.

Do not add a backend, authentication or database
in the first version.

Keep the architecture ready for future:

- Gemini API
- Database
- Authentication
- Real AI agents

---

## 7. Data

Use realistic local/mock data.

The application must work immediately after installation.

Do not hard-code calculated dashboard values.

Calculate progress and statistics from the local data where appropriate.

---

## 8. AIOS Agent Responsibilities

Use an agent-based development approach.

### Agent 1 — Planning Agent

Responsibilities:

- Understand requirements.
- Plan application structure.
- Identify required pages/components.
- Plan data models.
- Suggest implementation order.

### Agent 2 — UI/UX Agent

Responsibilities:

- Design the dashboard.
- Create responsive layouts.
- Create cards, charts and navigation.
- Maintain consistent visual design.

### Agent 3 — Development Agent

Responsibilities:

- Implement React components.
- Implement application functionality.
- Implement LocalStorage.
- Connect components and data.
- Implement the AI Career Coach mock logic.

### Agent 4 — QA Agent

Responsibilities:

- Test navigation.
- Test buttons and interactions.
- Check forms.
- Check LocalStorage functionality.
- Check responsive design.
- Check console errors.
- Fix obvious bugs.

---

## 9. Important Development Rules

1. Keep the code clean and beginner-friendly.
2. Use reusable React components.
3. Keep data separate from UI components.
4. Do not create unnecessary features.
5. Do not add a backend.
6. Do not require API keys.
7. Do not claim that mock AI responses are real AI responses.
8. Make all important buttons functional.
9. Make the application responsive.
10. Test the application after implementation.

---

## 10. Future Expansion

The architecture should allow future integration of:

- Google Gemini API
- Real AI Career Coach
- AI learning recommendations
- Multiple AI agents
- User authentication
- Cloud database
- Personal learning history
- Real interview evaluation

Do not implement these advanced features now.

---

## 11. Final User Flow

The application should follow:

Dashboard
↓
Skills / Projects / Learning Tasks
↓
Track Progress
↓
Interview Readiness
↓
AI Career Coach
↓
Personalized Recommendation

---

## 12. Final Requirement

Build a complete working first version of
**AI Learning & Career OS**.

Prioritize:

1. Working functionality
2. Clean UI
3. Simple architecture
4. Responsive design
5. Easy future expansion