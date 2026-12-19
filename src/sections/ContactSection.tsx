import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import type { PortfolioData } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/portfolio';

interface ContactSectionProps {
  contact: PortfolioData['contact'];
  resumeFile?: string | null;
}

export function ContactSection({ contact, resumeFile }: ContactSectionProps) {
  const resumeUrl = resolveAssetUrl(resumeFile);

  const links = [
    { label: 'GitHub', url: contact.profiles.github },
    { label: 'LinkedIn', url: contact.profiles.linkedin },
    { label: 'LeetCode', url: contact.profiles.leetcode },
    { label: 'HackerRank', url: contact.profiles.hackerrank },
    { label: 'X (Twitter)', url: contact.profiles.x },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url));

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="07 — CONTACT"
            title="Connect & Follow My Work"
            intro="Always open to learning, collaborating and exploring meaningful engineering problems."
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div className="mono-meta" style={{ marginBottom: '4px' }}>
                EMAIL
              </div>
              <a href={`mailto:${contact.email}`} style={{ fontSize: '1.1rem', fontWeight: 500 }}>
                {contact.email}
              </a>
            </div>

            <div>
              <div className="mono-meta" style={{ marginBottom: '8px' }}>
                VERIFIED PROFILES
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {links.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    {item.label}
                  </a>
                ))}
                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    View Resume
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
