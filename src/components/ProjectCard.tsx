import { useState } from 'react';
import type { ProjectItem } from '../types/portfolio';
import {
  formatPortfolioDate,
  getProjectNumberLabel,
  getProjectPrimaryImage,
  getProjectStatusAppearance,
  resolveAssetUrl,
} from '../utils/portfolio';
import { StatusLabel } from './StatusLabel';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenProject: (id: string) => void;
}

export function ProjectCard({ project, onOpenProject }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const primaryImage = getProjectPrimaryImage(project);
  const statusInfo = getProjectStatusAppearance(project.status);
  const formattedDate = formatPortfolioDate(project.date);
  const docs = (project.localAssets?.docs ?? [])
    .map((d) => resolveAssetUrl(d))
    .filter((d): d is string => Boolean(d));

  const summaryText =
    project.problem ??
    (project.workingFeatures?.[0]
      ? `${project.workingFeatures[0]}.`
      : project.challenges?.[0]
        ? `Explored implementation; encountered: ${project.challenges[0].toLowerCase()}.`
        : project.conceptExplored?.length
          ? `Explored concept: ${project.conceptExplored.join(', ')}.`
          : project.event
            ? `${project.event} entry.`
            : project.category.join(' · '));

  return (
    <article className="card card-interactive project-card">
      <div className="project-media-box">
        {primaryImage && !imageFailed ? (
          <img
            src={primaryImage.src}
            alt={primaryImage.alt}
            loading="lazy"
            onError={() => setImageFailed(true)}
            style={
              primaryImage.isPoster
                ? { objectFit: 'contain', backgroundColor: 'var(--surface-muted)' }
                : undefined
            }
          />
        ) : (
          <div className="project-editorial-cover">
            <span className="project-editorial-num">{getProjectNumberLabel(project.id)}</span>
            <div>
              <div className="project-editorial-name">{project.title}</div>
              <div className="mono-meta" style={{ marginTop: '6px' }}>
                {project.category.join(' · ')}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="project-card-body">
        <div className="project-card-top">
          <StatusLabel label={statusInfo.text} tone={statusInfo.tone} />
          {project.aiAssisted && <span className="mono-meta">AI-assisted</span>}
        </div>

        <div>
          <h3 className="card-title">{project.title}</h3>
          <div className="mono-meta">
            {project.category.join(' · ')}
            {project.event ? ` · ${project.event}` : ''}
            {formattedDate ? ` · ${formattedDate}` : ''}
          </div>
        </div>

        <p className="muted-text" style={{ margin: 0, fontSize: '0.94rem' }}>
          {summaryText}
        </p>

        {project.role && project.role.length > 0 && (
          <div style={{ fontSize: '0.88rem' }}>
            <strong>Contribution:</strong>{' '}
            <span className="muted-text">{project.role.slice(0, 2).join(' ')}</span>
          </div>
        )}

        {project.techUsed && project.techUsed.length > 0 && (
          <ul className="tag-list" aria-label="Technologies used">
            {project.techUsed.slice(0, 5).map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="project-card-links">
          <a
            href={`#/projects/${project.id}`}
            className="text-link"
            onClick={(e) => {
              e.preventDefault();
              onOpenProject(project.id);
            }}
          >
            Case Study →
          </a>
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              Live Demo
            </a>
          )}
          {docs[0] && (
            <a href={docs[0]} target="_blank" rel="noopener noreferrer" className="text-link">
              Document
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
