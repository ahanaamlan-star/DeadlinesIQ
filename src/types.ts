export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; // ISO date string (YYYY-MM-DD)
  priority: "low" | "medium" | "high";
  category: "Study" | "Work" | "Personal" | "Finance" | "Other";
  completed: boolean;
  subtasks: SubTask[];
  estimatedMinutes: number;
  actualMinutes: number;
  timeSpentMinutes?: number;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface AISuggestion {
  id: string;
  type: "danger" | "warning" | "success" | "info";
  text: string;
  action: string;
}

export interface ProductivityDataPoint {
  day: string; // e.g., "Mon", "Tue"
  completed: number;
  focusMinutes: number;
  efficiency: number; // 0 to 100
}

export interface UserProfile {
  name: string;
  email: string;
  role: "Student" | "Professional";
  focusTargetDaily: number; // in minutes
  streakDays: number;
  notificationsEnabled: boolean;
  smartScheduling: boolean;
}

export type PageId = "landing" | "login" | "dashboard" | "tasks" | "coach" | "insights" | "profile";
