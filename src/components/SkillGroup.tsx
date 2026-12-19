import type { SkillEntry } from '../types/portfolio';

interface SkillGroupProps {
  title: string;
  entries?: SkillEntry[];
  tags?: string[];
  subtitle?: string;
}

export function SkillGroup({ title, entries, tags, subtitle }: SkillGroupProps) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      {subtitle && (
        <p className="card-subtitle" style={{ marginBottom: '12px' }}>
          {subtitle}
        </p>
      )}
      {entries && entries.length > 0 && (
        <div>
          {entries.map((item) => (
            <div key={`${title}-${item.name}`} className="skill-row">
              <div>
                <div className="skill-name">{item.name}</div>
                {item.notes && (
                  <div className="muted-text" style={{ fontSize: '0.82rem', marginTop: '2px' }}>
                    {item.notes}
                  </div>
                )}
              </div>
              <span className="skill-level">{item.level}</span>
            </div>
          ))}
        </div>
      )}
      {tags && tags.length > 0 && (
        <ul className="tag-list">
          {tags.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
