# 🚀 DeadlineIQ

## 🔗 Quick Access

### 🌐 Live Application
https://deadlineiq-814982496499.asia-southeast1.run.app

### 📄 Project Documentation (Google Doc)
https://docs.google.com/document/d/1R7EPgdmShTZIPvjRZelzSsgYnDQnaUm33MeCTgGT2aw/edit?usp=sharing

---

>> **Note for Evaluators:** The complete project documentation, architecture, implementation details, and solution overview are available in the Google Project Documentation linked above.
---
# DeadlineIQ: AI Productivity Companion & Cognitive Strategist

> A next-generation full-stack attention companion designed to conquer executive dysfunction, automate time-blocking, and guide you through high-stakes deadlines with conversational AI partnership.

---

## 🌌 Project Vision & Theme
**DeadlineIQ** is crafted under the **Sophisticated Dark** design system. Moving beyond the flat, cookie-cutter dashboard aesthetics of the past, it pairs deep carbon tones (`#050505`) with translucent white glassmorphic panels, glowing radial gradients, and fluid motion transitions. It represents a shift from passive checking to proactive, contextual focus.

---

## 🎯 Problem Statement
In high-pressure student and professional environments, traditional checklist tools are static, retrospective, and uninspiring. They require users to manually plan, estimate, and organize their work—which is often the exact cognitive bottleneck that leads to procrastination.
1. **The Planning Overhead:** Breaking a massive goal into actionable sub-tasks requires high executive function.
2. **The "Panic-Crash" Cycle:** Passive deadlines do not dynamically adjust to daily focus fatigue or completion velocity.
3. **Isolation in Procrastination:** Users lack immediate, strategic cognitive feedback when they face focus blocks.

---

## 💡 Solution Overview
**DeadlineIQ** transforms your workspace into an interactive feedback loop. By integrating **Google Gemini** as an active server-side cognitive strategist, DeadlineIQ acts as an intelligent partner that:
- Pre-emptively injects **early micro-deadlines** and smart time-buffers based on complexity.
- Splits overwhelming goals into highly structured sub-task progression with one-click automation.
- Combines deep focus mechanics (embedded Pomodoro timer arrays) with **Velocity Analytics** to map historical trends.
- Hosts a dedicated, contextual **AI Coach** for anti-procrastination interventions and personalized schedule optimization.

---

## 🚀 Key Features

### 1. Interactive Bento-Grid Dashboard
- **Active Focus Anchor:** Highlights the single most critical high-priority task, complete with integrated sub-task progress and an active Pomodoro timer.
- **Velocity Sparklines:** A real-time visual indicator of weekly cognitive yields and completions.
- **Smart suggestions stream:** Real-time recommendations powered by AI to direct attention where it is needed most.

### 2. High-Yield Task Engine
- **Hierarchical Checklists:** Break down standard work blocks into micro-actions.
- **Flexible Filters:** Filter and categorize by Workspace Personas (Student vs. Professional), Priority Indices (High, Medium, Low), and Category Types (Work, Study, Personal, Finance, etc.).

### 3. Dedicated AI Coach View
- **Intelligent Chat Interface:** Chat directly with a personalized executive strategist.
- **Cognitive Prompts:** Quickly trigger deep strategies such as "Defeat Procrastination", "Exam Prep", and "Peak Efficiency" templates.
- **Visual Parser:** Custom-rendered headers, bullet sequences, and markdown structures for maximum readability.

### 4. Velocity Analytics
- **Focus Duration Trends:** Elegant area charts detailing focus durations over the previous 7 days (powered by Recharts).
- **Daily completion Index:** Dynamic bar charts displaying day-by-day accomplishments.
- **AI Executive Reviews:** Written automated summaries analyzing your peak cognitive endurance windows.

---

## 🧠 AI Integration Mechanics
DeadlineIQ prioritizes security, keeping all Gemini API key operations securely **server-side**. 

- **Smart Suggestions (`/api/suggestions`):** Dynamically reviews your active checklist parameters and feeds context to Gemini to return immediate, actionable advice and calendar allocations.
- **AI Coach Session (`/api/coach`):** Establishes a context-aware chat environment acting as an anti-procrastination partner.

---

## 🛠️ Technology Stack
- **Frontend Framework:** React 18 (TypeScript) + Vite
- **Styling & Layout:** Tailwind CSS, glassmorphism UI, custom variable themes
- **Interactions & Transitions:** Framer Motion (fluid viewport entrances and interactive states)
- **Data Visualization:** Recharts (responsive Area and Bar chart models)
- **Icons:** Lucide React
- **Backend Architecture:** Node.js Express server + TypeScript compilation with `esbuild`

