# Portfolio Versions — Branch Directory

This repository preserves every portfolio design iteration cleanly on its own Git branch:

| Branch | Summary | Key Visual & Technical Highlights |
|---|---|---|
| `main` | Active preferred build (`v3-macdock-3d` + docs) | MacDock `01/09`–`09/09` navigation, Hero + `Hero3DAccent` orbital crystal, boxed `JourneyTimeline`, Light/Dark theme, `ChapterBridge` |
| `v5-architectural-editorial` | Architectural editorial single-page synthesis | Studio paper (`#f7f6f2`) & obsidian (`#0b0d11`), `Plus Jakarta Sans` + `Martian Mono`, seated portrait + subtle floating `Hero3DAccent`, Selected Work on first scroll |
| `v4-minimal-clean` | Minimal recruiter-focused single page | Clean single-font (`Inter` 400/600), single cobalt accent, sticky 5-link nav + mobile drawer, trimmed Skills, zero timeline/launcher |
| `v3-macdock-3d` | MacDock Launcher + 3D P0 milestone (clean code) | Same app tree as `main` without docs index; `HalftoneCanvas`, `GraphicalPillSentence`, `MacDock`, `JourneyTimeline`, `Hero3DAccent` |
| `v2-royal-nocturne` | Royal Nocturne editorial dark theme | `Highcrest` / `Garamond` / `Ranade` typography, Liquid Glass navigation, seated avatar integrated behind wordmark, curved timeline |
| `v1-calibrated-instrument-3d` | Phase C 3D Calibrated Synthesis Instrument | Full-screen 3D glass octahedron core & chrome gimbals, cobalt-blue studio lighting, adaptive glass nav |
| `baseline` | Original starting project (`6d500c4`) | Initial Next.js / React Three Fiber / GSAP portfolio baseline before redesign iterations |

## Running any branch locally

```bash
git checkout <branch-name>
npm install
npm run dev
```
