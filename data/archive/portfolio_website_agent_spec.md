# Portfolio Website --- Design & Build Specification

**Project owner:** Deva Prasath Kousalya Devi\
**Document type:** Agent-ready website design and implementation brief\
**Version:** 1.0\
**Date:** 19 December 2026

------------------------------------------------------------------------

## 1. Project objective

Build a professional, academic, simple, neat and modern personal
portfolio website for a Computer Science and Engineering student.

The website must communicate:

1.  A strong academic foundation.
2.  Genuine interest in technology and continuous learning.
3.  Practical software-building experience, including experiments and
    hackathon work.
4.  Developing interests in software engineering, AI/ML, systems,
    networking and security.

The website must feel like a thoughtful combination of an **academic
profile** and a **modern engineering portfolio**. It must not look like
a generic developer template, a corporate landing page, or a flashy
student project.

### Primary positioning

Use this headline as the primary professional headline:

> Computer Science & Engineering Student \| Building Practical Software.

A possible supporting statement:

> Building practical software, exploring emerging technologies, and
> learning through experimentation.

Do not replace the headline with an exaggerated or overly specialised
professional title.

------------------------------------------------------------------------

## 2. Design direction

### 2.1 Overall aesthetic

Use a warm, understated, editorial visual language.

The design should be:

-   Professional and academically credible.
-   Minimal, spacious and easy to scan.
-   Contemporary without being trend-dependent.
-   Personal without being informal.
-   Content-first, with projects and evidence receiving priority.
-   Consistent across desktop, tablet and mobile.

Avoid the traditional dark-blue/light-blue technology palette.

### 2.2 Colour palette

Use the following palette as the starting point:

  Role                 Colour               Hex
  -------------------- -------------------- -----------
  Main background      Warm ivory           `#F5F2EA`
  Main text            Graphite             `#292B27`
  Primary accent       Muted olive          `#78816A`
  Secondary accent     Terracotta           `#B87558`
  Borders / dividers   Soft stone           `#DED9CE`
  Card background      Light warm neutral   `#FBF9F4`

Rules:

-   Warm ivory should be the dominant page background.
-   Graphite should be used for headings and body text.
-   Olive should be used sparingly for links, small labels, active
    navigation and selected accents.
-   Terracotta should be a rare secondary accent, not a dominant colour.
-   Use stone for subtle dividers and borders.
-   Maintain accessible text contrast. Adjust colours if needed to meet
    WCAG AA.
-   Do not introduce bright gradients, neon colours or blue technology
    accents.
-   Do not use large areas of dark background.

### 2.3 Typography

Use a restrained type system:

-   **Display / major headings:** `DM Serif Display` or `Lora`.
-   **Body / navigation / UI:** `Inter` or `DM Sans`.
-   **Technical labels / metadata:** `JetBrains Mono`.

Typography rules:

-   Use serif typography for selected large headings to create an
    editorial, academic feel.
-   Use sans-serif typography for paragraphs, navigation, cards and
    controls.
-   Use monospace only for small technical labels, dates, categories or
    metadata.
-   Keep body text highly readable.
-   Avoid excessive font weights, all-caps paragraphs and decorative
    typography.
-   Use a clear and consistent type scale.

### 2.4 Layout and spacing

-   Use a centred content container with a comfortable maximum width of
    approximately `1120–1200px`.
-   Use generous horizontal and vertical whitespace.
-   Use a consistent spacing scale based on multiples of 4 or 8.
-   Use thin borders and subtle surface distinctions instead of heavy
    shadows.
-   Prefer clean grids and aligned content.
-   Avoid oversized rounded cards everywhere.
-   Keep line lengths comfortable for reading.
-   Use section labels and numbering where helpful, such as
    `01 — ABOUT`.

------------------------------------------------------------------------

## 3. Site architecture

Build a single-page main portfolio with section navigation and separate
project case-study pages.

### Main navigation

Recommended navigation:

