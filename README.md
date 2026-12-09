# Aryan Tumsare — Immersive Portfolio

A dark, futuristic-minimal portfolio built with Next.js, TypeScript, React Three Fiber, Drei, GSAP and Lenis.

## Your portfolio links
- GitHub: https://github.com/AryanArunTumsare
- LinkedIn: https://www.linkedin.com/in/aryan-arun-tumsare/
- Contact: aryantumsare2003@gmail.com

## 1. Install the tools

Recommended beginner-friendly setup:
1. Install Node.js LTS (20.9 or newer): https://nodejs.org/
2. Install Cursor: https://cursor.com/
3. Install Git: https://git-scm.com/downloads
4. Optional: create a GitHub account/repository (you already have a profile).

Cursor is an AI-powered code editor. You can open this folder in Cursor and use its chat/agent to understand and modify the code. Start with small requests and review changes.

## 2. Run locally

Open the extracted `aryan-portfolio` folder in Cursor.
Open Cursor's integrated terminal (Terminal → New Terminal), then run:

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

If `npm` is not recognised, install Node.js LTS and restart Cursor/Terminal.

## 3. Project structure

```text
app/
  globals.css       # visual system, layout, responsive styling
  layout.tsx        # metadata and global smooth-scroll component
  page.tsx          # homepage content and portfolio data
components/
  Hero.tsx          # hero layout
  HeroScene.tsx     # interactive Three.js / React Three Fiber object
  HeroMotion.tsx    # GSAP cinematic entrance
  SmoothScroll.tsx  # Lenis smooth scrolling
  Reveal.tsx        # GSAP scroll reveals
  ProjectCard.tsx   # reusable project presentation
  Navigation.tsx    # responsive navigation
```

## 4. Personalise before publishing

- Check your name and all biography statements.
- Add verified project links, screenshots and case studies.
- Replace generic project descriptions with your actual methods, outcomes and evidence.
- Add a CV PDF only when ready.
- Confirm your email and profile URLs.
- Do not publish private phone numbers, addresses or sensitive documents.

## 5. Deploy free

1. Create a GitHub repository named `aryan-portfolio`.
2. In Cursor's terminal:

```bash
git init
git add .
git commit -m "Build initial portfolio"
git branch -M main
git remote add origin https://github.com/AryanArunTumsare/aryan-portfolio.git
git push -u origin main
```

3. Open https://vercel.com/ and sign in with GitHub.
4. Import `aryan-portfolio`.
5. Keep the detected Next.js settings and click Deploy.

Vercel provides a free `*.vercel.app` address for a personal project subject to its current plan limits.

## 6. Learn while building

- `app/page.tsx`: React composition, content and reusable sections.
- `components/HeroScene.tsx`: 3D scene, meshes, lights, camera and frame updates.
- `components/HeroMotion.tsx`: GSAP timeline and entrance choreography.
- `components/SmoothScroll.tsx`: requestAnimationFrame and Lenis.
- `components/Reveal.tsx`: ScrollTrigger-based reveal.
- `app/globals.css`: responsive CSS and design tokens.

## Build validation

After installing dependencies, run:

```bash
npm run build
```

If the build fails, share the complete terminal error so it can be diagnosed accurately.
