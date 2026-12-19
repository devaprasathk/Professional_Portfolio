# Portfolio Website — Design & Build Specification

**Project owner:** Deva Prasath Kousalya Devi  
**Document type:** Agent-ready website design and implementation brief  
**Version:** 1.1 (Updated for `deva-prasath-portfolio/` archive & progressive updates)  
**Date:** 19 December 2026

---

## 1. Project objective

Build a professional, academic, simple, neat and modern personal portfolio website for a Computer Science and Engineering student.

The website must communicate:

1. A strong academic foundation.
2. Genuine interest in technology and continuous learning.
3. Practical software-building experience, including experiments and hackathon work.
4. Developing interests in software engineering, AI/ML, systems, networking and security.

The website must feel like a thoughtful combination of an **academic profile** and a **modern engineering portfolio**. It must not look like a generic developer template, a corporate landing page, or a flashy student project.

### Primary positioning

Use this headline as the primary professional headline:

> Computer Science & Engineering Student | Building Practical Software.

A possible supporting statement:

> Building practical software, exploring emerging technologies, and learning through experimentation.

Do not replace the headline with an exaggerated or overly specialised professional title.

---

## 2. Design direction

### 2.1 Overall aesthetic

Use a warm, understated, editorial visual language.

The design should be:

- Professional and academically credible.
- Minimal, spacious and easy to scan.
- Contemporary without being trend-dependent.
- Personal without being informal.
- Content-first, with projects and evidence receiving priority.
- Consistent across desktop, tablet and mobile.

Avoid the traditional dark-blue/light-blue technology palette.

### 2.2 Colour palette

| Role | Colour | Hex |
|---|---|---|
| Main background | Warm ivory | `#F5F2EA` |
| Main text | Graphite | `#292B27` |
| Primary accent | Muted olive | `#78816A` |
| Secondary accent | Terracotta | `#B87558` |
| Borders / dividers | Soft stone | `#DED9CE` |
| Card background | Light warm neutral | `#FBF9F4` |

Rules:

- Warm ivory should be the dominant page background.
- Graphite should be used for headings and body text.
- Olive should be used sparingly for links, small labels, active navigation and selected accents.
- Terracotta should be a rare secondary accent, not a dominant colour.
- Use stone for subtle dividers and borders.
- Maintain accessible text contrast. Adjust colours if needed to meet WCAG AA.
- Do not introduce bright gradients, neon colours or blue technology accents.
- Do not use large areas of dark background.

### 2.3 Typography

Use a restrained type system:

- **Display / major headings:** `DM Serif Display` or `Lora`.
- **Body / navigation / UI:** `Inter` or `DM Sans`.
- **Technical labels / metadata:** `JetBrains Mono`.

Typography rules:

- Use serif typography for selected large headings to create an editorial, academic feel.
- Use sans-serif typography for paragraphs, navigation, cards and controls.
- Use monospace only for small technical labels, dates, categories or metadata.
- Keep body text highly readable.
- Avoid excessive font weights, all-caps paragraphs and decorative typography.
- Use a clear and consistent type scale.

### 2.4 Layout and spacing

- Use a centred content container with a comfortable maximum width of approximately `1120–1200px`.
- Use generous horizontal and vertical whitespace.
- Use a consistent spacing scale based on multiples of 4 or 8.
- Use thin borders and subtle surface distinctions instead of heavy shadows.
- Prefer clean grids and aligned content.
- Avoid oversized rounded cards everywhere.
- Keep line lengths comfortable for reading.
- Use section labels and numbering where helpful, such as `01 — ABOUT`.

---

## 3. Site architecture

Build a single-page main portfolio with section navigation and separate project case-study pages.

### Main navigation

1. Home
2. About
3. Education
4. Projects
5. Skills
6. Achievements
7. Learning
8. Contact

Navigation requirements:

- Minimal header.
- Sticky navigation is acceptable if it remains unobtrusive.
- Active section indication should be subtle.
- On mobile, use an accessible compact menu.
- Navigation must work with keyboard controls.
- Avoid a crowded header.
- Render the `View Resume` link **only** when a verified resume PDF exists (`assets/resume/`).

### Main page section order

1. Hero / Home
2. About
3. Education
4. Projects
5. Technical Skills & Interests
6. Hackathons & Achievements
7. Certifications & Learning
8. Contact

---

## 4. Section specifications

### 4.1 Hero / Home

- Name: Deva Prasath Kousalya Devi.
- Primary headline: `Computer Science & Engineering Student | Building Practical Software.`
- Concise supporting introduction.
- Three interest areas: Software Engineering; AI & Machine Learning; Systems, Networking & Security.
- Primary action: `Explore Projects`.
- Secondary action: `View Resume` (auto-hidden when `resume.file` is `null`).
- Optional profile photograph only if `assets/profile/` contains a real photo.
- Do not use stock portraits, AI-generated people, or fake statistics/counters.

