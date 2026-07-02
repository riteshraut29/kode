// Static mock data for the Career Companion MVP (Phase 1 - UI only).
// No AI, no database. These objects drive every screen.

export type OpportunityType = "Internship" | "Job" | "Freelance";

export interface Opportunity {
  id: string;
  title: string;
  company: string;
  type: OpportunityType;
  location: string;
  pay: string;
  matchScore: number;
  requiredSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  explanation: string;
}

export const student = {
  name: "Aarav Sharma",
  college: "VIT Pune",
  year: "3rd Year",
  field: "Computer Science",
  goal: "Frontend Developer Internship",
  careerReadiness: 72,
  strongSkills: ["React", "JavaScript", "CSS", "Git", "HTML"],
  weakAreas: ["API integration", "Testing", "Deployment"],
  bestFitRole: "Frontend Developer Intern",
  suitableRoles: [
    "Frontend Developer Intern",
    "React Developer (Freelance)",
    "UI Engineer Trainee",
  ],
  projects: [
    {
      name: "Personal Portfolio",
      summary: "Responsive portfolio built with React and CSS grid.",
    },
    {
      name: "Todo App",
      summary: "State-managed todo app with local storage persistence.",
    },
  ],
  gapAnalysis:
    "Strong on UI fundamentals. To reach interview-ready for frontend internships, close the gap on API integration and add one project that consumes a real REST API with tests.",
};

export const opportunities: Opportunity[] = [
  {
    id: "novalearn-frontend-intern",
    title: "Frontend Developer Intern",
    company: "NovaLearn",
    type: "Internship",
    location: "Remote",
    pay: "Rs 18k/month",
    matchScore: 82,
    requiredSkills: ["React", "JavaScript", "CSS", "Git", "API integration"],
    matchingSkills: ["React", "JavaScript", "CSS", "Git"],
    missingSkills: ["API integration", "Testing basics"],
    difficulty: "Beginner",
    explanation:
      "Your React and CSS foundation matches this role closely. The main gap is API integration, which you can close with a short focused project.",
  },
  {
    id: "finedge-data-analyst",
    title: "Data Analyst Trainee",
    company: "FinEdge Labs",
    type: "Job",
    location: "Bengaluru",
    pay: "Rs 4.8 LPA",
    matchScore: 74,
    requiredSkills: ["SQL", "Excel", "Python", "Statistics"],
    matchingSkills: ["JavaScript", "Git"],
    missingSkills: ["SQL", "Python", "Statistics"],
    difficulty: "Intermediate",
    explanation:
      "A stretch role. Your programming basics transfer, but you would need to build data-specific skills before applying confidently.",
  },
  {
    id: "upwork-landing-page",
    title: "Landing Page Builder",
    company: "Upwork Client",
    type: "Freelance",
    location: "Remote",
    pay: "Rs 12k fixed",
    matchScore: 88,
    requiredSkills: ["HTML", "CSS", "JavaScript", "Responsive design"],
    matchingSkills: ["HTML", "CSS", "JavaScript"],
    missingSkills: ["Responsive design polish"],
    difficulty: "Beginner",
    explanation:
      "Your strongest match. This gig maps almost entirely to skills you already have and is a fast way to earn and build proof of work.",
  },
];

export const dashboard = {
  profileScore: 72,
  matchedOpportunities: opportunities.length,
  latestResumeScore: 86,
  mockInterviewScore: 68,
  activeCourse: "7-Day Prep: Frontend Developer Internship",
  bestNextAction: "Close the API integration gap before applying to NovaLearn.",
  savedOpportunities: ["Frontend Developer Intern", "Landing Page Builder"],
};

export const resume = {
  atsScoreBefore: 61,
  atsScoreAfter: 86,
  keywordsAdded: ["API integration", "REST", "Component testing", "Responsive UI"],
  editsMade: [
    "Rewrote project bullets to lead with impact and metrics.",
    "Added a Skills section aligned to the NovaLearn job keywords.",
    "Tightened the summary to target a Frontend Developer Intern role.",
  ],
  preview: `AARAV SHARMA
Frontend Developer Intern | VIT Pune, 3rd Year CS

SUMMARY
Frontend-focused CS student with hands-on React experience, seeking a
Frontend Developer Internship. Comfortable building responsive, component
based UIs and shipping to production.

SKILLS
React, JavaScript, CSS, HTML, Git, Responsive Design, REST API integration

PROJECTS
Personal Portfolio - Built a responsive portfolio in React with CSS grid;
improved mobile layout scores through semantic, accessible markup.
Todo App - Implemented state management and local-storage persistence;
structured components for reuse and testability.`,
};

export const course = {
  title: "7-Day Prep Course for Frontend Developer Internship",
  duration: "7 Days",
  progress: 40,
  phases: [
    {
      name: "Phase 1: Close the API gap",
      items: [
        "Video: Fetch & async/await in React",
        "Reading: REST API basics",
        "Exercise: Consume a public API and render results",
      ],
    },
    {
      name: "Phase 2: Build a proof project",
      items: [
        "Task: Build a weather widget using a real API",
        "Task: Add loading and error states",
        "Mini project: Deploy the widget publicly",
      ],
    },
    {
      name: "Phase 3: Practice interview and apply",
      items: [
        "Practice: 5 role-specific interview questions",
        "Task: Polish resume with new project",
        "Task: Apply to NovaLearn",
      ],
    },
  ],
};

export const interview = {
  role: "Frontend Developer Intern",
  question:
    "How would you fetch data from a REST API in a React component and handle loading and error states?",
  sampleAnswer:
    "I'd fetch inside a useEffect on mount, store data, loading, and error in state...",
  score: 68,
  strengths: [
    "Clear mention of useEffect and state.",
    "Correctly identified loading and error handling.",
  ],
  weaknesses: [
    "Did not mention cleanup / cancellation.",
    "No mention of where API keys or errors are surfaced to the user.",
  ],
  improvedAnswer:
    "In a React component I'd call the API inside a useEffect that runs on mount. I'd track three pieces of state: data, isLoading, and error. Before fetching I set isLoading true; on success I store the data; on failure I store the error message and show a friendly UI. I'd also handle cleanup by ignoring the response if the component unmounts, and extract the fetch into a custom hook so it's reusable and testable.",
};

export const progress = {
  applicationReadiness: 74,
  applicationsTracked: 3,
  prepStreakDays: 5,
  completedModules: 4,
  totalModules: 9,
  mockInterviewScore: 68,
};
