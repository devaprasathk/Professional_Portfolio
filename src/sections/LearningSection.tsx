import { CredentialCard } from '../components/CredentialCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import type { CredentialItem } from '../types/portfolio';
import { groupCredentials } from '../utils/portfolio';

interface LearningSectionProps {
  credentials: CredentialItem[];
}

export function LearningSection({ credentials }: LearningSectionProps) {
  const grouped = groupCredentials(credentials);

  const subgroups = [
    {
      key: 'badges',
      title: 'Verified Digital & Completion Badges',
      items: grouped.badges,
    },
    {
      key: 'completed',
      title: 'Completed Courses',
      items: grouped.completed,
    },
    {
      key: 'participation',
      title: 'Workshops & Participation',
      items: grouped.participation,
    },
    {
      key: 'learning',
      title: 'Currently Learning / Registered (Not Yet Completed)',
      items: grouped.learning,
    },
  ];

  return (
    <section id="learning" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="06 — CERTIFICATIONS & LEARNING"
            title="Badges, Completed Courses & Ongoing Study"
            intro="Credentials are separated by verified status: digital badges, course completions, participation records, and courses only started or registered."
          />
        </Reveal>

        {subgroups.map(
          (group) =>
            group.items.length > 0 && (
              <div key={group.key} className="cred-subgroup">
                <Reveal>
                  <h3 className="cred-subgroup-title">{group.title}</h3>
                </Reveal>
                <div className="grid-3">
                  {group.items.map((cred, idx) => (
                    <Reveal key={`${cred.provider}-${cred.title}`} delayMs={(idx % 3) * 65}>
                      <CredentialCard credential={cred} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ),
        )}
      </div>
    </section>
  );
}
