import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Lazy-loaded Gemini client
let aiClient: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ----------------- API ROUTES -----------------

// API 1: AI Coach chat endpoint
app.post("/api/coach", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format." });
    }

    // Attempt to use Gemini
    try {
      const ai = getGemini();
      
      // Map frontend message format to Gemini API content format
      // Gemini expects role: 'user' or 'model'
      const contents = messages.map((m: { role: string; text: string }) => ({
        role: m.role === "assistant" || m.role === "model" ? "model" : "user",
        parts: [{ text: m.text }],
      }));

      const systemInstruction = `You are the DeadlineIQ AI Productivity Coach, an elite executive assistant and behavioral psychologist specializing in flow states, time-blocking, and beating procrastination. 
Your goal is to help students and professionals plan, prioritize, and structure their tasks to prevent deadline panic.
Provide crisp, actionable, supportive, and mathematically sound productivity advice. 
Keep your answers moderately short, structured, and visually engaging (using markdown bullets or bold styling). Never use flowery language or robotic introductions.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
        },
      });

      const replyText = response.text || "I was unable to construct a response. Please try again.";
      return res.json({ text: replyText, isDemo: false });

    } catch (apiErr: any) {
      console.warn("Gemini API missing or failed, using smart productivity mock: ", apiErr.message);
      
      // Smart offline fallback
      const lastUserMsg = messages[messages.length - 1]?.text?.toLowerCase() || "";
      let replyText = "";

      if (lastUserMsg.includes("procrastinate") || lastUserMsg.includes("stuck") || lastUserMsg.includes("lazy")) {
        replyText = `### The 5-Minute Breakout Strategy 🚀\n\nIt looks like you're dealing with resistance. Let's break this state immediately:\n\n1. **Micro-Commit**: Set a timer for exactly **5 minutes** right now.\n2. **Low-Bar Entry**: Open the document or draft, and write just *one terrible sentence* or complete one small form.\n3. **Permission to Stop**: Once the 5 minutes are up, you are free to stop. 85% of people continue because the initial cognitive load is broken.\n\nWould you like me to help you split one of your upcoming tasks into microscopic steps?`;
      } else if (lastUserMsg.includes("exam") || lastUserMsg.includes("study") || lastUserMsg.includes("test")) {
        replyText = `### High-Yield Exam Preparation Protocol 🧠\n\nWhen preparing for exams under time pressure, rely on active retrieval, not passive re-reading:\n\n* **Feynman Technique**: Explain the core concept out loud as if teaching a 10-year-old. This exposes comprehension gaps instantly.\n* **Leitner System Flashcards**: Review difficult topics twice as frequently as easy ones.\n* **Blurting Method**: Read a section for 10 minutes, close it, and write down *everything* you remember on a blank canvas in red ink.\n\nWhich subject are we mapping out first? Let's write down the exam date.`;
      } else if (lastUserMsg.includes("priority") || lastUserMsg.includes("overwhelmed") || lastUserMsg.includes("too many")) {
        replyText = `### Overwhelm Triage Protocol 🛑\n\nWhen everything is urgent, nothing is. Let's run a **DeadlineIQ Eisenhower Sort**:\n\n1. **Quadrant I (Do First)**: Tasks with solid hard deadlines in the next 48 hours.\n2. **Quadrant II (Schedule)**: Creative or strategic work with high long-term impact (schedule 90-min deep work blocks for these).\n3. **Quadrant III (Delegate/Minimize)**: Low-priority administrative tasks.\n\nLet's pick **just one Quadrant I item** and focus exclusively on it. What's the title of that task?`;
      } else {
        replyText = `### Hello there! I'm your DeadlineIQ Companion. ⏱️\n\nI can help you build atomic habits, optimize your schedule, block procrastination, and structure massive deadlines into micro-tasks.\n\n**Try asking me:**\n* "How do I prep for a major exam next week?"\n* "I'm procrastinating on a complex report, help!"\n* "Give me a time-blocking template for a busy student."\n\n*Note: To enable active AI reasoning, make sure to add your \`GEMINI_API_KEY\` in Settings > Secrets.*`;
      }

      return res.json({ 
        text: replyText, 
        isDemo: true,
        warning: "Demo Mode Active. Configure GEMINI_API_KEY to unlock real-time intelligence."
      });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// API 2: AI Suggestions based on active tasks
