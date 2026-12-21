import { useState } from 'react';
import type { EventItem } from '../types/portfolio';
import { formatPortfolioDate, resolveAssetUrl } from '../utils/portfolio';

interface TimelineItemProps {
  event: EventItem;
  linkedProjectId?: string;
  onOpenProject?: (id: string) => void;
}

export function TimelineItem({ event, linkedProjectId, onOpenProject }: TimelineItemProps) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const formattedDate = formatPortfolioDate(event.date);
  const fileUrl = resolveAssetUrl(event.localFile);
  const previewUrl = resolveAssetUrl(event.previewImage);
  const posterUrl = resolveAssetUrl(event.posterImage);

  return (
    <article className="timeline-item card">
      <div className="mono-meta">
        <div aria-label={formattedDate ? undefined : 'Date unrecorded'}>
          {formattedDate ?? '—'}
        </div>
        {previewUrl && !thumbFailed && (
          <a
            href={fileUrl ?? previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'block', marginTop: '10px' }}
          >
            <img
              src={previewUrl}
              alt={`${event.name} certificate preview`}
              className="timeline-thumb"
              loading="lazy"
              onError={() => setThumbFailed(true)}
            />
          </a>
        )}
      </div>
      <div>
        <h3 className="card-title" style={{ marginBottom: '4px' }}>
          {event.name}
        </h3>
        {event.project && (
          <div className="muted-text" style={{ fontSize: '0.92rem', marginBottom: '6px' }}>
            Project / Context: <strong>{event.project}</strong>
          </div>
        )}
        <p style={{ margin: '0 0 10px', fontSize: '0.95rem' }}>{event.outcome}</p>

        {(linkedProjectId || fileUrl || posterUrl) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.86rem' }}>
            {linkedProjectId && onOpenProject && (
              <a
                href={`#/projects/${linkedProjectId}`}
                className="text-link"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProject(linkedProjectId);
                }}
              >
                View Project Case Study →
              </a>
            )}
            {fileUrl && (
              <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                Supporting Document (PDF)
              </a>
            )}
            {posterUrl && (
              <a href={posterUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                Event Poster
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
