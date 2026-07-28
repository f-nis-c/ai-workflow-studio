# NEXUS AI — Visual Workflow & Prompt Pipeline Builder

> A modern, interactive visual node-graph canvas for composing, testing, and automating AI prompt pipelines, LLM multi-agent chains, and tool execution workflows.

Designed for high-impact software engineering portfolios and web deployment on `falaknch.com`.

![NEXUS AI Pipeline Studio Preview](https://img.shields.io/badge/Status-Production%20Ready-emerald)
![Tech Stack](https://img.shields.io/badge/Tech-Vite%20%7C%20React%20%7C%20Lucide%20%7C%20Web%20Audio-indigo)

---

## ⚡ Features

- 🎨 **Visual Node-Graph Canvas**: Pan, zoom, drag-and-drop nodes, and connect ports with cubic bezier SVG wires.
- 🧠 **Multi-Model Support**: GPT-4o, Claude 3.5 Sonnet, and DeepSeek R1 Chain-of-Thought reasoning simulation nodes.
- ⚙️ **Inline Parameter Editor**: Live temperature adjustment, prompt templating, model string customization, and system instructions.
- 🚀 **Step-by-Step Execution Engine**: Topologically sorts workflow dependencies, animates active wire data flows, and streams event logs in real time.
- 📊 **Token & Cost Analytics**: Real-time token usage counter and estimated API cost calculator.
- 📤 **JSON Schema Import & Export**: One-click export/import to save, transfer, or load custom pipeline configurations.
- 🏆 **Preset Templates**:
  - *Technical Article Synthesizer* (Input ➔ Web Search ➔ GPT-4o Draft ➔ Claude 3.5 Polisher ➔ Markdown)
  - *Code Refactor & DeepSeek Reasoning* (Code Input ➔ DeepSeek R1 ➔ Claude 3.5 Refactor ➔ Code Snippet Box)

---

## 🛠️ Quick Start

```bash
# Clone the repository
git clone https://github.com/falaknch/ai-workflow-studio.git

# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build
```

---

## 🌐 Deployment to falaknch.com

This app is built as a static Single Page Application (SPA). To deploy:
1. Push to GitHub (`git add . && git commit -m "Initial commit"`)
2. Connect repository to Vercel / Netlify or host static output from `dist/` on `falaknch.com`.