app.post("/api/suggestions", async (req, res) => {
  try {
    const { tasks } = req.body;
    if (!tasks || !Array.isArray(tasks)) {
      return res.status(400).json({ error: "Tasks array required" });
    }

    try {
      const ai = getGemini();

      const prompt = `Analyze this list of current user tasks and deadlines. Generate exactly 3-4 highly personalized, actionable suggestions to keep them on track, prevent procrastination, or manage extreme bottlenecks.
Tasks JSON: ${JSON.stringify(tasks)}

Return the output as a valid JSON array of objects with this EXACT structure:
[
  {
    "id": "suggest-1",
    "type": "danger" | "warning" | "success" | "info",
    "text": "Highly descriptive, crisp task warning or psychological recommendation",
    "action": "Brief button description (e.g. 'Start Pomodoro', 'Reschedule', 'Focus Now')"
  }
]
Return ONLY raw JSON. No markdown backticks or wrappers.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const rawText = response.text || "[]";
      // Sanitize potential markdown wrappers if any slipped past
      const cleanedJson = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
      const suggestions = JSON.parse(cleanedJson);
      return res.json({ suggestions, isDemo: false });

    } catch (apiErr) {
      // Rule-based smart fallback engine
      const suggestions = [];
      const pendingTasks = tasks.filter((t: any) => !t.completed);
      const highPriority = pendingTasks.filter((t: any) => t.priority === "high");
      
      // Calculate soonest task
      let soonestTask: any = null;
      let soonestDiff = Infinity;
      const today = new Date();

      pendingTasks.forEach((t: any) => {
        if (t.dueDate) {
          const diff = new Date(t.dueDate).getTime() - today.getTime();
          if (diff > 0 && diff < soonestDiff) {
            soonestDiff = diff;
            soonestTask = t;
          }
        }
      });

      // Suggestion 1: High Priority Focus
      if (highPriority.length > 0) {
        suggestions.push({
          id: "rule-1",
          type: "danger",
          text: `You have ${highPriority.length} high-priority tasks in backlog. Protect your schedule and address "${highPriority[0].title}" first.`,
          action: "Focus Now",
        });
      } else {
        suggestions.push({
          id: "rule-1",
          type: "success",
          text: "Backlog cleared! All high-priority tasks are completed or scheduled. Keep up the high momentum.",
          action: "Review Insights",
        });
      }

      // Suggestion 2: Approaching Deadline
      if (soonestTask) {
        const daysLeft = Math.ceil(soonestDiff / (1000 * 60 * 60 * 24));
        suggestions.push({
          id: "rule-2",
          type: "warning",
          text: `"${soonestTask.title}" is due in ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}. Breaking this task into subtasks is highly recommended.`,
          action: "Split Task",
        });
      }

      // Suggestion 3: General Habit Tip
      suggestions.push({
        id: "rule-3",
        type: "info",
        text: "Your productivity peaks between 9:00 AM and 11:30 AM. Schedule your most creative task during this window.",
        action: "View Schedule",
      });

      return res.json({ suggestions, isDemo: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// API 3: Generate subtasks breakdown
app.post("/api/subtasks", async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ error: "Task title is required." });
    }

    try {
      const ai = getGemini();
      const prompt = `Break down the following task into 3 to 5 clear, highly actionable and concrete subtasks.
Task Title: "${title}"
Task Description: "${description || "No description provided."}"

Return the output as a valid JSON array of strings, representing the names of the subtasks.
Example response: ["Read Chapter 4 carefully", "Summarize core points on flashcards", "Complete 10 practice questions"]
Return ONLY raw JSON. Do not include markdown backticks.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const rawText = response.text || "[]";
      const cleanedJson = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
      const subtasks = JSON.parse(cleanedJson);
      return res.json({ subtasks, isDemo: false });

    } catch (apiErr) {
      // Smart offline keyword based fallback
      const keywords = title.toLowerCase();
      let subtasks = [];

      if (keywords.includes("study") || keywords.includes("exam") || keywords.includes("quiz") || keywords.includes("test")) {
        subtasks = [
          "Scan key chapters and highlighted lecture notes",
          "Assemble visual flashcards for formulas/key definitions",
          "Complete a timer-controlled practice test",
          "Review incorrect practice answers and re-verify",
        ];
      } else if (keywords.includes("write") || keywords.includes("essay") || keywords.includes("report") || keywords.includes("paper")) {
        subtasks = [
          "Draft bulleted structural outline (Intro, 3 Key Points, Conclusion)",
          "Gather primary citations, papers, and reference material",
          "Write initial messy rough draft (no self-editing during text generation)",
          "Refine transition phrasing and double-check academic citations",
        ];
      } else if (keywords.includes("code") || keywords.includes("project") || keywords.includes("app") || keywords.includes("dev")) {
        subtasks = [
          "Define file tree and design interface layouts",
          "Establish mock state controllers and core UI widgets",
          "Build full integration with state/endpoints and resolve linter errors",
          "Test edge-cases and write simple verification checklists",
        ];
      } else {
        subtasks = [
          "Conduct initial 10-minute research and scope planning",
          "Execute the high-impact core component",
          "Run a detailed quality check or proofread",
          "Formally log completions and organize next steps",
        ];
      }

      return res.json({ subtasks, isDemo: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});


// ----------------- VITE MIDDLEWARE CONFIG -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[DeadlineIQ Server] active on http://localhost:${PORT}`);
  });
}

startServer();
