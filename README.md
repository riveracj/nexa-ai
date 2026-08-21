# Nexa — AI Model Showcase Studio

A web-based AI Model Showcase Studio focused on turning a reference image into polished fashion/model showcase content.

Preset-driven journey: **Choose Showcase → Add Reference → Choose Style → Generate → Review → Animate → Export** — no AI model knowledge required. See [ui.md](./ui.md) for the full product plan (Phase 1: UI only, mock generation states).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- React 19

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Screen |
| --- | --- |
| `/` | Dashboard |
| `/create/showcase` | Showcase selection |
| `/create/upload` | Reference upload |
| `/create/preview` | Reference preview |
| `/create/style` | Style selection |
| `/create/output` | Output configuration |
| `/create/generating` | Generation state |
| `/create/review` | Image review |
| `/create/animate` | Animation configuration |
| `/create/result` | Final result |
| `/projects` | Project history |
| `/templates` | Template library |
| `/settings` | Settings |
