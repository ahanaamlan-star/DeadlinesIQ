import React, { useState } from "react";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Bot, 
  BarChart3, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Clock, 
  Sparkles,
  Flame
} from "lucide-react";
import { PageId, UserProfile } from "../types";

interface SidebarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  user: UserProfile;
  onLogout: () => void;
}

export default function Sidebar({ currentPage, onNavigate, user, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tasks", label: "Planner & Tasks", icon: CheckSquare },
    { id: "coach", label: "AI Coach Chat", icon: Bot, badge: "Live" },
    { id: "insights", label: "Analytics", icon: BarChart3 },
    { id: "profile", label: "Settings", icon: User },
  ];

  return (
    <>
      {/* Mobile Top Navbar */}
      <div className="lg:hidden w-full h-16 border-b border-white/10 bg-black/80 px-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("dashboard")}>
          <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center">
            <Clock className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="font-display font-bold text-lg text-white">Deadline<span className="text-indigo-400">IQ</span></span>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-300"
          id="btn-mobile-menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Navigation Panel */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 border-r border-white/10 bg-black/40 backdrop-blur-xl px-4 py-6 flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 lg:h-screen
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        {/* Brand Header */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 px-2 cursor-pointer" onClick={() => { onNavigate("dashboard"); setIsOpen(false); }}>
            <div className="p-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)]">
              <Clock className="w-5 h-5 text-indigo-400 animate-pulse-slow" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              Deadline<span className="text-indigo-400">IQ</span>
            </span>
          </div>

          {/* User Streak Pill */}
          <div className="mx-2 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-left">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500 animate-pulse" />
              <div>
                <div className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Active Streak</div>
                <div className="text-xs font-bold text-slate-200">{user.streakDays} Days Solid</div>
              </div>
            </div>
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-bounce" />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1 mt-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id as PageId);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full py-3 px-4 rounded-xl text-sm font-medium flex items-center justify-between transition-all duration-200 cursor-pointer text-left
                    ${isActive 
                      ? "bg-white/10 text-white border-l-2 border-indigo-500 shadow-xl" 
                      : "text-slate-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent"}
                  `}
                  id={`nav-link-${item.id}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? "text-indigo-400" : "text-slate-400"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-500/30 text-[9px] font-bold text-indigo-300 uppercase tracking-wider">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout bottom block */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-4 px-2">
          <div className="flex items-center gap-3 text-left">
            {/* Dynamic initials avatar */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20 border border-white/10 flex-shrink-0">
              {user.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate">{user.name}</div>
              <div className="text-xs text-slate-400 truncate">{user.email}</div>
              <span className="inline-block mt-1 px-1.5 py-0.5 rounded-full bg-white/5 text-[9px] font-semibold text-slate-300 border border-white/10">
                {user.role} Workspace
              </span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all flex items-center gap-2 justify-center cursor-pointer"
            id="btn-sidebar-logout"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