1.  Home
2.  About
3.  Education
4.  Projects
5.  Skills
6.  Achievements
7.  Learning
8.  Contact

Navigation requirements:

-   Minimal header.
-   Sticky navigation is acceptable if it remains unobtrusive.
-   Active section indication should be subtle.
-   On mobile, use an accessible compact menu.
-   Navigation must work with keyboard controls.
-   Avoid a crowded header.
-   Include a clear resume link only when a verified resume file is
    supplied.

### Main page section order

1.  Hero / Home
2.  About
3.  Education
4.  Projects
5.  Technical Skills & Interests
6.  Hackathons & Achievements
7.  Certifications & Learning
8.  Contact

------------------------------------------------------------------------

## 4. Section specifications

### 4.1 Hero / Home

**Purpose:** Establish identity and direction immediately.

Include:

-   Name: Deva Prasath Kousalya Devi.
-   Primary headline:
    `Computer Science & Engineering Student | Building Practical Software.`
-   A concise supporting introduction.
-   Three interest areas:
    -   Software Engineering
    -   AI & Machine Learning
    -   Systems, Networking & Security
-   Primary action: `Explore Projects`.
-   Secondary action: `View Resume` only if a verified resume file is
    available.
-   Optional profile photograph only if the owner supplies one.

Design:

-   Strong typography and generous whitespace.
-   Simple two-column layout on desktop if a real profile image is
    available.
-   Otherwise use a refined single-column or asymmetric editorial
    layout.
-   On mobile, stack content naturally.
-   Do not use a generic stock portrait or AI-generated person as the
    owner's photograph.
-   Do not add fake statistics, counters or claims.

### 4.2 About

**Purpose:** Present the person's approach and interests in a concise,
credible way.

Organise the content into:

-   **Who I am:** Academic background and current stage.
-   **What interests me:** Technology domains and real-world problems
    that attract attention.
-   **How I work:** Research, experimentation, iterative building and
    learning from limitations.

Writing guidance:

-   Keep the tone confident, grounded and reflective.
-   Avoid generic claims such as "visionary leader", "expert developer"
    or "passionate innovator".
-   Avoid a long autobiography.
-   Do not invent personal stories or motivations.
-   Keep the content editable through a central data file.

### 4.3 Education

**Purpose:** Make academic foundations easy to find.

Use a clean timeline or structured academic record.

Potential entries, subject to the source data supplied by the owner:

-   KPR Institute of Engineering and Technology (KPRIET) --- B.E.
    Computer Science and Engineering.
-   Expected graduation: 2030.
-   Suguna International School --- CBSE.
-   Class 10 and Class 12 academic results.
-   KPR Merit Scholarship.

Display only verified information. Do not infer a college CGPA or add
unverified dates, awards or academic distinctions.

### 4.4 Projects

**Purpose:** This is the central section of the portfolio and should
receive the greatest content depth.

Organise projects into three groups:

1.  **Featured Builds** --- strongest completed or demonstrable work.
2.  **Experiments** --- exploratory, unfinished or in-progress work.
3.  **Challenges & Prototypes** --- hackathon work and coding
    challenges.

Each project card should include:

-   Project title.
-   Category.
-   One-sentence purpose or problem.
-   The owner's actual contribution.
-   Technologies genuinely used.
-   Status label.
-   Available GitHub, live demo or evidence links.

Use restrained status labels such as:

-   Completed
-   Working Prototype
-   Playable
-   In Progress
-   Experimental
-   Idea Stage

Do not imply that an unfinished experiment is a completed product.

#### Project case-study pages

Each project should have its own detail page or route when sufficient
verified information is available.

Recommended case-study structure:

1.  Project overview
2.  Problem / motivation
3.  Proposed solution
4.  My role and contribution
5.  Tools and technologies
6.  Design / architecture / approach
7.  Implementation and key features
8.  Results and evidence
9.  Limitations and unfinished work
10. What I learned
11. Repository / demo / supporting links

