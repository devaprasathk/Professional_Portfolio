import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TimelineItem } from '../components/TimelineItem';
import type { EventItem, ProjectItem } from '../types/portfolio';

interface AchievementsSectionProps {
  events: EventItem[];
  projects: ProjectItem[];
  onOpenProject: (id: string) => void;
}

export function AchievementsSection({
  events,
  projects,
  onOpenProject,
}: AchievementsSectionProps) {
  const findLinkedProjectId = (event: EventItem): string | undefined => {
    if (!event.project) return undefined;
    const target = event.project.toLowerCase();
    const match = projects.find(
      (p) =>
        target.includes(p.title.toLowerCase()) ||
        p.title.toLowerCase().includes(target) ||
        (p.event && p.event.toLowerCase().includes(event.name.toLowerCase())),
    );
    return match?.id;
  };

  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="05 — HACKATHONS & ACHIEVEMENTS"
            title="Competitions, Hackathons & Participation"
            intro="Verified event participation, prototype outcomes, ideation entries, and coding challenges."
          />
        </Reveal>

        <div className="timeline-list">
          {events.map((event, idx) => (
            <Reveal key={`${event.name}-${event.project ?? 'general'}`} delayMs={idx * 45}>
              <TimelineItem
                event={event}
                linkedProjectId={findLinkedProjectId(event)}
                onOpenProject={onOpenProject}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
