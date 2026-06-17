export default function SelectedWork() {
  return (
    <section id="selected-work">
      <div className="container">
        <div className="selected-work-inner">
          <span className="section-label fade-up">Selected Work</span>
          <h2 className="section-title fade-up">On the nature of the work.</h2>
          <p className="selected-work-body fade-up">
            Many of the systems I&apos;ve contributed to remain private due to
            confidentiality, ownership agreements, or internal usage. The work
            spans SaaS platforms, automation infrastructure, internal tooling, and
            full-stack applications — built across more than a decade and across
            multiple industries.
          </p>
          <p className="selected-work-body fade-up">
            While{' '}
            <strong>implementation details aren&apos;t publicly available</strong>
            , my focus continues to be what it has always been: building reliable,
            maintainable, production-ready software. Software that a team can own,
            extend, and trust — not just at launch, but over the long run.
          </p>
          <hr className="selected-work-rule fade-up" />
        </div>
      </div>
    </section>
  );
}
