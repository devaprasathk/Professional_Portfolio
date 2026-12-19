import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import type { ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenProject: (id: string) => void;
}

type ProjectFilter = 'all' | 'featured' | 'experiments' | 'challenges';

export function ProjectsSection({ projects, onOpenProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const featured = projects.filter((p) => p.bucket === 'featured');
  const experiments = projects.filter((p) => p.bucket === 'experiments');
  const challengesAndHackathons = projects.filter(
    (p) => p.bucket === 'challenges' || p.bucket === 'hackathons',
  );

  const groups = [
    {
      key: 'featured' as const,
      title: 'Featured Builds',
      subtitle: 'Working prototypes and playable hackathon builds',
      items: featured,
    },
    {
      key: 'experiments' as const,
      title: 'Experiments',
      subtitle: 'Exploratory, early, and unfinished software builds',
      items: experiments,
    },
    {
      key: 'challenges' as const,
      title: 'Challenges & Prototypes',
      subtitle: 'Coding challenges, team submissions, and hackathon ideation',
      items: challengesAndHackathons,
    },
  ];

  const visibleGroups =
    filter === 'all' ? groups : groups.filter((g) => g.key === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="03 — SELECTED PROJECTS"
            title="Projects, Experiments & Prototypes"
            intro="Each entry separates direct contributions, AI-assisted implementation, teammate work, and unfinished scope."
          />

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {[
              { id: 'all' as const, label: `All (${projects.length})` },
              { id: 'featured' as const, label: `Featured Builds (${featured.length})` },
              { id: 'experiments' as const, label: `Experiments (${experiments.length})` },
              {
                id: 'challenges' as const,
                label: `Challenges & Prototypes (${challengesAndHackathons.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-pill${filter === tab.id ? ' is-active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {visibleGroups.map(
          (group) =>
            group.items.length > 0 && (
              <div key={group.key} className="project-group">
                <Reveal>
                  <div className="project-group-header">
                    <h3 className="project-group-title">{group.title}</h3>
                    <span className="mono-meta">{group.subtitle}</span>
                  </div>
                </Reveal>

                <div className="grid-3">
                  {group.items.map((project, idx) => (
                    <Reveal key={project.id} delayMs={(idx % 3) * 70}>
                      <ProjectCard project={project} onOpenProject={onOpenProject} />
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
