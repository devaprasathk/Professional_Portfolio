# AGENTS.md — Portfolio Maintenance & Build Instructions

## Source of Truth
1. `data/PORTFOLIO_MASTER.md` is the authoritative human-readable master record.
2. `data/portfolio-data.json` is the structured subset used by website UI components.
3. Historical snapshots live in `data/archive/` — never silently delete prior versions when bumping versions (`v1.1` → `v1.2`).

## Data Integrity Rules (Mandatory)
- **Never fabricate** achievements, metrics, repository URLs, live demos, completion dates, or screenshots.
- **Respect exclusions** recorded in Sections 7 & 8 of `data/PORTFOLIO_MASTER.md` (Cisco CCNA, PayPal AI Hackathon, Embarko Student Challenge, Techfest 2026, college induction workshop, Microsoft × FITT Unnati AI Hackathon, AakashNet). Never re-add them from external context.
- **Preserve teammate privacy:** Do not publish teammates' full names for Smart India Hackathon 2026. Check teammate consent before publishing group photos (`assets/projects/01-aegis-cap/photos/aegis-cap-team-ignivolt.jpg` and `aegis-cap-demo-judging-2026-12-05.jpg`), and consider whether to keep/crop the GPS Map Camera coordinate overlay.
- **Distinguish contribution types:** Clearly label AI-assisted work, teammate builds (*Mars Sentinel Map*), early school experiments (*ChemTrack*), unfinished builds (*TypeDev*, *MarsNav*, *CV Translator*), and ideas (*Smart Water Purification*).
- **Do not inflate skills:** Keep recorded proficiency labels from Section 5 unless explicitly updated by the user.
- **Separate credential labels:** Never render `Registered, not yet started`, `Started, not yet proceeded`, or `Participation certificate` items as certified credentials.

## Folder Conventions
- Store downloadable certificates in `assets/certificates/completed/`, Credly/completion badges in `assets/certificates/badges/`, and workshop/event participation records in `assets/certificates/participation/`.
- Store project media in `assets/projects/<nn-slug>/photos/` or `screenshots/` and PDFs/reports in `docs/`.
- Keep filenames lowercase, hyphenated, and dated where applicable (`provider-course-YYYY-MM-DD.pdf`).
- Move files from `uploads-pending/` into their proper folders after updating both `PORTFOLIO_MASTER.md` and `portfolio-data.json`.

## Website Build & Deployment Guidelines
- Place site source code in `src/` (modular components separated from `data/portfolio-data.json`).
- Do not hardcode personal details across UI components; read from `data/portfolio-data.json`.
- Only render links (`repoUrl`, `demoUrl`, `verificationUrl`, `x`) when non-null.
- Keep design clean, minimal, accessible, and mobile-responsive with subtle interactions and clear project status badges. Avoid inflated skill bars, fake stats, or excessive 3D/animation clutter.
- Check GitHub Pages compatibility (relative paths / configured base URL) if deploying to GitHub Pages.
