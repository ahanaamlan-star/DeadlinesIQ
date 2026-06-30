import React from "react";
import { motion } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  Legend
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown,
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Award, 
  Target, 
  Zap, 
  Layers, 
  BookOpen, 
  Compass,
  AlertCircle
} from "lucide-react";
import { Task, ProductivityDataPoint, UserProfile } from "../types";

interface InsightsViewProps {
  user: UserProfile;
  tasks: Task[];
  productivityData: ProductivityDataPoint[];
}

export default function InsightsView({ user, tasks, productivityData }: InsightsViewProps) {
  // Derive stat summaries
  const totalFocusMins = productivityData.reduce((acc, d) => acc + d.focusMinutes, 0);
  const totalCompletions = productivityData.reduce((acc, d) => acc + d.completed, 0);
  const avgEfficiency = Math.round(productivityData.reduce((acc, d) => acc + d.efficiency, 0) / productivityData.length);

  // Derive workloads by category
  const categories = ["Work", "Study", "Personal", "Finance", "Other"];
  const categoryStats = categories.map((cat) => {
    const catTasks = tasks.filter((t) => t.category === cat);
    const completed = catTasks.filter((t) => t.completed).length;
    return {
      name: cat,
      total: catTasks.length,
      completed,
      ratio: catTasks.length > 0 ? Math.round((completed / catTasks.length) * 100) : 0,
    };
  });

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 text-left">
      
      {/* Page Header */}
      <div>
        <h1 className="font-display font-extrabold text-3xl tracking-tight text-white flex items-center gap-2">
          Velocity Analytics
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Historical productivity index, energy outputs, and AI strategic feedback.
        </p>
      </div>

      {/* Grid 1: Numerical Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Focus Time</span>
            <h3 className="text-2xl font-bold text-white mt-1">{totalFocusMins} Mins</h3>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5 mt-0.5">
              <TrendingUp className="w-3 h-3" /> +14% vs last week
            </span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/25 text-purple-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Completions</span>
            <h3 className="text-2xl font-bold text-white mt-1">{totalCompletions} Tasks</h3>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5 mt-0.5">
              <TrendingUp className="w-3 h-3" /> +8% vs last week
            </span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-400">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Avg. Efficiency</span>
            <h3 className="text-2xl font-bold text-white mt-1">{avgEfficiency}%</h3>
            <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-0.5 mt-0.5">
              Stable Focus Window
            </span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-500">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Streak Index</span>
            <h3 className="text-2xl font-bold text-white mt-1">{user.streakDays} Days</h3>
            <span className="text-[10px] text-amber-400 font-bold flex items-center gap-0.5 mt-0.5">
              <Zap className="w-3 h-3 animate-pulse" /> Top 5% of Users
            </span>
          </div>
        </div>

      </div>

      {/* Grid 2: Charts and Workload summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Card 1: Focus duration trends (Col Span 2) */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white/5 border border-white/10">
          <div className="mb-6 text-left">
            <h2 className="font-display font-bold text-lg text-white">Focus Duration Velocity</h2>
            <p className="text-xs text-slate-400 mt-0.5">Time logged on focused sprints over the last 7 days</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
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
                <Area type="monotone" dataKey="focusMinutes" name="Minutes" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#focusGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Workload by Categories Breakdown */}
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col justify-between">
          <div className="text-left">
            <h2 className="font-display font-bold text-lg text-white">Workload Categories</h2>
            <p className="text-xs text-slate-400 mt-0.5">Task completions grouped by workspace categories</p>
          </div>

          <div className="space-y-4 my-6">
            {categoryStats.map((item) => (
              <div key={item.name} className="space-y-1.5 text-left">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${
                      item.name === "Work" ? "bg-blue-500" :
                      item.name === "Study" ? "bg-amber-500" :
                      item.name === "Personal" ? "bg-green-500" : "bg-purple-500"
                    }`} />
                    {item.name} ({item.total})
                  </span>
                  <span className="font-mono text-slate-400">{item.ratio}% Complete</span>
                </div>
                <div className="w-full bg-[#050505] h-2 rounded-full border border-white/10 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      item.name === "Work" ? "bg-blue-500" :
                      item.name === "Study" ? "bg-amber-500" :
                      item.name === "Personal" ? "bg-green-500" : "bg-purple-500"
                    }`}
                    style={{ width: `${item.ratio}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono text-center">
            PROACTIVE ALLOCATIONS
          </div>
        </div>

      </div>

      {/* Grid 3: Daily completions & AI Assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Card 2: Bar chart for daily completed tasks */}
        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
          <div className="mb-6 text-left">
            <h2 className="font-display font-bold text-lg text-white">Daily Task Completion Velocity</h2>
            <p className="text-xs text-slate-400 mt-0.5">Tasks archived by day</p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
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
                <Bar dataKey="completed" name="Completed" fill="#a855f7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Productivity Review Assessment */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-white/10 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-indigo-500/5 rounded-full blur-[40px] pointer-events-none" />
          
          <div className="text-left space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h2 className="font-display font-bold text-lg text-white">AI Executive Review</h2>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase text-indigo-400 tracking-wider">DeadlineIQ Brain</span>
            </div>

            <div className="space-y-3.5">
              <p className="text-sm text-slate-200 leading-relaxed">
                Analysis of the last 7 days indicates **exceptional cognitive endurance** with a stable focus yield of **{avgEfficiency}%**. Your completed velocity peaked on **Thursday (7 tasks)** immediately following a 210-minute focus investment.
              </p>

              {/* Bullet analysis segments */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex gap-2.5">
                  <BookOpen className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-200">Study Habit Peak</span>
                    <p className="text-slate-400 mt-0.5">Math/Calculus derivations are most stable in morning blocks.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex gap-2.5">
                  <Compass className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-200">Time-Buffer Yield</span>
                    <p className="text-slate-400 mt-0.5">By completing 1 task 48 hrs early, you saved 4.5 hours of panic.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-between items-center border-t border-white/5 mt-4 text-[10px] text-slate-500 font-mono">
            <span>METRIC VERSION: 2.1.0</span>
            <span>MODEL COMPLIANCE: STABLE</span>
          </div>
        </div>

      </div>

    </div>
  );
}
