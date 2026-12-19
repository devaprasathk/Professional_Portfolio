import { useState } from 'react';
import { StatusLabel } from '../components/StatusLabel';
import type { ProjectItem } from '../types/portfolio';
import {
  formatPortfolioDate,
  getPhotoCaption,
  getProjectNumberLabel,
  getProjectStatusAppearance,
  resolveAssetUrl,
} from '../utils/portfolio';

interface ProjectDetailPageProps {
  project: ProjectItem;
  allProjects: ProjectItem[];
  onBackToProjects: () => void;
  onOpenProject: (id: string) => void;
}

export function ProjectDetailPage({
  project,
  allProjects,
  onBackToProjects,
  onOpenProject,
}: ProjectDetailPageProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const statusInfo = getProjectStatusAppearance(project.status);
  const formattedDate = formatPortfolioDate(project.date);

  const mediaEntries: Array<{ src: string; caption: string; isPoster: boolean }> = [];
  for (const photo of project.localAssets?.photos ?? []) {
    const url = resolveAssetUrl(photo);
    if (url) {
      mediaEntries.push({
        src: url,
        caption: getPhotoCaption(photo, project.title),
        isPoster: false,
      });
    }
  }
  for (const shot of project.localAssets?.screenshots ?? []) {
    const url = resolveAssetUrl(shot);
    if (url) {
      mediaEntries.push({
        src: url,
        caption: getPhotoCaption(shot, project.title),
        isPoster: false,
      });
    }
  }
  if (project.localAssets?.poster) {
    const posterUrl = resolveAssetUrl(project.localAssets.poster);
    if (posterUrl) {
      mediaEntries.push({
        src: posterUrl,
        caption: getPhotoCaption(project.localAssets.poster, project.title),
        isPoster: true,
      });
    }
  }

  const docUrls = (project.localAssets?.docs ?? [])
    .map((doc) => ({
      url: resolveAssetUrl(doc),
      name: doc.split('/').pop() ?? doc,
    }))
    .filter((entry): entry is { url: string; name: string } => Boolean(entry.url));

  const visibleMedia = mediaEntries.filter((entry) => !failedImages[entry.src]);
  const currentIndex = allProjects.findIndex((item) => item.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  return (
    <article>
      <div className="case-study-header">
        <div className="container">
          <a
            href="#projects"
            className="breadcrumb"
            onClick={(e) => {
              e.preventDefault();
              onBackToProjects();
            }}
          >
            ← Back to Projects
          </a>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              alignItems: 'center',
              marginBottom: '12px',
            }}
          >
            <span className="mono-meta">{getProjectNumberLabel(project.id)}</span>
            <StatusLabel label={statusInfo.text} tone={statusInfo.tone} />
            {project.aiAssisted && <StatusLabel label="AI-assisted build" tone="neutral" />}
          </div>

          <h1 className="hero-name" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.9rem)' }}>
            {project.title}
          </h1>

          <div className="mono-meta" style={{ marginTop: '8px' }}>
            {project.category.join(' · ')}
            {project.event ? ` · ${project.event}` : ''}
            {project.team ? ` · Team ${project.team}` : ''}
            {project.teamSize ? ` · Team of ${project.teamSize}` : ''}
            {formattedDate ? ` · ${formattedDate}` : ''}
            {project.duration ? ` · ${project.duration}` : ''}
          </div>
        </div>
      </div>

      <div className="case-study-body">
        <div className="container case-study-grid">
          <div>
            {project.problem && (
              <section className="case-block">
                <h2>Problem & Context</h2>
                <p style={{ margin: 0 }}>{project.problem}</p>
              </section>
            )}

            {project.role && project.role.length > 0 && (
              <section className="case-block">
                <h2>My Role & Contribution</h2>
                <ul className="clean-list">
                  {project.role.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
              <section className="case-block">
                <h2>Engineering Decisions & Trade-offs</h2>
                <div style={{ overflowX: 'auto' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Initial Approach</th>
                        <th>Final Approach</th>
                        <th>Reason</th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.engineeringDecisions.map((dec, idx) => (
                        <tr key={`${dec.from}-${idx}`}>
                          <td>{dec.from}</td>
                          <td>{dec.to}</td>
                          <td>{dec.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {project.conceptExplored && project.conceptExplored.length > 0 && (
              <section className="case-block">
                <h2>Concept Explored</h2>
                <ul className="clean-list">
                  {project.conceptExplored.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.workingFeatures && project.workingFeatures.length > 0 && (
              <section className="case-block">
                <h2>Verified Working Functionality</h2>
                <ul className="clean-list">
                  {project.workingFeatures.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {(project.incompleteFeatures?.length || project.challenges?.length) && (
              <section className="case-block">
                <h2>Limitations, Challenges & Incomplete Scope</h2>
                <ul className="clean-list">
                  {project.incompleteFeatures?.map((item) => (
                    <li key={`inc-${item}`}>{item}</li>
                  ))}
                  {project.challenges?.map((item) => (
                    <li key={`chal-${item}`}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {visibleMedia.length > 0 && (
              <section className="case-block">
                <h2>Evidence & Visual Media</h2>
                <div className="gallery-grid">
                  {visibleMedia.map((media) => (
                    <figure
                      key={media.src}
                      className={`gallery-figure${media.isPoster ? ' is-poster' : ''}`}
                    >
                      <a href={media.src} target="_blank" rel="noopener noreferrer">
                        <img
                          src={media.src}
                          alt={media.caption}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [media.src]: true }))
                          }
                        />
                      </a>
                      <figcaption className="gallery-caption">{media.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card">
              <h3 className="card-title">Tools & Technologies</h3>
              {project.techUsed && project.techUsed.length > 0 ? (
                <ul className="tag-list">
                  {project.techUsed.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted-text" style={{ margin: 0, fontSize: '0.9rem' }}>
                  No technical stack recorded for this entry.
                </p>
              )}
            </div>

            {(project.repoUrl || project.demoUrl || docUrls.length > 0) && (
              <div className="card">
                <h3 className="card-title">Verified Links & Documents</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      GitHub Repository
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Live Demo
                    </a>
                  )}
                  {docUrls.map((doc) => (
                    <a
                      key={doc.url}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Document: {doc.name}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {project.presentationRule && (
              <div className="notice-box">
                <strong>Attribution & Scope Note:</strong> {project.presentationRule}
              </div>
            )}
          </aside>
        </div>

        <div
          className="container"
          style={{
            marginTop: '48px',
            paddingTop: '24px',
            borderTop: '1px solid var(--border-stone)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          {prevProject ? (
            <a
              href={`#/projects/${prevProject.id}`}
              className="text-link"
              onClick={(e) => {
                e.preventDefault();
                onOpenProject(prevProject.id);
              }}
            >
              ← {prevProject.title}
            </a>
          ) : (
            <span />
          )}

          {nextProject && (
            <a
              href={`#/projects/${nextProject.id}`}
              className="text-link"
              onClick={(e) => {
                e.preventDefault();
                onOpenProject(nextProject.id);
              }}
            >
              {nextProject.title} →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
