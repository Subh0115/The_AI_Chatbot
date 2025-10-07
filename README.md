## AI Chatbot (Next.js + assistant-ui)

Production-ready chatbot UI with streaming responses, modern sidebar, dark theme, and animated background. Built with Next.js App Router, TypeScript, Tailwind, and `@assistant-ui/*`, powered by Gemini via the AI SDK.

### Features
- Award‑style chat UX with sticky header, larger typography, and suggestion chips
- Modern sidebar (New Chat) with responsive widths and keyboard toggle
- Dark theme by default, animated background circles
- Streaming chat via `/api/chat` using `@ai-sdk/google`

### Tech Stack
- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4
- `@assistant-ui/react`, `@assistant-ui/react-ai-sdk`, `ai`, `@ai-sdk/google`

### Quickstart
1) Clone and install
```bash
git clone <your-fork-or-repo>
cd ai-chatbot
npm install
```

2) Environment
Create `.env.local` in the project root:
```bash
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
```

3) Dev
```bash
npm run dev
```
Visit `http://localhost:3000`.

### Build & Deploy (Vercel)
```bash
npm run build
npm start
```
Deploy the repo on Vercel. Ensure the Environment Variable `GOOGLE_GENERATIVE_AI_API_KEY` is set in the Vercel project settings.

### Important Paths
- `app/assistant.tsx` — main layout, header, sidebar, background
- `app/api/chat/route.ts` — streaming chat endpoint (Gemini)
- `components/assistant-ui/thread.tsx` — chat thread UI, welcome and suggestions
- `components/ui/alt-sidebar.tsx` — responsive sidebar component
- `components/ui/background-circles.tsx` — animated background

### Scripts
- `npm run dev` — dev server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — lint

### License
MIT
