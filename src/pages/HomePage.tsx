import type { PortfolioPage } from '../components/Header';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import type { PortfolioData } from '../types/portfolio';
import { HeroSection } from '../sections/HeroSection';

interface HomePageProps {
  data: PortfolioData;
  onOpenProject: (id: string) => void;
  onNavigatePage: (page: PortfolioPage) => void;
}

export function HomePage({ data, onOpenProject, onNavigatePage }: HomePageProps) {
  const featured = data.projects.filter((p) => p.bucket === 'featured');

  const directory = [
    {
      page: 'about' as const,
      eyebrow: '01 & 02',
      title: 'About & Education',
      desc: `${data.education.undergraduate.institution} · Engineering philosophy & academic record.`,
      href: '#/about',
    },
    {
      page: 'projects' as const,
      eyebrow: '03',
      title: 'Projects & Case Studies',
      desc: `${data.projects.length} documented builds, experiments, and hackathon entries.`,
      href: '#/projects',
    },
    {
      page: 'skills' as const,
      eyebrow: '04, 05 & 06',
      title: 'Skills, Hackathons & Learning',
      desc: `${data.events.length} events and ${data.credentials.length} tracked credentials & courses.`,
      href: '#/skills',
    },
    {
      page: 'contact' as const,
      eyebrow: '07',
      title: 'Contact & Profiles',
      desc: 'Email, GitHub, LinkedIn, LeetCode, and HackerRank.',
      href: '#/contact',
    },
  ];

  return (
    <>
      <HeroSection
        identity={data.identity}
        skills={data.skills}
        githubUrl={data.contact.profiles.github}
        profileImage={data.profileImage}
        resumeFile={data.resume?.file}
        onExploreProjects={() => onNavigatePage('projects')}
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="project-group-header" style={{ marginBottom: '28px' }}>
              <div>
                <span className="section-eyebrow">FEATURED WORK</span>
                <h2 className="section-title" style={{ marginBottom: '4px' }}>
                  Selected Prototypes & Builds
                </h2>
              </div>
              <a
                href="#/projects"
                className="text-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePage('projects');
                }}
              >
                View all {data.projects.length} projects →
              </a>
            </div>
          </Reveal>

          <div className="grid-3">
            {featured.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 80}>
                <ProjectCard project={project} onOpenProject={onOpenProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="PORTFOLIO SECTIONS"
              title="Explore by Section"
              intro="Organized into focused pages for easy reading."
            />
          </Reveal>

          <div className="grid-2">
            {directory.map((item, idx) => (
              <Reveal key={item.page} delayMs={(idx % 2) * 70}>
                <a
                  href={item.href}
                  className="card card-interactive directory-card"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage(item.page);
                  }}
                >
                  <span className="mono-meta">{item.eyebrow}</span>
                  <h3 className="card-title" style={{ marginTop: '6px' }}>
                    {item.title}
                  </h3>
                  <p className="muted-text" style={{ margin: '0 0 12px', fontSize: '0.92rem' }}>
                    {item.desc}
                  </p>
                  <span className="text-link">Open Section →</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
