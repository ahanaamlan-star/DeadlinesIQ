import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Calendar, 
  AlertTriangle, 
  Tag, 
  CheckSquare, 
  Square, 
  Trash2, 
  Sparkles, 
  Bot, 
  Timer, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Clock,
  Briefcase,
  Layers
} from "lucide-react";
import { Task, SubTask, PageId } from "../types";

interface TasksViewProps {
  tasks: Task[];
  onAddTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleTaskComplete: (taskId: string) => void;
  onToggleSubtaskComplete: (taskId: string, subtaskId: string) => void;
  onUpdateSubtasks: (taskId: string, subtasks: SubTask[]) => void;
}

export default function TasksView({
  tasks,
  onAddTask,
  onDeleteTask,
  onToggleTaskComplete,
  onToggleSubtaskComplete,
  onUpdateSubtasks,
}: TasksViewProps) {
  // Navigation & Filtering State
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "completed">("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  // New Task Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [category, setCategory] = useState<"Study" | "Work" | "Personal" | "Finance" | "Other">("Work");
  const [estimatedMinutes, setEstimatedMinutes] = useState(60);

  // AI Generating States
  const [generatingSubtaskId, setGeneratingSubtaskId] = useState<string | null>(null);

  // Filter computation
  const filteredTasks = tasks.filter((task) => {
    const matchStatus = 
      filterStatus === "all" ? true :
      filterStatus === "active" ? !task.completed : task.completed;
    const matchCategory = filterCategory === "all" ? true : task.category === filterCategory;
    const matchPriority = filterPriority === "all" ? true : task.priority === filterPriority;
    return matchStatus && matchCategory && matchPriority;
  });

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    const newTask: Task = {
      id: "task-" + Date.now(),
      title,
      description,
      dueDate,
      priority,
      category,
      completed: false,
      subtasks: [],
      estimatedMinutes: Number(estimatedMinutes),
      actualMinutes: 0,
      timeSpentMinutes: 0,
    };

    onAddTask(newTask);
    
    // Reset Form
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("medium");
    setCategory("Work");
    setEstimatedMinutes(60);
    setIsFormOpen(false);
  };

  const handleGenerateAISubtasks = async (task: Task) => {
    setGeneratingSubtaskId(task.id);
    try {
      const response = await fetch("/api/subtasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task.title, description: task.description }),
      });
      const data = await response.json();
      
      if (data.subtasks && Array.isArray(data.subtasks)) {
        const createdSubtasks: SubTask[] = data.subtasks.map((name: string, index: number) => ({
          id: `ai-sub-${task.id}-${index}-${Date.now()}`,
          title: name,
          completed: false,
        }));
        onUpdateSubtasks(task.id, createdSubtasks);
      }
    } catch (err) {
      console.error("AI Subtasks compilation error: ", err);
    } finally {
      setGeneratingSubtaskId(null);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 text-left">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl tracking-tight text-white flex items-center gap-2">
            Planner & Workspace
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Build and monitor deadlines. Use AI breakdown parameters to divide targets.
          </p>
        </div>

        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="px-5 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/25 border border-white/10 transition-all flex items-center gap-2 cursor-pointer"
          id="btn-add-task-drawer"
        >
          <Plus className="w-4 h-4" />
          Add Priority Task
        </button>
      </div>

      {/* New Task Drawer/Form Block */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form 
              onSubmit={handleCreateTask} 
              className="p-6 rounded-3xl glass-panel border border-white/10 space-y-4 shadow-2xl text-left"
            >
              <div className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" /> Specify Task Parameters
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Task Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Draft calculus formula paper"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Due Date */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Due Date</label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase">Description (Context helps AI generate detailed subtasks)</label>
                <textarea
                  placeholder="Slide details, sources, references, topics, files, or audit details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 h-20 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Category */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Category</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Work">💼 Work</option>
                    <option value="Study">🎓 Study</option>
                    <option value="Personal">🏡 Personal</option>
                    <option value="Finance">💵 Finance</option>
                    <option value="Other">📁 Other</option>
                  </select>
                </div>

                {/* Priority */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Priority Level</label>
                  <select
                    value={priority}
                    onChange={(e: any) => setPriority(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="high">🔴 High</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="low">🟢 Low</option>
                  </select>
                </div>

                {/* Time Estimation */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-semibold uppercase">Est. Minutes</label>
                  <input
                    type="number"
                    value={estimatedMinutes}
                    onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Buttons */}
                <div className="flex items-end gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2.5 text-sm font-semibold border border-white/10 shadow-lg shadow-indigo-600/10 cursor-pointer"
                  >
                    Save Task
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-400 bg-white/5 border border-white/10 hover:bg-white/10"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter and Tab Options */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status Filters */}
        <div className="flex bg-black/40 p-1 rounded-xl border border-white/10 w-fit">
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
              filterStatus === "all" ? "bg-white/10 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All Tasks ({tasks.length})
          </button>
          <button
            onClick={() => setFilterStatus("active")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
              filterStatus === "active" ? "bg-white/10 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Active ({tasks.filter((t) => !t.completed).length})
          </button>
          <button
            onClick={() => setFilterStatus("completed")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
              filterStatus === "completed" ? "bg-white/10 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Completed ({tasks.filter((t) => t.completed).length})
          </button>
        </div>

        {/* Dropdown filters */}
        <div className="flex gap-2">
          {/* Category Dropdown */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-black/60 border border-white/10 text-xs text-slate-300 font-semibold px-3 py-1.5 rounded-lg focus:outline-none"
          >
            <option value="all">📁 All Categories</option>
            <option value="Work">💼 Work</option>
            <option value="Study">🎓 Study</option>
            <option value="Personal">🏡 Personal</option>
            <option value="Finance">💵 Finance</option>
            <option value="Other">📁 Other</option>
          </select>

          {/* Priority Dropdown */}
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-black/60 border border-white/10 text-xs text-slate-300 font-semibold px-3 py-1.5 rounded-lg focus:outline-none"
          >
            <option value="all">⚡ All Priorities</option>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
        </div>
      </div>

      {/* Main Task List */}
      <div className="flex flex-col gap-4">
        {filteredTasks.map((task) => {
          const isExpanded = expandedTaskId === task.id;
          const completedSubCount = task.subtasks.filter(s => s.completed).length;
          const totalSubCount = task.subtasks.length;
          const progressPercentage = totalSubCount > 0 ? Math.round((completedSubCount / totalSubCount) * 100) : 0;

          return (
            <div 
              key={task.id} 
              className={`rounded-3xl border transition-all duration-300 ${
                task.completed 
                  ? "bg-white/3 border-white/5 opacity-60" 
                  : "bg-white/5 border border-white/10 hover:border-indigo-500/40 hover:shadow-xl"
              }`}
            >
              {/* Main Task Card Row */}
              <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Left Side: Checkbox, Title & Metadata */}
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <button
                    onClick={() => onToggleTaskComplete(task.id)}
                    className="mt-1 flex-shrink-0"
                    id={`btn-toggle-task-${task.id}`}
                  >
                    {task.completed ? (
                      <div className="p-1 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/40">
                        <Check className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-lg border-2 border-slate-700 hover:border-indigo-400 transition-all" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1 text-left">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-black/60 border border-white/10 text-slate-400">
                        {task.category}
                      </span>
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        task.priority === "high" ? "bg-red-500/15 text-red-400 border border-red-500/20" :
                        task.priority === "medium" ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20" :
                        "bg-green-500/15 text-green-400 border border-green-500/20"
                      }`}>
                        {task.priority} Priority
                      </span>
                    </div>

                    <h3 className={`font-display font-semibold text-lg text-white mt-1.5 ${
                      task.completed ? "line-through text-slate-500" : ""
                    }`}>
                      {task.title}
                    </h3>

                    <p className="text-sm text-slate-400 mt-1 max-w-2xl line-clamp-2">
                      {task.description || "No context specified. Use AI suggestions to add structures."}
                    </p>
                  </div>
                </div>

                {/* Right Side: Due Date, Estimations, Expand Controls */}
                <div className="flex items-center justify-between md:justify-end gap-6 flex-wrap md:flex-nowrap border-t border-white/5 md:border-t-0 pt-3 md:pt-0">
                  
                  {/* Stats columns */}
                  <div className="flex gap-4">
                    <div className="text-left">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> Due Date
                      </div>
                      <div className="text-xs font-bold text-slate-300 mt-0.5">
                        {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                    </div>

                    <div className="text-left">
                      <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Duration
                      </div>
                      <div className="text-xs font-bold text-slate-300 mt-0.5">{task.estimatedMinutes} Mins</div>
                    </div>
                  </div>

                  {/* Expand and Delete */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                      className="p-2 rounded-xl bg-black/60 hover:bg-white/10 text-slate-300 border border-white/10 flex items-center gap-1 text-xs font-semibold cursor-pointer"
                      id={`btn-expand-task-${task.id}`}
                    >
                      {totalSubCount > 0 ? (
                        <span className="text-indigo-400">{progressPercentage}%</span>
                      ) : (
                        <span>Structure</span>
                      )}
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition-colors cursor-pointer"
                      id={`btn-delete-task-${task.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>

              {/* Expanding Section: Subtasks & AI Tools */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden border-t border-white/10 bg-black/20 p-5 rounded-b-3xl text-left"
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                      <div>
                        <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                          <CheckSquare className="w-4 h-4 text-indigo-400" /> Progression Subtasks ({completedSubCount}/{totalSubCount})
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">Divide deadlines into low-resistance micro achievements.</p>
                      </div>

                      {/* AI Subtasks Trigger Button */}
                      <button
                        onClick={() => handleGenerateAISubtasks(task)}
                        disabled={generatingSubtaskId === task.id || task.completed}
                        className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border shadow-md transition-all duration-300 cursor-pointer ${
                          task.completed 
                            ? "opacity-50 pointer-events-none" 
                            : "bg-indigo-500/15 text-indigo-200 border-indigo-500/30 hover:bg-indigo-500/25"
                        }`}
                        id={`btn-ai-breakdown-${task.id}`}
                      >
                        {generatingSubtaskId === task.id ? (
                          <>
                            <div className="w-3.5 h-3.5 border border-indigo-400 border-t-transparent rounded-full animate-spin" />
                            Analyzing task via Gemini...
                          </>
                        ) : (
                          <>
                            <Bot className="w-4 h-4" />
                            AI-Auto Breakdown
                          </>
                        )}
                      </button>
                    </div>

                    {/* Progress Bar */}
                    {totalSubCount > 0 && (
                      <div className="w-full bg-slate-900 h-2 rounded-full mb-4 overflow-hidden border border-white/5">
                        <div 
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-500" 
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                    )}

                    {/* Subtask list */}
                    <div className="space-y-2">
                      {task.subtasks.map((sub) => (
                        <div 
                          key={sub.id} 
                          className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => onToggleSubtaskComplete(task.id, sub.id)}
                              className="text-slate-500 hover:text-indigo-400 transition-colors"
                            >
                              {sub.completed ? (
                                <CheckSquare className="w-4 h-4 text-indigo-400" />
                              ) : (
                                <Square className="w-4 h-4" />
                              )}
                            </button>
                            <span className={`text-xs ${
                              sub.completed ? "line-through text-slate-500" : "text-slate-200"
                            }`}>
                              {sub.title}
                            </span>
                          </div>
                        </div>
                      ))}

                      {totalSubCount === 0 && (
                        <div className="text-center py-6 border border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center gap-1 text-slate-500 text-xs">
                          <Bot className="w-7 h-7 text-slate-600 mb-1" />
                          <span>No structural subtasks scheduled.</span>
                          <span>Click <strong className="text-indigo-400">AI-Auto Breakdown</strong> to let Gemini build a 4-step preparation protocol.</span>
                        </div>
                      )}
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {filteredTasks.length === 0 && (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-400">
            <CheckSquare className="w-12 h-12 text-slate-600 mb-2" />
            <h3 className="font-semibold text-white">No tasks matched your criteria</h3>
            <p className="text-xs">Try clearing your filters or create a new priority task to start tracking.</p>
          </div>
        )}
      </div>

    </div>
  );
}
