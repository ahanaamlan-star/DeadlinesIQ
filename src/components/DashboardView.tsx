import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Zap, 
  Bot, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Play, 
  Pause, 
  RotateCcw, 
  Flame, 
  Sparkles, 
  ChevronRight, 
  AlertTriangle,
  FileSpreadsheet,
  Plus
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Task, AISuggestion, ProductivityDataPoint, UserProfile, PageId } from "../types";
import { initialSchedule, ScheduleEvent } from "../mockData";

interface DashboardViewProps {
  user: UserProfile;
  tasks: Task[];
  suggestions: AISuggestion[];
  loadingSuggestions: boolean;
  productivityData: ProductivityDataPoint[];
  onNavigate: (page: PageId) => void;
  onToggleTaskComplete: (taskId: string) => void;
  onTriggerSuggestion: (action: string, suggestId: string) => void;
}

export default function DashboardView({
  user,
  tasks,
  suggestions,
  loadingSuggestions,
  productivityData,
  onNavigate,
  onToggleTaskComplete,
  onTriggerSuggestion,
}: DashboardViewProps) {
  // Focus Timer States
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1500); // 25 mins initial
  const [schedule, setSchedule] = useState<ScheduleEvent[]>(initialSchedule);

  // Derive core stats
  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);
  const highPriorityPending = pendingTasks.filter(t => t.priority === "high");

  // Determine "Today's Focus" task
  const todaysFocusTask = tasks.find(t => !t.completed && t.priority === "high") || tasks.find(t => !t.completed) || null;

  // Compute Momentum Score
  // Base is completed tasks + streak multiplier + daily target ratio
  const completionRate = tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0;
  const streakMultiplier = Math.min(user.streakDays * 2, 30);
  const focusRatio = Math.min((completedTasks.reduce((sum, t) => sum + (t.actualMinutes || 0), 0) / user.focusTargetDaily) * 100, 100);
  const momentumScore = Math.round(Math.min((completionRate * 0.5) + streakMultiplier + (focusRatio * 0.2) + 30, 100));

  // Timer countdown hook
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
      alert("🎉 Focus session completed! Momentum increased.");
      setTimeLeft(1500);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  // Format timer string
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleToggleSchedule = (id: string) => {
    setSchedule(prev => 
      prev.map(item => item.id === id ? { ...item, isCompleted: !item.isCompleted } : item)
    );
  };

  const getUrgencyBadge = (dueDate: string) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    const due = new Date(dueDate);
    due.setHours(0,0,0,0);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return { label: "Overdue", style: "bg-red-500/15 border-red-500/30 text-red-400" };
    if (diffDays === 1) return { label: "Tomorrow", style: "bg-orange-500/15 border-orange-500/30 text-orange-400" };
    if (diffDays <= 3) return { label: `${diffDays} days left`, style: "bg-yellow-500/15 border-yellow-500/30 text-yellow-400" };
    return { label: `${diffDays} days left`, style: "bg-slate-800 border-white/5 text-slate-300" };
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 text-left">
      {/* Top Welcome Title Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl tracking-tight text-white flex items-center gap-2.5">
            Hey {user.name.split(" ")[0]}!
            <motion.span
              animate={{ rotate: [0, 15, -10, 15, 0] }}
              transition={{ repeat: Infinity, duration: 2, repeatDelay: 4 }}
            >
              👋
            </motion.span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Proactive AI analysis indicates no overdue bottlenecks. You're set for optimal focus.
          </p>
        </div>
        
        {/* Date Tag */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl px-4 py-2 w-fit">
          <Calendar className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-slate-300">
            {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
          </span>
        </div>
      </div>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Today's Focus & AI Suggestions (Col Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Bento 1: Today's Focus */}
          <div className="p-6 rounded-3xl glass-panel relative overflow-hidden flex flex-col gap-5 border border-white/10">
            {/* Ambient Background Radial Blur */}
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-indigo-500/10 rounded-full blur-[40px] pointer-events-none" />
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
                <h2 className="font-display font-bold text-lg text-white">Today's Focus</h2>
              </div>
              <span className="text-[10px] font-mono tracking-wider text-indigo-400 font-semibold uppercase">ACTIVE TARGET</span>
            </div>

            {todaysFocusTask ? (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                {/* Task Details */}
                <div className="md:col-span-3 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-indigo-300 uppercase">
                      {todaysFocusTask.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                      todaysFocusTask.priority === "high" ? "bg-red-500/10 border border-red-500/20 text-red-300" : "bg-white/5 text-slate-300 border border-white/10"
                    }`}>
                      {todaysFocusTask.priority} Priority
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-white leading-tight">
                    {todaysFocusTask.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                    {todaysFocusTask.description || "Take proactive action now to clear this priority slide."}
                  </p>

                  {/* Subtask micro checklists */}
                  {todaysFocusTask.subtasks && todaysFocusTask.subtasks.length > 0 && (
                    <div className="mt-2 space-y-1.5 bg-white/5 p-3 rounded-2xl border border-white/10">
                      <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Subtask Progression</div>
                      {todaysFocusTask.subtasks.map((sub) => (
                        <div key={sub.id} className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className={`w-3.5 h-3.5 ${sub.completed ? "text-indigo-400" : "text-slate-600"}`} />
                          <span className={sub.completed ? "line-through text-slate-500" : "text-slate-300"}>{sub.title}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pomodoro Timer Block */}
                <div className="md:col-span-2 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-3">
                  <div className="text-xs font-semibold text-slate-400 tracking-wider uppercase">Focus Timer</div>
                  <div className="font-mono text-3xl font-bold text-white tracking-widest">{formatTime(timeLeft)}</div>
                  
                  {/* Timer Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setTimerActive(!timerActive)}
                      className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-md"
                      id="btn-timer-toggle"
                    >
                      {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => { setTimerActive(false); setTimeLeft(1500); }}
                      className="p-2 rounded-lg bg-slate-850 hover:bg-slate-700 text-slate-300 transition-all border border-white/5"
                      id="btn-timer-reset"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <span className="text-[10px] text-slate-500">25m sprints | 5m breaks</span>
                </div>
              </div>
            ) : (
              <div className="py-8 flex flex-col items-center justify-center gap-2 text-center text-slate-400">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                <p className="font-semibold text-white">All tasks conquered today!</p>
                <p className="text-xs">Select "Planner & Tasks" to schedule more items.</p>
                <button
                  onClick={() => onNavigate("tasks")}
                  className="mt-3 px-4 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/25 text-xs font-bold text-indigo-300 hover:bg-indigo-500/20"
                >
                  Create Task
                </button>
              </div>
            )}
          </div>

          {/* Bento 2: AI Suggestions Panel */}
          <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-indigo-400" />
                <h2 className="font-display font-bold text-lg text-white">AI Suggestions</h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3 text-indigo-400 animate-spin" />
                Gemini Active
              </span>
            </div>

            {loadingSuggestions ? (
              <div className="py-6 flex flex-col items-center justify-center gap-2.5">
                <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs text-slate-400 font-mono">Consulting DeadlineIQ insights...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {suggestions.map((suggest) => {
                  let alertColor = "border-blue-500/20 bg-blue-500/5 text-blue-400";
                  if (suggest.type === "danger") alertColor = "border-red-500/20 bg-red-500/5 text-red-400";
                  if (suggest.type === "warning") alertColor = "border-yellow-500/20 bg-yellow-500/5 text-yellow-400";
                  if (suggest.type === "success") alertColor = "border-emerald-500/20 bg-emerald-500/5 text-emerald-400";
                  
                  return (
                    <div 
                      key={suggest.id} 
                      className={`p-4 rounded-xl border flex flex-col justify-between items-start gap-3 transition-all duration-300 ${alertColor}`}
                    >
                      <div className="flex flex-col gap-1 text-left">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {suggest.type} focus
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed mt-1">
                          {suggest.text}
                        </p>
                      </div>
                      <button
                        onClick={() => onTriggerSuggestion(suggest.action, suggest.id)}
                        className="text-[11px] font-bold text-white hover:underline flex items-center gap-1"
                      >
                        {suggest.action}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Bento 3: Productivity Graph */}
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="font-display font-bold text-lg text-white">Velocity & Focus Minutes</h2>
                <p className="text-xs text-slate-400 mt-0.5">Continuous analysis of focus duration vs completions</p>
              </div>
              <button 
                onClick={() => onNavigate("insights")}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                Expand Chart
              </button>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={productivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "rgba(5, 5, 5, 0.95)", 
                      borderColor: "rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "#fff"
                    }} 
                  />
                  <Area type="monotone" dataKey="focusMinutes" name="Focus Mins" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorFocus)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Right Column: Momentum Score, Upcoming Deadlines, Today's Schedule */}
        <div className="space-y-6">
          
          {/* Bento 4: Momentum Score Ring */}
          <div className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col gap-4 text-center items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
              <div className="absolute -bottom-10 -right-10 w-[120px] h-[120px] bg-purple-500/10 rounded-full blur-2xl" />
            </div>

            <div className="w-full flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Productivity Index</span>
              <span className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                <Flame className="w-4 h-4 text-amber-500" />
                Streak On
              </span>
            </div>

            {/* Circular Ring Graphic */}
            <div className="relative w-36 h-36 flex items-center justify-center mt-2">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="rgba(255,255,255,0.03)"
                  strokeWidth="8"
                  fill="transparent"
                />
                {/* Glowing Highlight Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="url(#momentumGradient)"
                  strokeWidth="8"
                  strokeDasharray={263.8}
                  strokeDashoffset={263.8 - (263.8 * momentumScore) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="momentumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              {/* Score Value Overlay */}
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-white font-display tracking-tight">{momentumScore}</span>
                <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest mt-0.5">Momentum</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed px-2 mt-1">
              Your completing velocity is **high**. Proactive time reserves are holding at **82%** of maximum.
            </p>
          </div>

          {/* Bento 5: Upcoming Deadlines */}
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h2 className="font-display font-bold text-lg text-white">Upcoming Deadlines</h2>
              <button 
                onClick={() => onNavigate("tasks")} 
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                Planner
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {tasks.filter(t => !t.completed).slice(0, 3).map((task) => {
                const urgency = getUrgencyBadge(task.dueDate);
                return (
                  <div 
                    key={task.id} 
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-left hover:bg-white/10 transition-all duration-200"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-semibold text-slate-400 tracking-wider flex items-center gap-1.5 uppercase">
                        <span className={`w-2 h-2 rounded-full ${
                          task.priority === "high" ? "bg-red-500" : task.priority === "medium" ? "bg-yellow-500" : "bg-blue-500"
                        }`} />
                        {task.category}
                      </div>
                      <div className="text-sm font-semibold text-white truncate mt-1">{task.title}</div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border flex-shrink-0 ${urgency.style}`}>
                      {urgency.label}
                    </span>
                  </div>
                );
              })}
              {tasks.filter(t => !t.completed).length === 0 && (
                <div className="text-xs text-slate-500 py-3 text-center">No active deadlines. Great job!</div>
              )}
            </div>
          </div>

          {/* Bento 6: Today's Schedule */}
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h2 className="font-display font-bold text-lg text-white">Today's Schedule</h2>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Blocks</span>
            </div>

            <div className="relative pl-4 space-y-4 border-l border-white/10 text-left">
              {schedule.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Timeline Dot Indicator */}
                  <button
                    onClick={() => handleToggleSchedule(item.id)}
                    className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border transition-all ${
                      item.isCompleted 
                        ? "bg-indigo-500 border-indigo-400 scale-110 shadow-[0_0_8px_rgba(99,102,241,0.6)]" 
                        : "bg-[#050505] border-slate-700 group-hover:border-slate-400"
                    }`}
                    id={`btn-sched-item-${item.id}`}
                  />
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 font-bold">{item.time} ({item.duration})</span>
                      <h4 className={`text-xs font-semibold mt-0.5 ${
                        item.isCompleted ? "line-through text-slate-500" : "text-slate-200"
                      }`}>
                        {item.title}
                      </h4>
                    </div>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold border ${
                      item.category === "Work" ? "bg-blue-500/10 border-blue-500/20 text-blue-400" :
                      item.category === "Study" ? "bg-amber-500/10 border-amber-500/20 text-amber-400" :
                      "bg-purple-500/10 border-purple-500/20 text-purple-400"
                    }`}>
                      {item.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
