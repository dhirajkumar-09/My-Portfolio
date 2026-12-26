# Dhiraj Kumar — Space-Exploration Developer Portfolio

A responsive, motion-crafted space-themed developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and an HTML5 **Canvas Starfield** — designed around a deep-space aesthetic (`#050510`, `#792BFF`, `#19BFFF`, `#D65BFF`) with **Unbounded** display typography and **Sora** body text.

---

## Highlights & Features

- **Namaste · Welcome! Launch Sequence** (`LaunchIntro.jsx`): Skippable under-2-second rocket-launch greeting with `Escape` key support and instant bypass when `prefers-reduced-motion: reduce` is enabled.
- **Interactive 3-Layer Canvas Starfield** (`StarfieldCanvas.jsx`): Parallax stars, twinkle cycles, occasional shooting stars, and automatic `visibilitychange` pausing to save CPU/battery when inactive.
- **Custom Cosmic Hero Artwork & Solar Orbit System** (`MissionLaunch.jsx`, `SolarOrbitSystem.jsx`):
  - 3D-tilted multi-planet Canvas solar system with shaded core planet, tilted ring, shimmering asteroid belt, and 6 clickable orbiting section worlds
  - Articulated orbital satellite featuring solar panel reflections, gold thermal foil collar, sweeping comms dish, telemetry LEDs, and pulsing radio waves
  - Floating astronaut with animated waving arm & `"Hi!"` greeting bubble
- **Star Map Drawer, Orbit Radar & Keyboard Navigation** (`StarMapDrawer.jsx`, `Navbar.jsx`): Slide-out HUD panel (`M` shortcut) with clickable Orbit Radar mini-map, 7 shaded sector links, and `1–7` instant section warping.
- **Equipment Workbench & Terminal CLI** (`EquipmentSection.jsx`): Switch seamlessly between the categorized visual workbench and an interactive blueprint CLI terminal (`dhiraj@orbit:~/equipment`) with track filters (`--all`, `--languages`, `--web`, `--tools`, `--core`) and replay support.
- **Floating Mission Guide & Desktop Cosmic Cursor** (`MissionGuide.jsx`, `CosmicCursor.jsx`): Bottom-right portfolio guide widget surfaced from live repo & portfolio data alongside a GPU-lerped desktop pointer ring (`prefers-reduced-motion` aware).
- **Scroll-Linked Flight Path Rail** (`FlightPathProgress.jsx`): Desktop orbital flight path with a spacecraft tracking scroll progress across sections.
- **Real Project Previews & 3D Tilt Cards** (`MissionsSection.jsx`): Browser-framed first-page `.webp` previews with pointer spotlight, diagonal glare, 3D hover tilt, and conic orbit-glow borders.
- **Live GitHub Merged PR Sync** (`useGitHubMergedPRs.js`, `CommunitySection.jsx`): Fetches live merged pull request counts & per-repository breakdowns directly from the GitHub Search API on fresh visits, falling back gracefully to verified baseline data.
- **Interactive Orbital Trajectory Map** (`DestinationsSection.jsx`): Ascent star-chart with spring-animated magnetic reticle locking, lit flight legs, continuous spacecraft path motion, auto-orbit toggle, and mobile vertical rail (`360px+`).
- **Centralized Content Architecture** (`src/data/portfolio.js`): All copy, projects, links, and milestones live in a single data module for easy updates.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework & Build** | React 19, Vite 8 |
| **Styling & Typography** | Tailwind CSS v4 (`@tailwindcss/vite`), `@fontsource/unbounded`, `@fontsource/sora` |
| **Motion & Icons** | Framer Motion (`LazyMotion`), Lucide React, Custom SVGs |
| **Visual Effects** | HTML5 2D Canvas Starfield, GPU-composited CSS Keyframes |

---

## Portfolio Sections