Important attribution rules:

-   Distinguish the owner's work from AI-assisted implementation.
-   Distinguish individual work from team work.
-   Attribute teammates' contributions to teammates.
-   Do not claim independent implementation of code that was generated
    or substantially produced by an AI tool.
-   Do not invent performance metrics, user counts, deployment status or
    outcomes.
-   If there is no evidence link, do not fabricate one.
-   Use actual screenshots, diagrams or repository links only when
    supplied and verified.

### 4.5 Technical Skills & Interests

**Purpose:** Show current foundations and areas of exploration without
overstating proficiency.

Use clearly separated groups:

-   Technical Foundations
-   Development Exposure
-   Tools & Platforms
-   Areas of Exploration

The data source should distinguish proficiency from exposure. For
example, do not display a technology as an advanced skill simply because
it appeared in a project.

Design:

-   Use clean text groupings or compact tags.
-   Avoid percentage bars and circular skill meters.
-   Avoid rating skills out of 100.
-   Avoid a wall of logos.
-   Keep the distinction between "used", "familiar with" and "currently
    exploring".

### 4.6 Hackathons & Achievements

**Purpose:** Present participation, contributions and outcomes
accurately.

Use a chronological timeline or compact structured cards.

Each entry may include:

-   Event name.
-   Project / challenge name.
-   Date or year, if verified.
-   Team size, if verified.
-   Role and actual contribution.
-   Outcome / selection status.
-   Supporting link or evidence, if available.

Clearly distinguish:

-   Working prototype.
-   Idea submission.
-   Team participation.
-   Presentation contribution.
-   Individual coding challenge.
-   Selected / not selected / result pending.

Do not inflate leadership, technical ownership or competition outcomes.

### 4.7 Certifications & Learning

**Purpose:** Show structured learning without making the section
dominate the site.

Each entry should include:

-   Course or certification title.
-   Issuing organisation.
-   Completion status.
-   Year, if verified.
-   Certificate URL or document, if available.

Use accurate status labels such as:

-   Completed
-   In Progress
-   Started
-   Explored
-   Certificate Pending Verification

Do not present a course as a certification unless the credential was
actually awarded. Do not invent certificate IDs or links.

### 4.8 Contact

**Purpose:** Provide a simple and professional way to connect.

Include only verified contact information:

-   Email.
-   GitHub.
-   LinkedIn.
-   Resume link, if available.

Suggested closing line:

> Always open to learning, collaborating and exploring meaningful
> engineering problems.

Do not invent email addresses, social handles or contact links.

------------------------------------------------------------------------

## 5. Visual components

Create a small, consistent component system.

### Header

-   Wordmark or name on the left.
-   Navigation on the right.
-   Thin bottom divider.
-   Subtle active state.
-   Responsive mobile navigation.

### Section heading

Each section may use:

-   Small numbered eyebrow label.
-   Main heading.
-   Optional one-sentence introduction.
-   Consistent vertical spacing.

### Project card

-   Project name.
-   Category / status.
-   Short description.
-   Contribution summary.
-   Technology labels.
-   Text links for repository or demo.

Cards should be simple, with subtle borders and restrained hover
transitions.

### Timeline item

-   Date or period.
-   Institution / event / credential.
-   Role or qualification.
-   Short supporting detail.

### Buttons and links

-   Use clear text labels.
-   Primary action may use olive.
-   Secondary action should be quiet and outlined or text-only.
-   Use visible focus states.
-   Do not use button styling for every link.

### Footer

-   Name.
-   Small copyright line.
-   GitHub / LinkedIn links where verified.
-   Minimal closing layout.

------------------------------------------------------------------------

## 6. Imagery and media

Prioritise authentic evidence over decorative imagery.

Use:

-   Actual project screenshots.
-   Actual hardware prototype photographs.
-   Actual event photographs, where available and appropriate.
-   Diagrams created for the project, if accurate.
-   Real repository or demo previews.

