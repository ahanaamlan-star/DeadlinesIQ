import React from "react";
import { motion } from "motion/react";
import { Clock, Bot, TrendingUp, Compass, ChevronRight, Sparkles, CheckCircle2, ShieldAlert } from "lucide-react";
import { PageId } from "../types";

interface LandingPageProps {
  onNavigate: (page: PageId) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden text-slate-100 flex flex-col justify-between">
      {/* Background Mesh Gradients */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-500/5 blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] rounded-full bg-indigo-600/3 blur-[100px]" />
      </div>

      {/* Header/Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate("landing")}>
          <div className="p-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Clock className="w-6 h-6 text-indigo-400 animate-pulse-slow" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
            Deadline<span className="text-indigo-400">IQ</span>
          </span>
        </div>
        <button
          onClick={() => onNavigate("login")}
          className="px-5 py-2 rounded-xl text-sm font-semibold border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-200 hover:text-white transition-all duration-300"
          id="btn-nav-login"
        >
          Sign In
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6 text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-xs font-semibold text-indigo-300 w-fit">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            AI-Powered Proactive Productivity
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-white">
            Own Your Day Before <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-200">
              Deadlines Own You.
            </span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
            DeadlineIQ blends continuous mental focus models with real-time cognitive coaching. Avoid late-night panic through dynamic scheduling, smart bottleneck tracking, and deep time-blocking.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => onNavigate("login")}
              className="px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 border border-white/10 hover:shadow-indigo-500/40 transition-all duration-300 cursor-pointer"
              id="btn-hero-get-started"
            >
              Start for Free
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate("login")}
              className="px-8 py-4 rounded-xl text-base font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 flex items-center justify-center"
              id="btn-hero-demo"
            >
              Live Demo
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div>
              <div className="font-display text-2xl font-bold text-white">14 Days</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">Avg. Streak</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white">94%</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">Ontime Rate</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white">2.5 hrs</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">Saved Weekly</div>
            </div>
          </div>
        </motion.div>

        {/* Hero Interactive UI Card Display */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          {/* Main Visual Glass Card */}
          <div className="w-full max-w-md p-6 rounded-3xl glass-panel relative border border-white/10 glow-indigo flex flex-col gap-4">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="font-mono text-[10px] text-indigo-400 tracking-wider">MOMENTUM RADAR</span>
            </div>

            {/* Simulated Active Deadlines */}
            <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/20 flex gap-3 text-left">
              <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-white">Strategic Roadmap Draft</div>
                <div className="text-xs text-red-300 mt-0.5">Urgent: Due in 12 Hours</div>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-2">
                  <div className="bg-red-500 h-full rounded-full" style={{ width: "35%" }} />
                </div>
              </div>
            </div>

            {/* AI Suggestion Bubble */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex gap-3 text-left">
              <Bot className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-indigo-200">DEADLINEIQ SUGGESTION</div>
                <div className="text-sm text-slate-200 mt-1">
                  "Peak creative block detected. Shut down tabs, run a 5-min micro-block, and solve 1 slide now."
                </div>
                <button className="text-xs text-indigo-300 font-semibold mt-2 hover:underline flex items-center gap-1">
                  Activate Deep Work Session <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Mini Graph Indicators */}
            <div className="grid grid-cols-2 gap-3 mt-1">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-left">
                <div>
                  <span className="text-xs text-slate-400">Velocity</span>
                  <div className="text-lg font-bold text-emerald-400 mt-0.5">+18%</div>
                </div>
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-left">
                <div>
                  <span className="text-xs text-slate-400">Streaks</span>
                  <div className="text-lg font-bold text-indigo-400 mt-0.5">14 Days</div>
                </div>
                <Compass className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
          </div>

          {/* Floating Accents */}
          <div className="absolute top-[-20px] right-[-10px] p-2.5 rounded-xl bg-indigo-600/20 backdrop-blur-md border border-indigo-500/30 text-xs font-bold text-indigo-200 flex items-center gap-1.5 shadow-lg shadow-black/40">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Task Verified
          </div>
          <div className="absolute bottom-[-15px] left-[-20px] p-2.5 rounded-xl bg-[#050505]/80 backdrop-blur-md border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 shadow-lg shadow-black/40">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
            AI Coach Active
          </div>
        </motion.div>
      </main>

      {/* Product Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 py-12 md:py-16 border-t border-white/10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-3 text-left">
            <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/25 w-fit">
              <Bot className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white">Proactive AI Companion</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Real-time advice through an integrated chat module connected to Gemini. Get instant subtask structures, flow-state cues, and anti-resistance hacks.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-3 text-left">
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/25 w-fit">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white">Dynamic Buffer Calculation</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              DeadlineIQ analyzes your work tempo and injects micro-deadlines, making sure complex reports or assignments are done days before the hard submission target.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-3 text-left">
            <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/25 w-fit">
              <TrendingUp className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-white">Advanced Momentum Tracking</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Visualize your energy, review peak hours, log focused durations, and watch your daily streak build with a high-fidelity analytics dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 h-16 flex items-center justify-between border-t border-white/10 text-xs text-slate-500 relative z-10">
        <div>&copy; 2026 DeadlineIQ Inc. All rights reserved.</div>
        <div className="flex gap-6">
          <span className="hover:text-slate-300 cursor-pointer">Security</span>
          <span className="hover:text-slate-300 cursor-pointer">Privacy</span>
          <span className="hover:text-slate-300 cursor-pointer">Workspace Support</span>
        </div>
      </footer>
    </div>
  );
}