### 4.2 About

- **Who I am:** Academic background and current stage.
- **What interests me:** Technology domains and real-world problems.
- **How I work:** Research, experimentation, iterative building and learning from limitations.
- Tone: confident, grounded, reflective; avoid exaggerated labels.
- Keep content editable through `data/portfolio-data.json`.

### 4.3 Education

- KPR Institute of Engineering and Technology (KPRIET) — B.E. Computer Science and Engineering (expected 2030).
- Suguna International School — CBSE (Class 10: 488/500, 97.6%; Class 12: 475/500, 95%).
- KPR Merit Scholarship (₹50,000; eligibility note preserved without implying an achieved CGPA).

### 4.4 Projects

Organise projects into three groups using the `bucket` field from `data/portfolio-data.json`:

1. **Featured Builds (`featured`)** — `01-aegis-cap`, `02-living-ecosystem`, `03-repair-the-rule`.
2. **Experiments (`experiments`)** — `04-marsnav`, `05-typedev`, `06-chemtrack`, `07-cv-archaeological-text-translator`.
3. **Challenges & Prototypes (`challenges` / `hackathons`)** — `08-hackerrank-orchestrate`, `09-mars-sentinel-map`, `10-smart-water-purification`.

Each project card includes:

- Project title, category, status label, one-sentence purpose/problem.
- Owner's actual contribution and technologies genuinely used.
- Available `repoUrl`, `demoUrl`, or local asset links (`photos`, `screenshots`, `docs`). **Hide missing links gracefully** instead of showing dead links or "Coming soon" buttons.

Status labels: `Completed`, `Working Prototype`, `Playable`, `In Progress`, `Experimental`, `Idea Stage`.

#### Project case-study pages

1. Project overview
2. Problem / motivation
3. Proposed solution
4. My role and contribution (distinguishing personal, teammate, and AI-assisted work)
5. Tools and technologies
6. Design / architecture / approach
7. Implementation and key features
8. Results and evidence (only verified files/links)
9. Limitations and unfinished work
10. What I learned
11. Repository / demo / supporting links

### 4.5 Technical Skills & Interests

Clearly separated groups:

- Technical Foundations
- Development Exposure
- Tools & Platforms
- Areas of Exploration

Use clean text groupings or compact tags—no percentage bars, circular meters, or `/100` ratings.

### 4.6 Hackathons & Achievements

Chronological timeline or compact structured cards mapped from `data/portfolio-data.json` (`events`). Clearly distinguish working prototype, idea submission, team participation, presentation contribution, and coding challenge.

**Privacy & Exclusion Rules:**
- Respect all exclusions recorded in `data/PORTFOLIO_MASTER.md` (do not add Cisco CCNA, PayPal AI Hackathon, Embarko, Techfest 2026, college induction workshop, Microsoft × FITT, or AakashNet).
- Do not publish teammates' full names for Smart India Hackathon 2026.

### 4.7 Certifications & Learning *(Aligned with `assets/certificates/`)*

Group credentials dynamically to mirror the exact folder structure inside `deva-prasath-portfolio/assets/certificates/`:

| UI Subsection | Archive Folder | `portfolio-data.json` Label(s) | Currently On File |
|---|---|---|---|
| **Verified Digital Badges** | `assets/certificates/badges/` | `Certified / Digital badge`, `Completion badge` | Pending drop-in (Cisco Intro to Cyber, IBM AI Fundamentals, Claude Code 101) |
| **Completed Courses** | `assets/certificates/completed/` | `Course completed (certificate attached)`, `Course completed, certificate pending` | ✓ `mathworks-matlab-onramp-2026-09-26.pdf` (+ `.jpg`), `coddy-c-fundamentals-2026-07-24.pdf`, `coddy-c-logic-and-flow-2026-10-04.pdf` |
| **Workshops & Participation** | `assets/certificates/participation/` | `Participation certificate` | ✓ `kpriet-bug-busters-matlab-2026-09-26.pdf` (+ pending EC-Council workshop, Hackathon 5.O) |
| **Currently Learning / Registered** | *(no file required)* | `Started, not yet proceeded`, `Registered, not yet started` | Cisco Packet Tracer, IBM Data Fundamentals, EC-Council AI\|E Course, AWS Data Storage & Foundations |

Rendering rules for credentials:

- Display a **"View Certificate"** link/modal **only** when `localFile` or `verificationUrl` is non-null.
- Never show broken PDF links or render `Registered, not yet started` / `Started, not yet proceeded` / `Participation certificate` items as certified credentials.
- If `previewImage` is present (e.g., MATLAB Onramp `.jpg`), show a subtle thumbnail preview; otherwise render a clean typographic card with issue date and provider.

### 4.8 Contact

Include only verified contact information from `data/portfolio-data.json`:

