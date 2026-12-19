import { useState } from 'react';
import { resolveAssetUrl } from '../utils/portfolio';

export type PortfolioPage = 'overview' | 'about' | 'projects' | 'skills' | 'contact';

interface HeaderProps {
  displayName: string;
  resumeFile?: string | null;
  activePage: PortfolioPage;
  isCaseStudy: boolean;
  onNavigatePage: (page: PortfolioPage) => void;
}

const NAV_ITEMS: Array<{ id: PortfolioPage; label: string; hash: string }> = [
  { id: 'overview', label: 'Overview', hash: '#/' },
  { id: 'about', label: 'About & Education', hash: '#/about' },
  { id: 'projects', label: 'Projects', hash: '#/projects' },
  { id: 'skills', label: 'Skills & Learning', hash: '#/skills' },
  { id: 'contact', label: 'Contact', hash: '#/contact' },
];

export function Header({
  displayName,
  resumeFile,
  activePage,
  isCaseStudy,
  onNavigatePage,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const resumeUrl = resolveAssetUrl(resumeFile);

  const handleNavClick = (page: PortfolioPage) => {
    setMenuOpen(false);
    onNavigatePage(page);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#/"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
        >
          <span>{displayName}</span>
          <span className="brand-sub">B.E. CSE · KPRIET</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = isCaseStudy
              ? item.id === 'projects'
              : activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-resume-btn"
            >
              View Resume
            </a>
          )}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`nav-mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = isCaseStudy
            ? item.id === 'projects'
            : activePage === item.id;
          return (
            <a
              key={item.id}
              href={item.hash}
              className={`nav-link${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
            >
              {item.label}
            </a>
          );
        })}
        {resumeUrl && (
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
            style={{ alignSelf: 'flex-start' }}
          >
            View Resume
          </a>
        )}
      </nav>
    </header>
  );
}