1. **Launch** — Role badge, `"Hello, Earth! I'm Dhiraj Kumar."` intro, CTAs (`Explore My Universe`, `Download Resume`), interactive Solar Orbit canvas, satellite, and waving astronaut.
2. **Explorer** — Bio, **B.Tech CSE (IoT)** at Bakhtiyarpur College of Engineering (`2025–2029`), **Bytes.io Coding Club**, and animated `150+` LeetCode counter.
3. **Equipment** — Dual-mode **Workbench / Terminal CLI** stack explorer (`Languages`, `Web`, `Tools`) plus **Data Structures and Algorithms** core track with self-drawing SVG graph.
4. **Missions** — Featured builds:
   - **[Darpan Sathi](https://darpan-sathi.vercel.app)** ([Code](https://github.com/dhirajkumar-09/DARPAN_Sathi)) — Student wellness platform with AI chat, journaling, and mood tracking (`React`, `Tailwind`, `Node.js`, `Firebase`, `Gemini API`)
   - **[ATS Fraud Detector](https://ats-fraud-detector.vercel.app)** ([Code](https://github.com/dhirajkumar-09/ATS-FRAUD-DETECTOR)) — Finds hidden text and manipulation in PDF resumes (`Next.js`, `FastAPI`)
   - **[TaskFlow](https://taskflow1-olive.vercel.app)** ([Code](https://github.com/dhirajkumar-09/taskflow)) — Real-time collaborative Kanban board (`React`, `Node.js`, `MongoDB`, `Socket.io`)
   - **EventCraft AI** ([Code](https://github.com/dhirajkumar-09/EventCraft_)) — AI planner for Indian celebrations (`React`, `Express`, `Gemini API`)
5. **Community** — **Kharagpur Winter of Code 2026** open-source timeline and live merged PR breakdown.
6. **Destinations** — Interactive 5-waypoint cosmic roadmap from `Java and DSA` to `Becoming an SDE`.
7. **Mission Control** — Direct channels for GitHub, LinkedIn, LeetCode, Email (with one-click copy), and Resume download.

---

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── resume.pdf
│   ├── robots.txt
│   └── previews/
│       ├── ats-fraud-detector.webp
│       ├── darpan-sathi.webp
│       ├── eventcraft-ai.webp
│       └── taskflow.webp
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── portfolio.js
    ├── hooks/
    │   └── useGitHubMergedPRs.js
    └── components/
        ├── AnimatedCounter.jsx
        ├── AnimatedSections.jsx
        ├── BrandIcons.jsx
        ├── CommunitySection.jsx
        ├── CosmicCursor.jsx
        ├── DestinationsSection.jsx
        ├── EquipmentSection.jsx
        ├── ExplorerSection.jsx
        ├── FlightPathProgress.jsx
        ├── LaunchIntro.jsx
        ├── MissionControlSection.jsx
        ├── MissionGuide.jsx
        ├── MissionLaunch.jsx
        ├── MissionsSection.jsx
        ├── Navbar.jsx
        ├── SectionHeader.jsx
        ├── SolarOrbitSystem.jsx
        ├── StarMapDrawer.jsx
        └── StarfieldCanvas.jsx
```

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/dhirajkumar-09/My-Portfolio.git
cd My-Portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production & preview locally
npm run build
npm run preview
```

### Customization Notes
- **Portfolio Content**: Edit `src/data/portfolio.js` to update bio text, skills, project entries, or links.
- **Resume File**: Replace `public/resume.pdf` with your latest PDF resume (`Download Resume` serves `/resume.pdf` as `Dhiraj_Kumar_Resume.pdf`).

---

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `dhirajkumar-09/My-Portfolio`.
2. Keep the default **Vite** framework preset (`Build Command`: `npm run build`, `Output Directory`: `dist`).
3. Click **Deploy** — Vercel will automatically redeploy on future pushes to `main`.

---

## Connect with Dhiraj Kumar

- **GitHub**: [github.com/dhirajkumar-09](https://github.com/dhirajkumar-09)
- **LinkedIn**: [linkedin.com/in/dhiraj-kumar-01b185350](https://www.linkedin.com/in/dhiraj-kumar-01b185350)
- **LeetCode**: [leetcode.com/u/dhirajku0023](https://leetcode.com/u/dhirajku0023)
- **Email**: [dhirajku00021@gmail.com](mailto:dhirajku00021@gmail.com)
