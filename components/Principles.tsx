const principles = [
  {
    num: '01',
    text: 'Reliability is a feature.',
    sub: 'It belongs in the initial design — not the post-incident review. Systems that fail gracefully were built to fail gracefully.',
  },
  {
    num: '02',
    text: "Simplicity scales. Clever systems don't.",
    sub: 'Complexity is a liability that compounds over time. I fight to keep it contained and document the places where it\'s genuinely unavoidable.',
  },
  {
    num: '03',
    text: 'Maintainability matters more than elegance.',
    sub: 'Code is read far more often than it\'s written. The person extending this system six months from now deserves the same consideration as the person requesting it today.',
  },
  {
    num: '04',
    text: 'Thoughtful systems outperform trendy ones.',
    sub: 'The right tool for a problem is rarely the newest one. I choose based on fit, longevity, and the cost of being wrong — not on what\'s generating interest this quarter.',
  },
  {
    num: '05',
    text: 'Software should age gracefully.',
    sub: "A system's real quality shows itself not at launch, but two years later — when the team has changed, the requirements have shifted, and the original context has been forgotten.",
  },
];

export default function Principles() {
  return (
    <section id="principles">
      <div className="container">
        <span className="section-label fade-up">Engineering Principles</span>
        <h2 className="section-title fade-up">What guides the work.</h2>
        <div className="principles-list fade-up">
          {principles.map(({ num, text, sub }) => (
            <div key={num} className="principle-item">
              <span className="principle-num">{num}</span>
              <div>
                <div className="principle-text">{text}</div>
                <div className="principle-sub">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
