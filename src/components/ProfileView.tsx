import React, { useState } from "react";
import { 
  User, 
  Mail, 
  Settings, 
  ShieldCheck, 
  Award, 
  ChevronRight,
  Flame,
  Check,
  Sparkles
} from "lucide-react";
import { UserProfile } from "../types";

interface ProfileViewProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

export default function ProfileView({ user, onUpdateUser }: ProfileViewProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [role, setRole] = useState<"Student" | "Professional">(user.role);
  const [focusTargetDaily, setFocusTargetDaily] = useState(user.focusTargetDaily);
  const [notificationsEnabled, setNotificationsEnabled] = useState(user.notificationsEnabled);
  const [smartScheduling, setSmartScheduling] = useState(user.smartScheduling);
  
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name,
      email,
      role,
      focusTargetDaily,
      notificationsEnabled,
      smartScheduling,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 text-left max-w-4xl mx-auto">
      
      {/* Page Header */}
      <div>
        <h1 className="font-display font-extrabold text-3xl tracking-tight text-white flex items-center gap-2">
          Workspace Settings
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Customize your focus targets, manage integration modules, and update user settings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Streak and Summary */}
        <div className="space-y-6">
          {/* Avatar and Streak badge Card */}
          <div className="p-6 rounded-3xl glass-panel border border-white/10 flex flex-col items-center text-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-3xl font-extrabold text-white border-2 border-white/10 shadow-lg shadow-indigo-600/10">
              {user.name.split(" ").map(n => n[0]).join("")}
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-bold text-xl text-white">{user.name}</h3>
              <p className="text-xs text-slate-400 font-mono">{user.email}</p>
            </div>

            <span className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-bold text-indigo-300 uppercase tracking-widest">
              {user.role} workspace
            </span>

            {/* Streak metrics block */}
            <div className="w-full mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-left">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                  <Flame className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Streak Count</div>
                  <div className="text-sm font-bold text-slate-200">{user.streakDays} Days Solid</div>
                </div>
              </div>
              <Award className="w-5 h-5 text-indigo-400" />
            </div>
          </div>

          {/* Quick info specs */}
          <div className="p-5 rounded-3xl bg-white/5 border border-white/10 space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Compliances
            </h4>
            <div className="text-xs text-slate-400 space-y-2 leading-relaxed">
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>Data Location:</span>
                <span className="font-mono text-slate-300">Local Browser Cache</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>AI Grounding:</span>
                <span className="font-mono text-slate-300">Gemini 3.5-Flash</span>
              </div>
              <div className="flex justify-between">
                <span>Interface State:</span>
                <span className="font-mono text-emerald-400">PROD-ONLINE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Settings Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSave} className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                <Settings className="w-5 h-5 text-indigo-400" /> Account Preferences
              </div>
              
              {saveSuccess && (
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 animate-pulse">
                  <Check className="w-3.5 h-3.5" /> Workspace Saved!
                </span>
              )}
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase">Workspace Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase">Email Contact</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Persona and Target slider */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-slate-400 font-semibold uppercase">Workspace Persona</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole("Professional")}
                    className={`py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${
                      role === "Professional"
                        ? "bg-indigo-500/15 border-indigo-500 text-indigo-300 shadow-md"
                        : "bg-black/60 border-white/10 text-slate-500 hover:bg-white/10"
                    }`}
                  >
                    💼 Professional
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("Student")}
                    className={`py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${
                      role === "Student"
                        ? "bg-indigo-500/15 border-indigo-500 text-indigo-300 shadow-md"
                        : "bg-black/60 border-white/10 text-slate-500 hover:bg-white/10"
                    }`}
                  >
                    🎓 Student
                  </button>
                </div>
              </div>

              {/* Slider for Daily target focus */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="text-slate-400 font-semibold uppercase">Daily Focus Target</label>
                  <span className="font-mono font-bold text-indigo-400">{focusTargetDaily} Minutes</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="300"
                  step="15"
                  value={focusTargetDaily}
                  onChange={(e) => setFocusTargetDaily(Number(e.target.value))}
                  className="w-full accent-indigo-500 h-2 bg-black/60 rounded-lg cursor-pointer border border-white/10"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>30 Min</span>
                  <span>300 Min (5 hrs)</span>
                </div>
              </div>
            </div>

            {/* Feature Toggle Toggles */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" /> AI Scheduling Adjustments
              </h4>

              <div className="space-y-3">
                {/* Toggle 1 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10">
                  <div className="text-left max-w-md">
                    <span className="text-xs font-bold text-slate-200">Continuous Smart Buffers</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Let AI inject early micro-deadlines based on completion fatigue indicators.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSmartScheduling(!smartScheduling)}
                    className={`w-11 h-6 rounded-full p-1 transition-all ${smartScheduling ? "bg-indigo-600" : "bg-slate-800"}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-all ${smartScheduling ? "translate-x-5" : ""}`} />
                  </button>
                </div>

                {/* Toggle 2 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10">
                  <div className="text-left max-w-md">
                    <span className="text-xs font-bold text-slate-200">Proactive Coach Alerts</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Get real-time feedback recommendations in the dashboard suggestions stream.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                    className={`w-11 h-6 rounded-full p-1 transition-all ${notificationsEnabled ? "bg-indigo-600" : "bg-slate-800"}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-all ${notificationsEnabled ? "translate-x-5" : ""}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2 border border-white/10 shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
              id="btn-save-profile"
            >
              Save Configuration Options
              <ChevronRight className="w-4 h-4" />
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
