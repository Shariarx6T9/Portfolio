const steps = [
  {
    phase: 'Discovery',
    title: 'Understand the problem first.',
    body: 'Before writing a line of code, I spend time understanding the business context, constraints, and what success actually looks like. Most engineering failures begin here.',
  },
  {
    phase: 'Architecture',
    title: 'Design for the real load, not the ideal load.',
    body: 'I document the system design, data model, and key decisions before building. This creates a shared reference and catches expensive mistakes early.',
  },
  {
    phase: 'Development',
    title: 'Iterative, visible, well-tested.',
    body: 'Incremental delivery with regular check-ins. Code is readable, tested at the right level, and documented where the logic is non-obvious.',
  },
  {
    phase: 'Testing',
    title: 'Test the things that matter.',
    body: 'Integration tests over unit tests for business logic. Edge cases get explicit coverage. Error paths are tested as thoroughly as happy paths.',
  },
  {
    phase: 'Deployment',
    title: 'Automated, repeatable, reversible.',
    body: 'CI/CD pipelines from day one. Every deployment is observable and rollback is always possible. Production should never be a surprise.',
  },
  {
    phase: 'Optimisation',
    title: 'Improve based on real usage, not assumptions.',
    body: 'Post-launch iteration driven by monitoring data and user feedback. Performance improvements targeted at actual bottlenecks, not theoretical ones.',
  },
];

export default function Process() {
  return (
    <section id="process">
      <div className="container">
        <div className="process-intro">
          <span className="section-label fade-up">How I Work</span>
          <h2 className="section-title fade-up">
            A process built around reliability.
          </h2>
          <p className="fade-up">
            Each piece of work moves through a consistent path — from
            understanding the problem to a system running steadily in production.
            The phases aren&apos;t ceremonial; they exist because skipping them
            costs more than following them.
          </p>
        </div>
        <div className="process-timeline">
          <div className="process-line" aria-hidden="true" />
          {steps.map(({ phase, title, body }) => (
            <div key={phase} className="process-step">
              <div className="process-phase">{phase}</div>
              <div>
                <div className="process-step-title">{title}</div>
                <div className="process-step-body">{body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
