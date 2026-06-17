const groups = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    items: ['Python', 'Node.js', 'Express.js', 'Fastify'],
  },
  {
    label: 'Database',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase'],
  },
  {
    label: 'Infrastructure',
    items: ['Docker', 'GitHub Actions', 'Vercel', 'Railway', 'Render'],
  },
];

export default function Stack() {
  return (
    <section id="stack">
      <div className="container">
        <span className="section-label fade-up">Technology</span>
        <h2 className="section-title fade-up">Tools I reach for in production.</h2>
        <div className="stack-grid fade-up">
          {groups.map(({ label, items }) => (
            <div key={label}>
              <div className="stack-group-label">{label}</div>
              <div className="stack-items">
                {items.map((item) => (
                  <div key={item} className="stack-item">
                    <span className="stack-dot" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
