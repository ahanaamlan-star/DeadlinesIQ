import { Task, AISuggestion, ProductivityDataPoint, UserProfile } from "./types";

export const initialProfile: UserProfile = {
  name: "Ahana Amlan",
  email: "ahana.amlan@gmail.com",
  role: "Professional",
  focusTargetDaily: 120, // 2 hours
  streakDays: 14,
  notificationsEnabled: true,
  smartScheduling: true,
};

export const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Finalize Quarterly Strategic Presentation",
    description: "Align with engineering leaders on resource allocations, milestone completions, and update the financial slide templates.",
    dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0], // Tomorrow
    priority: "high",
    category: "Work",
    completed: false,
    subtasks: [
      { id: "sub-1-1", title: "Verify engineering headcounts and budget lines", completed: true },
      { id: "sub-1-2", title: "Complete design layout of strategic roadmaps", completed: false },
      { id: "sub-1-3", title: "Draft executive summary slide notes", completed: false },
    ],
    estimatedMinutes: 90,
    actualMinutes: 30,
    timeSpentMinutes: 30,
  },
  {
    id: "task-2",
    title: "System Architecture & Security Audit Review",
    description: "Deep dive into compliance checks for Cloud Run APIs and Firestore security rules. Prep for the external validator session.",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 3 days from now
    priority: "high",
    category: "Work",
    completed: false,
    subtasks: [
      { id: "sub-2-1", title: "Verify JWT encryption salts and session timeouts", completed: false },
      { id: "sub-2-2", title: "Check CORS settings in server configurations", completed: false },
    ],
    estimatedMinutes: 120,
    actualMinutes: 0,
    timeSpentMinutes: 0,
  },
  {
    id: "task-3",
    title: "Midterm Advanced Calculus Mastery Study Set",
    description: "Work through integration by parts, Stokes' theorem, and solve past papers under exam conditions.",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 2 days from now
    priority: "medium",
    category: "Study",
    completed: false,
    subtasks: [
      { id: "sub-3-1", title: "Solve practice worksheet 3.4 (Even problems)", completed: true },
      { id: "sub-3-3", title: "Re-derive Gauss-Green boundary formulations", completed: false },
    ],
    estimatedMinutes: 180,
    actualMinutes: 60,
    timeSpentMinutes: 60,
  },
  {
    id: "task-4",
    title: "Execute Deep Breathing Routine & Gym Session",
    description: "45 mins of compound lifts followed by a structured 15-minute box-breathing workflow to reset neurological fatigue.",
    dueDate: new Date().toISOString().split("T")[0], // Today
    priority: "low",
    category: "Personal",
    completed: true,
    subtasks: [
      { id: "sub-4-1", title: "Complete bench presses & squats series", completed: true },
      { id: "sub-4-2", title: "15 minutes box breathing session", completed: true },
    ],
    estimatedMinutes: 60,
    actualMinutes: 65,
    timeSpentMinutes: 65,
  },
  {
    id: "task-5",
    title: "Monthly Budget Reconciliation & Credit Audit",
    description: "Categorize active credit card statements and prepare spreadsheet inputs for tax deductions.",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 5 days from now
    priority: "low",
    category: "Finance",
    completed: false,
    subtasks: [
      { id: "sub-5-1", title: "Export credit statements to CSV", completed: false },
      { id: "sub-5-2", title: "Apply category labels to business lunches", completed: false },
    ],
    estimatedMinutes: 45,
    actualMinutes: 0,
    timeSpentMinutes: 0,
  },
];

export const initialSuggestions: AISuggestion[] = [
  {
    id: "suggest-1",
    type: "danger",
    text: "Quarterly Strategic Presentation is due tomorrow and has 2 incomplete subtasks. Focus on 'Strategic Roadmaps Layout' during your next high-energy peak.",
    action: "Focus Now",
  },
  {
    id: "suggest-2",
    type: "warning",
    text: "Your Calculus midterm study blocks have been slipping. Proactively allocate 90 minutes tomorrow morning to secure your streak.",
    action: "Block Time",
  },
  {
    id: "suggest-3",
    type: "info",
    text: "Productivity analysis suggests your peak creative energy occurs between 9:00 AM and 11:30 AM. Hold off checking emails until after your main sprint.",
    action: "Optimize Calendar",
  },
];

export const initialProductivityData: ProductivityDataPoint[] = [
  { day: "Mon", completed: 4, focusMinutes: 135, efficiency: 78 },
  { day: "Tue", completed: 6, focusMinutes: 180, efficiency: 88 },
  { day: "Wed", completed: 3, focusMinutes: 90, efficiency: 70 },
  { day: "Thu", completed: 7, focusMinutes: 210, efficiency: 92 },
  { day: "Fri", completed: 5, focusMinutes: 150, efficiency: 82 },
  { day: "Sat", completed: 2, focusMinutes: 60, efficiency: 95 },
  { day: "Sun", completed: 3, focusMinutes: 80, efficiency: 85 },
];

export interface ScheduleEvent {
  id: string;
  time: string;
  title: string;
  duration: string;
  category: "Work" | "Study" | "Personal" | "Finance" | "Other";
  isCompleted: boolean;
}

export const initialSchedule: ScheduleEvent[] = [
  {
    id: "sched-1",
    time: "09:00 AM",
    title: "Deep Work: Complete Slide Layouts",
    duration: "90 min",
    category: "Work",
    isCompleted: true,
  },
  {
    id: "sched-2",
    time: "11:30 AM",
    title: "Calculus Formula Prep & Derivations",
    duration: "60 min",
    category: "Study",
    isCompleted: false,
  },
  {
    id: "sched-3",
    time: "02:00 PM",
    title: "Quarterly Sync with Lead Engineers",
    duration: "45 min",
    category: "Work",
    isCompleted: false,
  },
  {
    id: "sched-4",
    time: "04:30 PM",
    title: "Box Breathing & Core Recovery Workout",
    duration: "60 min",
    category: "Personal",
    isCompleted: false,
  },
];
