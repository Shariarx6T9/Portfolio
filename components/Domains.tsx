const domains = [
  {
    num: '01',
    title: 'SaaS Systems',
    desc: 'Multi-tenant architectures, subscription lifecycles, billing flows, and access control. Systems designed to serve many customers cleanly from a single codebase, without letting one tenant\'s behaviour affect another\'s.',
  },
  {
    num: '02',
    title: 'Automation Platforms',
    desc: 'Event-driven workflows, idempotent job processing, retry logic, and long-running background operations. Building automation that behaves predictably under load and recovers gracefully from failure.',
  },
  {
    num: '03',
    title: 'Full-Stack Applications',
    desc: 'End-to-end product engineering — from data model through to interface. Particular focus on state management, real-time synchronisation, and keeping frontend and backend concerns properly separated.',
  },
  {
    num: '04',
    title: 'API Infrastructure',
    desc: 'Designing and building APIs that other systems depend on. Versioning strategies, authentication patterns, rate limiting, and the kind of consistency that makes integrations reliable rather than fragile.',
  },
  {
    num: '05',
    title: 'Internal Tools',
    desc: 'The software that powers operations behind the scenes — admin interfaces, data pipelines, reporting systems, and integrations between services. Built to be maintainable by people who didn\'t build them.',
  },
  {
    num: '06',
    title: 'Developer Experience',
    desc: 'Monorepo tooling, CI/CD pipelines, local development environments, and the infrastructure that lets engineers move quickly without creating fragility. Good DX is a multiplier on everything else.',
  },
];

export default function Domains() {
  return (
    <section id="domains">
      <div className="container">
        <div className="domains-header">
          <span className="section-label fade-up">Engineering Domains</span>
          <h2 className="section-title fade-up">Where I&apos;ve done the work.</h2>
          <p className="fade-up">
            Rather than cataloguing individual projects, this reflects the problem
            spaces I&apos;ve spent meaningful time in — the kinds of systems I
            understand deeply, not just superficially.
          </p>
        </div>
        <div className="domains-grid fade-up">
          {domains.map(({ num, title, desc }) => (
            <div key={num} className="domain-card">
              <span className="domain-num">{num}</span>
              <div className="domain-title">{title}</div>
              <div className="domain-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
