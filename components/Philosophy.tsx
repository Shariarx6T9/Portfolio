const items = [
  {
    num: '01',
    quote: 'Software should outlive the trends that built it.',
    desc: 'The right abstraction today is often simpler than what\'s popular. I choose tools that solve the problem, not tools that win the argument.',
  },
  {
    num: '02',
    quote: 'Reliability is a feature, not an afterthought.',
    desc: 'Error handling, observability, and graceful degradation belong in the architecture — not the post-incident review.',
  },
  {
    num: '03',
    quote: 'Simple systems scale. Clever systems don\'t.',
    desc: 'Complexity is a liability. I fight to keep it contained, and I document the places where it\'s unavoidable.',
  },
  {
    num: '04',
    quote: 'Speed and quality are not opposites.',
    desc: 'Cutting corners creates debt that costs twice as much to repay. Moving fast means having the discipline to do things right the first time.',
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy">
      <div className="container">
        <span className="section-label fade-up">Philosophy</span>
        <h2 className="section-title fade-up">How I think about software.</h2>
        <div className="philosophy-grid fade-up">
          {items.map(({ num, quote, desc }) => (
            <div key={num} className="phil-item">
              <div className="phil-number">{num}</div>
              <div className="phil-quote">{quote}</div>
              <div className="phil-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