- Email (`devprasath2005@gmail.com`)
- GitHub (`https://github.com/devaprasathk`)
- LinkedIn (`https://www.linkedin.com/in/deva-prasath-k-34b8a142b`)
- LeetCode (`https://leetcode.com/u/76WKwEQC1m/`)
- HackerRank (`https://www.hackerrank.com/profile/devprasath2005`)
- X (Twitter) — hidden automatically until `contact.profiles.x` is populated.
- Resume link — hidden automatically until a verified file is placed in `assets/resume/`.

Suggested closing line:

> Always open to learning, collaborating and exploring meaningful engineering problems.

---

## 5. Progressive Update Architecture (Zero-Friction Future Uploads)

Because attaching every certificate, screenshot, and report upfront is tedious, the site **must be built so the owner can launch immediately with partial data and add files later in seconds**.

### 5.1 Graceful degradation rules (mandatory)

- **Null-safe rendering:** Every optional field (`localFile`, `previewImage`, `verificationUrl`, `repoUrl`, `demoUrl`, `photos`, `resume`, `profileImage`, `x`) must be treated as optional. When `null` or empty:
  - Hide action buttons/links (`View Certificate`, `Live Demo`, `View Resume`) cleanly—no dead links or broken icons.
  - For projects without screenshots/photos, render a **typographic editorial cover** (project number, title, category, muted stone border) instead of a broken `<img>` tag.
  - For credentials without a PDF yet, show a subtle status label such as `Document pending` or `Badge claimed · link pending`.
- **Single source of truth:** All UI components read strictly from `data/portfolio-data.json`. The owner should **never** have to edit HTML/JSX/TSX just to add a certificate or screenshot.

### 5.2 Simple 2-step workflow for adding files later

1. **Drop the file** into the matching folder (or simply into `uploads-pending/`):
   - Completed course PDF → `assets/certificates/completed/`
   - Credly / completion badge → `assets/certificates/badges/`
   - Workshop / event cert → `assets/certificates/participation/`
   - Project photo / screenshot → `assets/projects/<nn-slug>/photos/` or `screenshots/`
   - Report / deck → `assets/projects/<nn-slug>/docs/`
   - Resume → `assets/resume/`
2. **Update one JSON field** in `data/portfolio-data.json` (set `localFile`, `verificationUrl`, `repoUrl`, or `demoUrl` from `null` to the path/URL). On the next build/deploy, the button, thumbnail, or preview automatically appears.

*(Optional enhancement for Vite/React builds: use a tiny `public/` or asset-copy script so `assets/` paths work identically in local dev and on GitHub Pages.)*

---

## 6. Visual components, imagery, motion & accessibility

- **Components:** `Header`, `Footer`, `SectionHeading`, `ProjectCard`, `TimelineItem`, `SkillGroup`, `StatusLabel`, `CredentialCard`.
- **Imagery:** Authentic evidence only (`assets/projects/01-aegis-cap/photos/` already contains 4 real photos). Check teammate consent and decide whether to crop/keep the GPS Map Camera overlay on `aegis-cap-demo-judging-2026-12-05.jpg` before public launch.
- **Motion:** Subtle fade/translate on entry, restrained hover states, smooth scrolling respecting `prefers-reduced-motion`. No parallax, particle backgrounds, autoplay media, or 3D clutter.
- **Responsive & Accessible:** Mobile-first, no horizontal overflow, semantic HTML landmarks, keyboard navigation, visible focus states, WCAG AA contrast, descriptive `alt` text.

---

## 7. Repository layout (aligned with `deva-prasath-portfolio/`)

```text
deva-prasath-portfolio/
├── README.md
├── AGENTS.md
├── data/
│   ├── PORTFOLIO_MASTER.md          ← Human-readable source of truth (v1.1)
│   ├── portfolio-data.json          ← Machine-readable data consumed by the site
│   └── archive/PORT_DATA_v1.0.md    ← Historical backup
├── assets/
│   ├── profile/                     ← Optional headshot
│   ├── resume/                      ← Master resume PDF
│   ├── certificates/
│   │   ├── badges/                  ← Digital & completion badges
│   │   ├── completed/               ← Course completion certificates
│   │   └── participation/           ← Workshop & event participation certs
│   ├── projects/                    ← 01-aegis-cap … 10-smart-water-purification
│   └── hackathons/                  ← Event posters & extra media
├── uploads-pending/                 ← Quick dropbox for unsorted future files
└── src/
    ├── components/
    ├── sections/
    ├── pages/
    └── styles/
```

---

## 8. Content integrity rules & definition of done

1. Use only verified data from `data/PORTFOLIO_MASTER.md` and `data/portfolio-data.json`.
2. Never fabricate achievements, URLs, certificate IDs, dates, metrics, or screenshots.
3. Preserve distinctions between personal, teammate, and AI-assisted work, and keep unfinished experiments honestly labeled.
4. Confirm the site builds cleanly and looks complete **even when optional media/certificate paths are `null`**, so Deva Prasath can launch now and progressively drop files into `assets/` later.