Avoid:

-   Generic stock images of programmers.
-   Fake dashboards.
-   Decorative technology imagery unrelated to the work.
-   AI-generated screenshots presented as real project evidence.
-   Images that imply a feature was implemented when it was not.

If an image is not available, use a typographic project cover or a
simple neutral placeholder. Do not block the website build while waiting
for imagery.

All images must have appropriate alternative text. Optimise image sizes
and use responsive image handling.

------------------------------------------------------------------------

## 7. Motion and interaction

Use restrained motion only:

-   Small fade or translate transitions on section entry.
-   Subtle hover states on project cards and links.
-   Smooth anchor scrolling, respecting reduced-motion preferences.
-   No autoplay video or audio.
-   No distracting particle backgrounds.
-   No large parallax effects.
-   No cursor-following effects.
-   No excessive 3D elements.

The site must remain fast and usable if animations are disabled.

------------------------------------------------------------------------

## 8. Responsive behaviour

The website must work well on:

-   Large desktop screens.
-   Standard laptop screens.
-   Tablets.
-   Mobile phones.

Requirements:

-   No horizontal overflow.
-   Navigation adapts to smaller screens.
-   Project cards stack cleanly.
-   Typography scales fluidly.
-   Touch targets are comfortable.
-   Images retain appropriate aspect ratios.
-   Case-study content remains readable.
-   No important information is available only through hover.

------------------------------------------------------------------------

## 9. Accessibility and quality

Implement:

-   Semantic HTML landmarks.
-   Correct heading hierarchy.
-   Keyboard-accessible navigation and controls.
-   Visible focus indicators.
-   Sufficient colour contrast.
-   Descriptive link text.
-   Alt text for meaningful images.
-   Reduced-motion support.
-   Form labels if a contact form is implemented.
-   Accessible status labels.

Avoid unnecessary contact forms if a simple email link is sufficient.

------------------------------------------------------------------------

## 10. Technical implementation guidance

The exact stack may be selected by the coding agent based on the
existing repository. Do not replace a functioning project stack without
a clear reason.

Implementation principles:

-   Use reusable components.
-   Keep content separate from presentation.
-   Store portfolio content in a central structured data file, such as
    `portfolio-data.ts` or `portfolio-data.json`.
-   Keep project case studies data-driven where practical.
-   Use maintainable, readable code.
-   Avoid unnecessary dependencies.
-   Use optimised assets.
-   Add page metadata and social preview metadata.
-   Ensure direct navigation to project detail pages works after
    deployment.
-   Ensure the site can be deployed to a standard static hosting
    platform such as GitHub Pages or Vercel, depending on the chosen
    stack.
-   Do not add backend infrastructure unless a real feature requires it.

Suggested component structure:

``` text
src/
  components/
    Header
    Footer
    SectionHeading
    ProjectCard
    TimelineItem
    SkillGroup
    StatusLabel
  sections/
    Hero
    About
    Education
    Projects
    Skills
    Achievements
    Learning
    Contact
  data/
    portfolio-data
    projects
  pages/
    Home
    ProjectDetail
  styles/
    tokens
    global
```

This is a suggested structure, not a requirement to force into an
existing codebase.

------------------------------------------------------------------------

## 11. Content integrity rules --- mandatory

The portfolio is a factual professional record. Accuracy is more
important than making the site appear impressive.

The coding agent must:

1.  Use only information supplied in the portfolio master record or
    explicitly confirmed by the owner.
2.  Never invent achievements, results, dates, credentials, skills,
    project features or links.
3.  Never convert an experiment into a completed project.
4.  Never claim a team project as entirely individual work.
5.  Clearly describe AI-assisted development when relevant.
6.  Distinguish the owner's contribution from teammates' contributions.
7.  Preserve incomplete or unsuccessful aspects when they are relevant
    to an honest case study.
