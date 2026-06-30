import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Bot, Send, Sparkles, AlertCircle, RefreshCw, Compass, ArrowRight, BookOpen, Clock } from "lucide-react";
import { Message } from "../types";

interface CoachViewProps {
  messages: Message[];
  onSendMessage: (text: string) => Promise<void>;
  loadingCoach: boolean;
  isDemoMode: boolean;
}

export default function CoachView({
  messages,
  onSendMessage,
  loadingCoach,
  isDemoMode,
}: CoachViewProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { title: "Defeat Procrastination", text: "I am procrastinating on a complex roadmap document. Help me break this resistance!", icon: Compass },
    { title: "Exam Preparation", text: "I have a major exams series next week. Give me a high-yield memory retention structure.", icon: BookOpen },
    { title: "Peak Efficiency", text: "Design a custom 4-hour time-blocking template for a highly distracted day.", icon: Clock },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loadingCoach]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
  };

  return (
    <div className="flex-1 h-full flex flex-col relative text-left bg-transparent">
      {/* Glow parameters */}
      <div className="absolute top-10 right-10 w-[200px] h-[200px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Coach Header */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40 backdrop-blur-xl relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center">
            <Bot className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-white flex items-center gap-1.5">
              DeadlineIQ AI Coach
            </h1>
            <p className="text-xs text-slate-400">Personalized executive strategist & anti-procrastination partner</p>
          </div>
        </div>

        {/* Mode Pill */}
        {isDemoMode ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-[10px] font-bold text-yellow-400">
            <AlertCircle className="w-3.5 h-3.5" />
            Demo Mode Active
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[10px] font-bold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
            Gemini Intelligent Link
          </span>
        )}
      </div>

      {/* Main Chat View Area */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 max-h-[calc(100vh-14rem)]">
        
        {/* Help Guidelines if chat is blank */}
        {messages.length === 0 && (
          <div className="max-w-xl mx-auto py-8 text-center space-y-6">
            <div className="flex flex-col items-center justify-center gap-2">
              <Bot className="w-12 h-12 text-indigo-400 bg-indigo-500/5 p-2 rounded-2xl border border-indigo-500/15" />
              <h2 className="font-display font-bold text-lg text-white">How can I guide you today?</h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                As your cognitive strategist, I study your focus blocks and suggest time management interventions. Use any preset prompts below or type your productivity roadblock.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {quickPrompts.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => onSendMessage(p.text)}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all flex items-center justify-between text-left group"
                    id={`btn-quick-prompt-${idx}`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:bg-indigo-600/20 transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">{p.title}</h4>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">{p.text}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Message Bubbles */}
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {messages.map((msg) => {
            const isAI = msg.role === "assistant";
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3.5 max-w-3xl ${isAI ? "self-start text-left" : "self-end flex-row-reverse text-right"}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center font-bold text-xs border ${
                  isAI 
                    ? "bg-indigo-950 text-indigo-400 border-indigo-500/30" 
                    : "bg-purple-950 text-purple-400 border-purple-500/30"
                }`}>
                  {isAI ? <Bot className="w-4 h-4" /> : "ME"}
                </div>

                {/* Bubble bubble content */}
                <div className={`p-4 rounded-3xl leading-relaxed text-sm ${
                  isAI 
                    ? "bg-white/5 border border-white/10 text-slate-200 shadow-xl rounded-tl-none" 
                    : "bg-indigo-600 text-white rounded-tr-none font-medium shadow-lg shadow-indigo-600/10"
                }`}>
                  {/* Parsing markdown very simply for custom rendering */}
                  {msg.text.split("\n\n").map((paragraph, pIdx) => {
                    // Check for headers
                    if (paragraph.startsWith("###")) {
                      return <h4 key={pIdx} className="font-display font-bold text-base text-white mt-2 mb-1.5">{paragraph.replace("###", "").trim()}</h4>;
                    }
                    if (paragraph.startsWith("##")) {
                      return <h3 key={pIdx} className="font-display font-bold text-lg text-white mt-3 mb-2">{paragraph.replace("##", "").trim()}</h3>;
                    }
                    // Check for bullet lists
                    if (paragraph.includes("\n*") || paragraph.includes("\n-") || paragraph.includes("\n1.")) {
                      return (
                        <ul key={pIdx} className="list-disc pl-5 space-y-1 my-1.5 text-slate-300">
                          {paragraph.split("\n").map((line, lIdx) => {
                            const cleanLine = line.replace(/^[\s*-]+/, "").replace(/^\d+\.\s*/, "").trim();
                            if (!cleanLine) return null;
                            return <li key={lIdx}>{cleanLine}</li>;
                          })}
                        </ul>
                      );
                    }
                    return <p key={pIdx} className="mt-1 text-slate-300">{paragraph}</p>;
                  })}

                  <div className="text-[9px] text-slate-500 text-right mt-2 font-mono uppercase tracking-wider">
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {/* AI Typing Indicator */}
          {loadingCoach && (
            <div className="flex gap-3.5 self-start items-center">
              <div className="w-8 h-8 rounded-lg bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <div className="p-4 rounded-3xl bg-white/5 border border-white/10 text-slate-400 text-xs flex items-center gap-2 font-mono">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                Coaching session actively streaming...
              </div>
            </div>
          )}
        </div>

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Chat Input Form Bar */}
      <div className="p-4 border-t border-white/10 bg-black/40 backdrop-blur-xl relative z-10 mt-auto">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto flex gap-2">
          <input
            type="text"
            disabled={loadingCoach}
            placeholder={loadingCoach ? "Coach is thinking..." : "Describe a bottleneck or ask for a study planning system..."}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-500"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || loadingCoach}
            className="p-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-900 disabled:text-slate-600 text-white rounded-xl transition-all shadow-md shadow-indigo-600/15 cursor-pointer"
            id="btn-send-message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="max-w-4xl mx-auto mt-2 text-center">
          <span className="text-[10px] text-slate-500 font-mono">
            Proactive tracking is local. Conversation history does not persist beyond this focus session.
          </span>
        </div>
      </div>
    </div>
  );
}
