import React, { useState } from "react";
import { motion } from "motion/react";
import { Lock, Mail, User, Clock, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { PageId, UserProfile } from "../types";

interface LoginPageProps {
  onLoginSuccess: (profile: UserProfile) => void;
  onNavigate: (page: PageId) => void;
}

export default function LoginPage({ onLoginSuccess, onNavigate }: LoginPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("ahana.amlan@gmail.com");
  const [name, setName] = useState("Ahana Amlan");
  const [password, setPassword] = useState("••••••••");
  const [role, setRole] = useState<"Student" | "Professional">("Professional");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter an email address.");
      return;
    }
    setError("");

    // Package profile
    const profile: UserProfile = {
      name: isSignUp ? name : (email === "ahana.amlan@gmail.com" ? "Ahana Amlan" : "Expert User"),
      email: email,
      role: role,
      focusTargetDaily: role === "Student" ? 180 : 120,
      streakDays: 14,
      notificationsEnabled: true,
      smartScheduling: true,
    };

    onLoginSuccess(profile);
  };

  const handleQuickPreset = () => {
    setEmail("ahana.amlan@gmail.com");
    setName("Ahana Amlan");
    setRole("Professional");
    setIsSignUp(false);
    setError("");
  };

  return (
    <div className="relative min-h-screen bg-[#050505] bg-gradient-to-br from-transparent via-slate-950/20 to-indigo-950/10 flex flex-col justify-center items-center px-4 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-indigo-500/5 blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[100px] -z-10 pointer-events-none" />

      {/* App Logo Header */}
      <div className="flex items-center gap-3 mb-8 cursor-pointer z-10" onClick={() => onNavigate("landing")}>
        <div className="p-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)]">
          <Clock className="w-5 h-5 text-indigo-400" />
        </div>
        <span className="font-display font-bold text-2xl tracking-tight text-white">
          Deadline<span className="text-indigo-400">IQ</span>
        </span>
      </div>

      {/* Main Glass Form */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 rounded-3xl glass-panel border border-white/10 shadow-2xl relative z-10"
      >
        <div className="text-center mb-6">
          <h2 className="font-display font-bold text-2xl text-white">
            {isSignUp ? "Create your workspace" : "Welcome back companion"}
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {isSignUp ? "Connect your deadlines and activate your IQ tracker" : "Sign in to review your active flow state and momentum score"}
          </p>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-300 text-left">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          {isSignUp && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="Ahana Amlan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Secure Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Productivity Persona</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("Professional")}
                className={`py-2.5 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                  role === "Professional"
                    ? "bg-indigo-500/15 border-indigo-500 text-indigo-200"
                    : "bg-black/60 border-white/10 text-slate-400 hover:bg-white/5"
                }`}
              >
                💼 Professional
              </button>
              <button
                type="button"
                onClick={() => setRole("Student")}
                className={`py-2.5 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                  role === "Student"
                    ? "bg-indigo-500/15 border-indigo-500 text-indigo-200"
                    : "bg-black/60 border-white/10 text-slate-400 hover:bg-white/5"
                }`}
              >
                🎓 Student
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-3 font-semibold mt-2 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 border border-white/10 transition-all duration-300 cursor-pointer"
            id="btn-login-submit"
          >
            {isSignUp ? "Initialize Dashboard" : "Enter Dashboard"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Credentials Filler Box */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-[11px] font-semibold tracking-wider uppercase">PRESET ACCOUNT</span>
            <button
              onClick={handleQuickPreset}
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold transition-colors"
              id="btn-quick-fill"
              type="button"
            >
              <Sparkles className="w-3.5 h-3.5" /> Autofill Demo
            </button>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-[11px] text-slate-400 text-left flex justify-between items-center shadow-lg">
            <div>
              <div className="font-mono text-slate-300">Email: ahana.amlan@gmail.com</div>
              <div className="mt-0.5">Role: Professional | Streak: 14 Days</div>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        {/* Toggle link */}
        <div className="mt-6 text-center text-sm text-slate-400">
          {isSignUp ? "Already have an account?" : "New to DeadlineIQ?"}{" "}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-indigo-400 hover:text-indigo-300 font-semibold underline"
            type="button"
            id="btn-toggle-sign"
          >
            {isSignUp ? "Sign In Instead" : "Create Account"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
