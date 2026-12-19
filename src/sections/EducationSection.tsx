import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import type { PortfolioData } from '../types/portfolio';

interface EducationSectionProps {
  education: PortfolioData['education'];
}

export function EducationSection({ education }: EducationSectionProps) {
  const { undergraduate, school, recognition } = education;

  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="02 — EDUCATION"
            title="Academic Record & Recognition"
            intro="Undergraduate enrollment, prior schooling, and merit scholarship."
          />
        </Reveal>

        <div className="grid-2">
          <Reveal delayMs={40}>
            <article className="card">
              <div className="mono-meta" style={{ marginBottom: '8px' }}>
                UNDERGRADUATE · EXPECTED {undergraduate.expectedGraduation}
              </div>
              <h3 className="card-title">{undergraduate.institution}</h3>
              <p className="card-subtitle">
                {undergraduate.degree} — {undergraduate.department}
              </p>
              <div className="muted-text" style={{ fontSize: '0.92rem' }}>
                <div>Status: {undergraduate.currentYear}</div>
                <div>Location: {undergraduate.location}</div>
                {undergraduate.cgpa !== null && <div>CGPA: {undergraduate.cgpa}</div>}
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={110}>
            <article className="card">
              <div className="mono-meta" style={{ marginBottom: '8px' }}>
                SCHOOL EDUCATION · {school.board}
              </div>
              <h3 className="card-title">{school.name}</h3>
              <div style={{ marginTop: '12px' }}>
                {school.results.map((res) => (
                  <div key={res.level} className="skill-row">
                    <span className="skill-name">{res.level}</span>
                    <span className="skill-level">
                      {res.marks} ({res.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>

        {recognition.length > 0 && (
          <div style={{ marginTop: '24px' }}>
            {recognition.map((rec, idx) => (
              <Reveal key={rec.title} delayMs={idx * 60}>
                <article className="card">
                  <div className="mono-meta" style={{ marginBottom: '6px' }}>
                    ACADEMIC RECOGNITION
                  </div>
                  <h3 className="card-title" style={{ marginBottom: 0 }}>
                    {rec.title} — ₹{rec.amountINR.toLocaleString('en-IN')}
                  </h3>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
