import type { PortfolioData } from '../types/portfolio';

interface FooterProps {
  name: string;
  contact: PortfolioData['contact'];
  lastUpdated: string;
}

export function Footer({ name, contact, lastUpdated }: FooterProps) {
  const year = lastUpdated.slice(0, 4) || '2026';

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{name}</strong>
          <div className="mono-meta">
            © {year} · Record updated {lastUpdated}
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.9rem' }}>
          <a href={`mailto:${contact.email}`}>Email</a>
          {contact.profiles.github && (
            <a href={contact.profiles.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {contact.profiles.linkedin && (
            <a href={contact.profiles.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          {contact.profiles.leetcode && (
            <a href={contact.profiles.leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode
            </a>
          )}
          {contact.profiles.hackerrank && (
            <a href={contact.profiles.hackerrank} target="_blank" rel="noopener noreferrer">
              HackerRank
            </a>
          )}
          {contact.profiles.x && (
            <a href={contact.profiles.x} target="_blank" rel="noopener noreferrer">
              X
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
