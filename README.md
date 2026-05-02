# CodeMorph 📖

> **Code Explainer That Teaches Like a Story**

CodeMorph is an AI-powered web application that takes any code snippet and narrates it as a vivid story. Functions become characters, loops become journeys, and recursion becomes a tale of self-discovery. Built to make programming concepts genuinely memorable.

![CodeMorph Screenshot](./screenshot.png)

---

## Features

- **Story Mode** — Code narrated as a creative tale with personified characters
- **Simple Mode** — Beginner-friendly explanations using everyday analogies
- **Technical Mode** — Deep breakdown with complexity analysis and design patterns
- **Line-by-Line Stepper** — Walk through each important line with its own narrative
- **Concept Detection** — Automatically identifies key CS concepts in your code
- **Interactive Quiz** — Tests understanding with auto-generated questions
- **6 Built-in Snippets** — Fibonacci, Bubble Sort, Stack, Fetch API, Recursion, Binary Search
- **8 Languages Supported** — JavaScript, Python, Java, C++, TypeScript, Go, Rust, C

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18 + Vite                   |
| Styling   | CSS Modules (no UI framework)     |
| AI Engine | Google Gemini 1.5 Flash (FREE — 1,500 req/day) |
| Fonts     | Playfair Display + JetBrains Mono + DM Sans |
| Deploy    | Vercel (recommended)              |

---

## Getting Started

### Prerequisites
- Node.js 18+
- A **free** Gemini API key → [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
  - No credit card required
  - 1,500 free requests per day
  - Takes 30 seconds to set up

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/codemorph.git
cd codemorph

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your Anthropic API key to .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

> The API key can also be entered directly in the app UI — it's stored only in your browser's localStorage.

---

## Deployment on Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable in Vercel dashboard:
# VITE_ANTHROPIC_API_KEY = your_key
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com) for automatic deployments.

---

## Project Structure

```
codemorph/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx / .module.css
│   │   ├── ApiKeyInput.jsx / .module.css
│   │   ├── CodeEditor.jsx / .module.css
│   │   ├── StoryPanel.jsx / .module.css
│   │   ├── QuizPanel.jsx / .module.css
│   │   └── ConceptsPanel.jsx / .module.css
│   ├── hooks/
│   │   └── useTypewriter.js
│   ├── utils/
│   │   ├── api.js          ← Anthropic API integration
│   │   └── snippets.js     ← Built-in code examples
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   ├── App.module.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── .env.example
└── README.md
```

---

## How It Works

1. User pastes code (or picks a built-in snippet)
2. Selects explanation mode: Story / Simple / Technical
3. Clicks **"Tell the Story"**
4. App calls Claude API with a carefully crafted prompt
5. Claude returns structured JSON: title, explanation, concepts, line narratives, quiz
6. UI animates the story with a typewriter effect
7. Line-by-line stepper and quiz appear after narration completes

---

## Built By

**Harsha V. Dodamani**
MCA Graduate · Full Stack Developer
[harshadodamani4242@gmail.com](mailto:harshadodamani4242@gmail.com)

---

## License

MIT — free to use, modify, and deploy.
