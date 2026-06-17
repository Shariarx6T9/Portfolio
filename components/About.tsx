export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <span className="section-label fade-up">About</span>
            <h2 className="section-title fade-up">Building things that last.</h2>
            <div className="about-body fade-up">
              <p>
                I&apos;ve been writing software professionally for over twelve
                years. Long enough to have watched trends cycle, frameworks rise
                and fall, and architectural fashions come back around. What
                hasn&apos;t changed: the fundamentals of what makes software
                actually worth building.
              </p>
              <p>
                My focus is on{' '}
                <strong>systems that age well</strong> — software that handles
                real load, gets maintained by real teams, and remains coherent
                years after the initial build. I think carefully about what I
                put in a codebase, because someone is going to read it, extend
                it, and rely on it long after the deadline has passed.
              </p>
              <p>
                The longer I&apos;ve worked in this field, the more I&apos;ve
                come to believe that the most important engineering decisions are
                the ones that limit future complexity — not the ones that
                demonstrate technical ambition.
              </p>
            </div>
            <div className="about-values fade-up">
              {[
                'Maintainability as a design constraint, not an afterthought',
                'Honest about trade-offs and long-term consequences',
                'Architecture that earns its complexity',
                'Preference for durable patterns over fashionable ones',
                'Ownership of outcomes, not just deliverables',
              ].map((v) => (
                <div key={v} className="about-value">
                  {v}
                </div>
              ))}
            </div>
          </div>

          <div className="about-right">
            <div className="about-card fade-up">
              <div className="about-card-title">Experience</div>
              <div className="about-card-value">
                12 <span>years</span>
              </div>
              <div className="about-card-sub">
                Across SaaS, enterprise, and product engineering
              </div>
            </div>
            <div className="about-card fade-up fade-up-delay-1">
              <div className="about-card-title">Discipline</div>
              <div
                className="about-card-value"
                style={{ fontSize: 20, paddingTop: 4, lineHeight: 1.4 }}
              >
                Full-Stack
                <br />
                Systems Engineering
              </div>
              <div className="about-card-sub">
                React · Node.js · Python · PostgreSQL
              </div>
            </div>
            <div className="about-card fade-up fade-up-delay-2">
              <div className="about-card-title">Orientation</div>
              <div
                className="about-card-value"
                style={{ fontSize: 17, paddingTop: 4, lineHeight: 1.5 }}
              >
                Long-term thinking.
                <br />
                Careful execution.
              </div>
              <div className="about-card-sub">Quality over velocity. Always.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
