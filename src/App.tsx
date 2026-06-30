import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import DashboardView from "./components/DashboardView";
import TasksView from "./components/TasksView";
import CoachView from "./components/CoachView";
import InsightsView from "./components/InsightsView";
import ProfileView from "./components/ProfileView";

import { UserProfile, Task, Message, AISuggestion, ProductivityDataPoint, PageId, SubTask } from "./types";
import { initialProfile, initialTasks, initialSuggestions, initialProductivityData } from "./mockData";

export default function App() {
  // Global Application State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageId>("landing");
  
  const [user, setUser] = useState<UserProfile>(initialProfile);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [messages, setMessages] = useState<Message[]>([]);
  const [suggestions, setSuggestions] = useState<AISuggestion[]>(initialSuggestions);
  const [productivityData, setProductivityData] = useState<ProductivityDataPoint[]>(initialProductivityData);
  
  // Loading & Mode flags
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [loadingCoach, setLoadingCoach] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(true);

  // Fetch AI Suggestions on login or task changes
  const fetchSuggestions = async (currentTasks: Task[]) => {
    setLoadingSuggestions(true);
    try {
      const response = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks: currentTasks }),
      });
      const data = await response.json();
      if (data.suggestions && Array.isArray(data.suggestions)) {
        setSuggestions(data.suggestions);
      }
      if (data.isDemo !== undefined) {
        setIsDemoMode(data.isDemo);
      }
    } catch (err) {
      console.warn("Using offline suggestions:", err);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchSuggestions(tasks);
    }
  }, [isLoggedIn]);

  // Auth Actions
  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    setIsLoggedIn(true);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("landing");
    setMessages([]);
  };

  // Task Management Actions
  const handleAddTask = (newTask: Task) => {
    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    fetchSuggestions(updatedTasks);
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter((t) => t.id !== taskId);
    setTasks(updatedTasks);
    fetchSuggestions(updatedTasks);
  };

  const handleToggleTaskComplete = (taskId: string) => {
    const updatedTasks = tasks.map((t) => {
      if (t.id === taskId) {
        const completedState = !t.completed;
        let timeMinutes = t.timeSpentMinutes || 0;
        if (completedState) {
          // Add default focus minutes on completion
          timeMinutes = t.estimatedMinutes;
        }
        return {
          ...t,
          completed: completedState,
          timeSpentMinutes: timeMinutes,
          actualMinutes: timeMinutes,
        };
      }
      return t;
    });

    setTasks(updatedTasks);
    
    // Simulate updating today's graph stats on completion
    const todayStr = new Date().toLocaleDateString("en-US", { weekday: "short" });
    const updatedGraph = productivityData.map((d) => {
      if (d.day === todayStr) {
        return {
          ...d,
          completed: d.completed + 1,
          focusMinutes: d.focusMinutes + 30,
          efficiency: Math.min(d.efficiency + 4, 100),
        };
      }
      return d;
    });
    setProductivityData(updatedGraph);

    // Increase streak dynamically on completing a task!
    setUser((prev) => ({
      ...prev,
      streakDays: prev.streakDays + 1,
    }));

    fetchSuggestions(updatedTasks);
  };

  const handleToggleSubtaskComplete = (taskId: string, subtaskId: string) => {
    const updatedTasks = tasks.map((t) => {
      if (t.id === taskId) {
        const updatedSubs = t.subtasks.map((s) => 
          s.id === subtaskId ? { ...s, completed: !s.completed } : s
        );
        return { ...t, subtasks: updatedSubs };
      }
      return t;
    });
    setTasks(updatedTasks);
  };

  const handleUpdateSubtasks = (taskId: string, newSubtasks: SubTask[]) => {
    const updatedTasks = tasks.map((t) => 
      t.id === taskId ? { ...t, subtasks: [...t.subtasks, ...newSubtasks] } : t
    );
    setTasks(updatedTasks);
  };

  // AI Chat Action
  const handleSendMessage = async (text: string) => {
    const userMsg: Message = {
      id: "msg-" + Date.now(),
      role: "user",
      text,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoadingCoach(true);

    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await response.json();

      const aiMsg: Message = {
        id: "msg-ai-" + Date.now(),
        role: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      if (data.isDemo !== undefined) {
        setIsDemoMode(data.isDemo);
      }
    } catch (err) {
      console.error("AI Coach communication failure:", err);
    } finally {
      setLoadingCoach(false);
    }
  };

  // Dynamic Suggestion Actions
  const handleTriggerSuggestion = (action: string, suggestId: string) => {
    if (action.includes("Focus Now")) {
      setCurrentPage("dashboard");
    } else if (action.includes("Split Task") || action.includes("Block Time") || action.includes("Planner")) {
      setCurrentPage("tasks");
    } else if (action.includes("Review Insights")) {
      setCurrentPage("insights");
    } else if (action.includes("Optimize") || action.includes("View Schedule") || action.includes("Calendar")) {
      setCurrentPage("dashboard");
    } else {
      // Default to asking the AI coach about this suggestion
      const suggestionText = suggestions.find((s) => s.id === suggestId)?.text || "How do I optimize my momentum?";
      setCurrentPage("coach");
      handleSendMessage(`Can you help me with this suggestion: "${suggestionText}"`);
    }
  };

  const handleUpdateUser = (updatedProfile: UserProfile) => {
    setUser(updatedProfile);
  };

  // Page Routing Switch
  const renderActivePage = () => {
    switch (currentPage) {
      case "dashboard":
        return (
          <DashboardView
            user={user}
            tasks={tasks}
            suggestions={suggestions}
            loadingSuggestions={loadingSuggestions}
            productivityData={productivityData}
            onNavigate={setCurrentPage}
            onToggleTaskComplete={handleToggleTaskComplete}
            onTriggerSuggestion={handleTriggerSuggestion}
          />
        );
      case "tasks":
        return (
          <TasksView
            tasks={tasks}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
            onToggleTaskComplete={handleToggleTaskComplete}
            onToggleSubtaskComplete={handleToggleSubtaskComplete}
            onUpdateSubtasks={handleUpdateSubtasks}
          />
        );
      case "coach":
        return (
          <CoachView
            messages={messages}
            onSendMessage={handleSendMessage}
            loadingCoach={loadingCoach}
            isDemoMode={isDemoMode}
          />
        );
      case "insights":
        return (
          <InsightsView
            user={user}
            tasks={tasks}
            productivityData={productivityData}
          />
        );
      case "profile":
        return (
          <ProfileView
            user={user}
            onUpdateUser={handleUpdateUser}
          />
        );
      default:
        return (
          <DashboardView
            user={user}
            tasks={tasks}
            suggestions={suggestions}
            loadingSuggestions={loadingSuggestions}
            productivityData={productivityData}
            onNavigate={setCurrentPage}
            onToggleTaskComplete={handleToggleTaskComplete}
            onTriggerSuggestion={handleTriggerSuggestion}
          />
        );
    }
  };

  // App Frame Layout
  if (!isLoggedIn) {
    if (currentPage === "landing") {
      return <LandingPage onNavigate={setCurrentPage} />;
    }
    return <LoginPage onLoginSuccess={handleLoginSuccess} onNavigate={setCurrentPage} />;
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#050505] bg-gradient-to-br from-transparent via-slate-950/20 to-indigo-950/10 text-slate-100 overflow-hidden">
      {/* Dynamic Left Sidebar */}
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        user={user} 
        onLogout={handleLogout} 
      />

      {/* Main Screen Content View */}
      <div className="flex-1 flex flex-col min-h-screen lg:h-screen overflow-hidden">
        {renderActivePage()}
      </div>
    </div>
  );
}