---

## 🌐 Google Technologies Used
- **Gemini API:** Serves as the cognitive reasoning core for suggestions and conversational coach modules.
- **Google Cloud Run:** Fully containerized backend routing and assets hosting, allowing the server to scale to zero.

---

## 📂 Project Structure
```text
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx          # Sophisticated Dark lateral navigation drawer
│   │   ├── DashboardView.tsx    # Primary Bento-grid dashboard and active Pomodoro tracker
│   │   ├── TasksView.tsx        # High-yield task planner, filtering, and sub-tasking
│   │   ├── CoachView.tsx        # Chat wrapper with markdown visualization & prompt quickstarts
│   │   ├── InsightsView.tsx     # Recharts engine and AI Executive Review
│   │   ├── ProfileView.tsx      # Target settings & workspace persona config
│   │   ├── LoginPage.tsx        # Account gate with autocompletion demo credentials
│   │   └── LandingPage.tsx      # Promotional entry screen
│   ├── App.tsx                  # Global state management and routing logic
│   ├── types.ts                 # Declarations for UserProfile, Tasks, Suggestions, and Messages
│   ├── mockData.ts              # Initial demo mock data
│   ├── index.css                # Global CSS containing Tailwind core imports and custom glass styles
│   └── main.tsx                 # Web entry point
├── server.ts                    # Express entry point routing and Gemini API client integrations
├── package.json                 # Dependency manifests and bundler options
└── vite.config.ts               # Core Vite bundler configuration
```

---

## 💿 Installation & Running Locally

### Prerequisites
- Node.js (v18+)
- npm or yarn
- A **Gemini API Key** (Set up via Google AI Studio)

### Steps

1. **Clone the project & install dependencies:**
   ```bash
   npm install
   ```

2. **Configure your environment variables:**
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   NODE_ENV=development
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view DeadlineIQ in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## ☁️ Deployment on Google Cloud Run
DeadlineIQ is fully optimized for containerized deployment on Google Cloud Run. We have included an automated, declarative container pipeline:

- **`Dockerfile`**: A multi-stage optimized build starting with lightweight Alpine images that compiles Vite assets, bundles the backend server via `esbuild`, and excludes development-only dependencies for maximum cold-start speeds.
- **`.dockerignore`**: Prevents caching local variables, system logs, or pre-existing node modules from bloating the Docker image.
- **`service.yaml`**: A declarative, GitOps-friendly Knative Service configuration defining resource thresholds, scaling limits (scaling down to `0` to control resource cost), and secrets mapping.
- **`deploy-cloudrun.sh`**: A push-button, interactive shell script that automates Google APIs activation, Google Cloud Build compilation, and Cloud Run cluster initialization in a single line.

### Option A: Fully Automated Script Deployment (Recommended)
1. Open `deploy-cloudrun.sh` and set your GCP Project ID at the top:
   ```bash
   PROJECT_ID="your-gcp-project-id"
   ```
2. Authenticate with the gcloud CLI and make the script executable:
   ```bash
   chmod +x deploy-cloudrun.sh
   ./deploy-cloudrun.sh
   ```

### Option B: Manual Ingress Deployment
1. **Containerize & Build via Cloud Build:**
   ```bash
   gcloud builds submit --tag gcr.io/your-project-id/deadline-iq:latest .
   ```

2. **Deploy Container to Cloud Run:**
   ```bash
   gcloud run deploy deadline-iq \
     --image gcr.io/your-project-id/deadline-iq:latest \
     --platform managed \
     --region us-central1 \
     --port 3000 \
     --allow-unauthenticated \
     --set-env-vars GEMINI_API_KEY=your_gemini_api_key_here
   ```

---

## 🔮 Future Scope
- **Durable Persistence:** Migrating local browser state caches into Firebase (Cloud Firestore) for multi-device sync.
- **Calendar Integration:** Syncing scheduled time blocks with Google Calendar and Google Tasks via OAuth.
- **Focus Audio Integration:** Ambient lo-fi or brown noise synthesizer overlays built directly into the Pomodoro container.
- **Biometric Fatigue Tracker:** Connecting wearable focus metadata (such as active resting heart rates) to auto-adjust time buffers.

---

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
