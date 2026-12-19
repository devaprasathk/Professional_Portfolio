import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import type { PortfolioData } from '../types/portfolio';

interface AboutSectionProps {
  identity: PortfolioData['identity'];
  interests: PortfolioData['interests'];
}

export function AboutSection({ identity, interests }: AboutSectionProps) {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="01 — ABOUT"
            title="Background, Direction & Approach"
            intro="Focused on simple, practical engineering and honest iteration."
          />
        </Reveal>

        <div className="about-layout">
          <Reveal delayMs={40}>
            <div>
              <div className="about-block">
                <h3>Who I am</h3>
                <p>
                  {identity.academicStatus} based in {identity.location}.
                </p>
                <p style={{ marginTop: '10px' }}>{identity.personalStatement}</p>
              </div>

              <div className="about-block">
                <h3>What interests me</h3>
                <ul className="clean-list">
                  {interests.primaryProblemAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={110}>
            <div className="card">
              <h3 className="card-title">How I work</h3>
              <p className="card-subtitle">Engineering principles guiding my builds</p>
              <ul className="clean-list">
                {identity.engineeringPhilosophy.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
