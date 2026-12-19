import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, type PortfolioPage } from './components/Header';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutSection } from './sections/AboutSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { LearningSection } from './sections/LearningSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import type { PortfolioData } from './types/portfolio';

type RouteState =
  | { kind: 'page'; page: PortfolioPage; subAnchor?: string }
  | { kind: 'project'; projectId: string };

function parseRouteFromHash(hash: string): RouteState {
  const projectMatch = hash.match(/^#\/projects\/([^/?#]+)$/);
  if (projectMatch) {
    return { kind: 'project', projectId: decodeURIComponent(projectMatch[1]) };
  }

  switch (hash) {
    case '#/about':
    case '#about':
    case '#education':
      return { kind: 'page', page: 'about' };
    case '#/projects':
    case '#projects':
      return { kind: 'page', page: 'projects' };
    case '#/skills':
    case '#skills':
      return { kind: 'page', page: 'skills' };
    case '#/achievements':
    case '#achievements':
      return { kind: 'page', page: 'skills', subAnchor: 'achievements' };
    case '#/learning':
    case '#learning':
      return { kind: 'page', page: 'skills', subAnchor: 'learning' };
    case '#/contact':
    case '#contact':
      return { kind: 'page', page: 'contact' };
    default:
      return { kind: 'page', page: 'overview' };
  }
}

function pageToHash(page: PortfolioPage): string {
  return page === 'overview' ? '#/' : `#/${page}`;
}

export function App() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [route, setRoute] = useState<RouteState>(() =>
    parseRouteFromHash(window.location.hash),
  );

  useEffect(() => {
    let cancelled = false;
    fetch('./data/portfolio-data.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load portfolio data (${res.status})`);
        }
        return res.json() as Promise<PortfolioData>;
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load portfolio data.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash(window.location.hash);
      setRoute(next);
      if (next.kind === 'page' && next.subAnchor) {
        setTimeout(() => {
          document.getElementById(next.subAnchor!)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeProject =
    data && route.kind === 'project'
      ? data.projects.find((p) => p.id === route.projectId) ?? null
      : null;

  const activePage: PortfolioPage =
    route.kind === 'page' ? route.page : 'projects';

  useEffect(() => {
    if (!data) return;
    if (activeProject) {
      document.title = `${activeProject.title} — ${data.identity.displayName}`;
      return;
    }
    const pageLabels: Record<PortfolioPage, string> = {
      overview: 'Portfolio',
      about: 'About & Education',
      projects: 'Projects',
      skills: 'Skills, Hackathons & Learning',
      contact: 'Contact',
    };
    document.title = `${data.identity.name} — ${pageLabels[activePage]}`;
  }, [data, activeProject, activePage]);

  // Top scroll progress bar
  useEffect(() => {
    if (!data) return;

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [data, route]);

  // Subtle cursor-tracking warm radial border glow on cards
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }

    let lastCard: HTMLElement | null = null;
    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest('.card') as HTMLElement | null;
      if (lastCard && lastCard !== card) {
        lastCard.style.setProperty('--spotlight-opacity', '0');
      }
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        card.style.setProperty('--spotlight-opacity', '1');
      }
      lastCard = card;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const navigateToPage = (page: PortfolioPage) => {
    window.location.hash = pageToHash(page);
    setRoute({ kind: 'page', page });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openProject = (id: string) => {
    window.location.hash = `#/projects/${encodeURIComponent(id)}`;
    setRoute({ kind: 'project', projectId: id });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (error) {
    return (
      <main className="container" style={{ paddingBlock: '64px' }}>
        <div className="card">
          <h1 className="card-title">Unable to load portfolio data</h1>
          <p className="muted-text" style={{ margin: 0 }}>
            {error}
          </p>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="container" style={{ paddingBlock: '64px' }}>
        <p className="mono-meta">Loading portfolio…</p>
      </main>
    );
  }

  return (
    <>
      <div
        className="site-bg-layer"
        style={{ backgroundImage: "url('./assets/site-background.jpg')" }}
        aria-hidden="true"
      />

      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header
        displayName={data.identity.displayName}
        resumeFile={data.resume?.file}
        activePage={activePage}
        isCaseStudy={Boolean(activeProject)}
        onNavigatePage={navigateToPage}
      />

      <main id="main-content" key={activeProject ? `project-${activeProject.id}` : `page-${activePage}`}>
        {activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            allProjects={data.projects}
            onBackToProjects={() => navigateToPage('projects')}
            onOpenProject={openProject}
          />
        ) : activePage === 'about' ? (
          <>
            <AboutSection identity={data.identity} interests={data.interests} />
            <EducationSection education={data.education} />
          </>
        ) : activePage === 'projects' ? (
          <ProjectsSection projects={data.projects} onOpenProject={openProject} />
        ) : activePage === 'skills' ? (
          <>
            <div className="subpage-jump-bar">
              <div className="container subpage-jump-inner">
                <span className="mono-meta">Jump to:</span>
                <button
                  type="button"
                  className="filter-pill"
                  onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Skills & Interests
                </button>
                <button
                  type="button"
                  className="filter-pill"
                  onClick={() =>
                    document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Hackathons & Achievements
                </button>
                <button
                  type="button"
                  className="filter-pill"
                  onClick={() => document.getElementById('learning')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Certifications & Learning
                </button>
              </div>
            </div>
            <SkillsSection skills={data.skills} interests={data.interests} />
            <AchievementsSection
              events={data.events}
              projects={data.projects}
              onOpenProject={openProject}
            />
            <LearningSection credentials={data.credentials} />
          </>
        ) : activePage === 'contact' ? (
          <ContactSection contact={data.contact} resumeFile={data.resume?.file} />
        ) : (
          <HomePage
            data={data}
            onOpenProject={openProject}
            onNavigatePage={navigateToPage}
          />
        )}
      </main>

      <Footer
        name={data.identity.name}
        contact={data.contact}
        lastUpdated={data.lastUpdated}
      />
    </>
  );
}

export default App;