8.  Avoid fake statistics, skill percentages and inflated claims.
9.  Use placeholders for missing information rather than making
    assumptions.
10. Do not start asking the owner for additional personal or project
    data as part of this design implementation task. Use the current
    source material and leave clearly marked placeholders for missing
    content.

If two source documents conflict, do not silently resolve the conflict.
Flag it for owner review.

------------------------------------------------------------------------

## 12. Suggested homepage wireframe

``` text
┌──────────────────────────────────────────────────────────────┐
│ DEVA PRASATH             About  Education  Projects  Contact  │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  COMPUTER SCIENCE & ENGINEERING                               │
│                                                              │
│  Building practical software.                                │
│  Exploring what comes next.                                  │
│                                                              │
│  Computer Science & Engineering Student |                    │
│  Building Practical Software.                                │
│                                                              │
│  [ Explore Projects ]  [ View Resume ]                       │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│  01 — ABOUT                                                  │
│  A concise professional introduction                         │
├──────────────────────────────────────────────────────────────┤
│  02 — EDUCATION                                              │
│  Academic record and scholarship                             │
├──────────────────────────────────────────────────────────────┤
│  03 — SELECTED PROJECTS                                      │
│  Featured project cards                                      │
│  [Project] [Project] [Project]                                │
│  Experiments and challenges                                  │
├──────────────────────────────────────────────────────────────┤
│  04 — TECHNICAL SKILLS & INTERESTS                           │
│  Foundations | Exposure | Exploration                         │
├──────────────────────────────────────────────────────────────┤
│  05 — HACKATHONS & ACHIEVEMENTS                              │
│  Timeline / structured entries                               │
├──────────────────────────────────────────────────────────────┤
│  06 — CERTIFICATIONS & LEARNING                              │
│  Compact credential list                                     │
├──────────────────────────────────────────────────────────────┤
│  07 — CONTACT                                                │
│  Email | GitHub | LinkedIn                                   │
├──────────────────────────────────────────────────────────────┤
│  DEVA PRASATH                                  © 2026         │
└──────────────────────────────────────────────────────────────┘
```

------------------------------------------------------------------------

## 13. Build sequence

Implement in this order:

1.  Inspect the existing repository and identify its framework, routing,
    styling and deployment setup.
2.  Preserve existing working functionality unless a change is
    necessary.
3.  Establish design tokens: colours, typography, spacing, borders and
    breakpoints.
4.  Build the header, navigation and page shell.
5.  Build the homepage sections in the specified order.
6.  Build reusable project cards and project detail layouts.
7.  Connect content to a central data source.
8.  Add responsive behaviour and accessibility.
9.  Add verified screenshots and links where available.
10. Test navigation, mobile layout, keyboard access, loading performance
    and deployment routing.
11. Check all visible claims against the source material.
12. Provide a concise completion report with files changed, features
    built, tests performed and any placeholders remaining.

------------------------------------------------------------------------

## 14. Definition of done

The website is ready when:

-   It has a coherent warm editorial design and avoids the traditional
    blue technology palette.
-   It looks professional, academic, simple and neat.
-   All main sections are present and navigable.
-   Project cards and case-study layouts are reusable.
-   The site is responsive on mobile and desktop.
-   Typography, spacing, borders and colours are consistent.
-   Content is separated from UI components.
-   No unverified claims, fake metrics or invented links appear.
-   Accessibility basics are implemented.
-   The site builds successfully and can be deployed using the selected
    hosting setup.
-   Missing information is represented with unobtrusive placeholders,
    not fabricated content.

------------------------------------------------------------------------

## 15. Final instruction to the coding agent

Treat this document as the design and implementation specification.

The goal is not to create the most visually complicated portfolio. The
goal is to create a clear, distinctive and credible professional website
that presents an emerging engineer's academic foundation, practical
work, curiosity and development honestly.

**Prioritise clarity, credibility, consistency, responsiveness and
maintainability over visual effects.**
