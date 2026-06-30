# NeuroDesk — AI Customer Support Automation (Landing)

A premium, production-quality SaaS landing page for a fictional AI customer-support agent.
Built as a portfolio piece to demonstrate senior-level frontend & UI/UX craft: glassmorphism,
neon-on-dark art direction, an animated product mockup, scroll-choreographed motion, and
accessibility baked in.

🔗 **Live demo:** https://USERNAME.github.io/neurodesk/
*(replace `USERNAME` with your GitHub username after deploy)*

![NeuroDesk preview](./screenshot.png)

---

## ✨ Highlights

- **Animated "AI inbox" hero mockup** — tickets resolve in real time, a count-up stat, and a live sparkline
- **Bento-grid feature section** with varied tile sizes and a mini analytics chart
- **Glassmorphism system** — frosted surfaces, 1px light borders, layered neon glows
- **Conversion-focused structure** — problem → solution → integrations → pricing → social proof → CTA
- **Motion with meaning** — scroll-reveal, hover lift, count-up; fully respects `prefers-reduced-motion`
- **Accessible** — skip link, visible focus rings, semantic landmarks, AA contrast on dark surfaces, labelled icon buttons
- **Responsive** — designed mobile-first (375 / 768 / 1024 / 1440)

## 🎨 Design decisions (via `ui-ux-pro-max`)

| Dimension | Choice | Why |
|-----------|--------|-----|
| **Style** | Glassmorphism + dark mode | Signals a modern, high-end SaaS; depth & focus on the product mockup |
| **Palette** | Violet `#7C3AED` → Pink `#EC4899` → Indigo `#6366F1` | "AI purple + generation pink" — energetic, on-brand for AI |
| **Type** | Space Grotesk (display) · Inter (body) · JetBrains Mono (data) · Orbitron (wordmark) | Orbitron only for the logo keeps the neon edge without hurting readability |
| **Effects** | `backdrop-blur` 16–20px, `rgba(255,255,255,.1)` borders, radial neon glows | Core glassmorphism vocabulary |

## 🛠 Tech stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (custom tokens & utilities)
- **framer-motion** (scroll & micro-animations)
- **lucide-react** (icons — no emoji as UI icons)

## 🚀 Run locally

```bash
npm install
npm run dev      # http://localhost:5173/neurodesk/
npm run build    # type-check + production build (+ SPA 404 fallback)
npm run preview  # preview the production build
```

## 📦 Deploy (GitHub Pages)

This repo ships a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and
publishes to GitHub Pages on every push to `main`.

1. Push to a GitHub repo named **`neurodesk`** (so `base` matches `/neurodesk/`).
2. In **Settings → Pages → Build and deployment**, set **Source: GitHub Actions**.
3. Done — your site is live at `https://USERNAME.github.io/neurodesk/`.

> If you rename the repo, update `base` in `vite.config.ts` to match.

---

*Built with care as a portfolio concept. Content and brands are fictional.*
