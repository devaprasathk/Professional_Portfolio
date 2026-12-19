import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SkillGroup } from '../components/SkillGroup';
import type { PortfolioData } from '../types/portfolio';

interface SkillsSectionProps {
  skills: PortfolioData['skills'];
  interests: PortfolioData['interests'];
}

export function SkillsSection({ skills, interests }: SkillsSectionProps) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="04 — TECHNICAL SKILLS & INTERESTS"
            title="Foundations, Exposure & Exploration"
            intro={skills.note}
          />
        </Reveal>

        <div className="grid-2">
          <Reveal delayMs={40}>
            <SkillGroup
              title="Technical Foundations"
              subtitle="Programming & relational database querying"
              entries={[...skills.programming, ...skills.databasesAndData]}
            />
          </Reveal>
          <Reveal delayMs={100}>
            <SkillGroup
              title="Development Exposure"
              subtitle="Web, AI-assisted workflows & hardware/networking"
              entries={[
                ...skills.webDevelopment,
                ...skills.aiAndEmerging,
                ...skills.networkingAndHardware,
              ]}
            />
          </Reveal>
          <Reveal delayMs={40}>
            <SkillGroup
              title="Tools & Platforms"
              subtitle="Development environments and AI assistants explored"
              tags={[...skills.devTools, ...skills.aiToolsExplored]}
            />
          </Reveal>
          <Reveal delayMs={100}>
            <SkillGroup
              title="Areas of Exploration"
              subtitle="Technical domains of ongoing study"
              tags={interests.technicalInterests}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
