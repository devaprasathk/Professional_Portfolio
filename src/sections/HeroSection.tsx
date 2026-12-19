import { useState } from 'react';
import { TechMarquee } from '../components/TechMarquee';
import type { PortfolioData } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/portfolio';

interface HeroSectionProps {
  identity: PortfolioData['identity'];
  skills: PortfolioData['skills'];
  githubUrl?: string | null;
  profileImage?: string | null;
  resumeFile?: string | null;
  onExploreProjects: () => void;
}

const FOCUS_AREAS = [
  'Software Engineering',
  'AI & Machine Learning',
  'Systems, Networking & Security',
];

export function HeroSection({
  identity,
  skills,
  githubUrl,
  profileImage,
  resumeFile,
  onExploreProjects,
}: HeroSectionProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const photoUrl = resolveAssetUrl(profileImage);
  const resumeUrl = resolveAssetUrl(resumeFile);
  const showPhoto = Boolean(photoUrl && !photoFailed);

  const headlineParts = identity.headline.split('|').map((s) => s.trim());

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className={`hero-grid${showPhoto ? ' has-photo' : ''}`}>
          <div>
            <div className="editorial-terminal" aria-label="Developer status banner">
              <div className="editorial-terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <code className="editorial-code-line">
                <span className="code-kw">#define</span> FOCUS{' '}
                <span className="code-str">"Building Practical Software"</span>
              </code>
              <code className="editorial-code-line">
                <span className="code-cmd">git status</span>{' '}
                <span className="code-comment">
                  // {identity.academicStatus} · {identity.location}
                </span>
                <span className="terminal-cursor" aria-hidden="true">
                  ▋
                </span>
              </code>
            </div>

            <h1 className="hero-name">{identity.name}</h1>

            <div className="hero-headline-decorated">
              {headlineParts.length === 2 ? (
                <>
                  <span className="headline-role">{headlineParts[0]}</span>
                  <span className="headline-sep" aria-hidden="true">
                    |
                  </span>
                  <span className="headline-action">{headlineParts[1]}.</span>
                </>
              ) : (
                <span>{identity.headline}.</span>
              )}
            </div>

            <p className="hero-lead">{identity.positioning}</p>

            <div className="hero-pillars" aria-label="Core focus areas">
              {FOCUS_AREAS.map((area) => (
                <span key={area} className="pillar-tag">
                  {area}
                </span>
              ))}
            </div>

            <div className="hero-actions">
              <a
                href="#/projects"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreProjects();
                }}
              >
                Explore Projects →
              </a>
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub ↗
                </a>
              )}
              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  View Resume
                </a>
              )}
            </div>
          </div>

          {showPhoto && photoUrl && (
            <figure className="portrait-frame">
              <div className="portrait-frame-inner">
                <img
                  src={photoUrl}
                  alt={`Portrait of ${identity.name}`}
                  className="portrait-frame-img"
                  onError={() => setPhotoFailed(true)}
                />
              </div>
              <figcaption className="portrait-frame-caption">
                <span className="portrait-caption-name">{identity.displayName}</span>
                <span className="mono-meta">B.E. CSE · KPRIET</span>
              </figcaption>
            </figure>
          )}
        </div>

        <TechMarquee skills={skills} />
      </div>
    </section>
  );
}
