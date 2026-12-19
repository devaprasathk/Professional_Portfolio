import type { PortfolioData } from '../types/portfolio';

interface TechMarqueeProps {
  skills: PortfolioData['skills'];
}

export function TechMarquee({ skills }: TechMarqueeProps) {
  const rawNames = [
    ...skills.programming.map((s) => s.name),
    ...skills.webDevelopment.map((s) => s.name),
    ...skills.databasesAndData.map((s) => s.name),
    ...skills.aiAndEmerging.map((s) => s.name),
    ...skills.networkingAndHardware.map((s) => s.name),
    ...skills.devTools,
  ];

  const items = Array.from(new Set(rawNames));
  if (items.length === 0) return null;

  return (
    <div className="tech-marquee-wrap" aria-label="Technologies and tools explored">
      <div className="tech-marquee-track">
        {[...items, ...items].map((label, index) => (
          <span
            key={`${label}-${index}`}
            className="marquee-chip"
            aria-hidden={index >= items.length}
          >
            <span className="marquee-dot" aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
