export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-inner">
          <span className="hero-eyebrow fade-up">Software Engineer</span>
          <h1 className="hero-name fade-up fade-up-delay-1">
            Shariar Ahmed
            <span className="cursor" aria-hidden="true" />
          </h1>
          <p className="hero-headline fade-up fade-up-delay-2">
            <strong>Twelve years</strong> of building systems that hold up.
          </p>
          <p className="hero-sub fade-up fade-up-delay-3">
            I work across the full stack, from initial architecture to production
            deployment. My interest is in software that remains coherent,
            maintainable, and reliable long after the initial build.
          </p>
          <div className="hero-ctas fade-up fade-up-delay-4">
            <a href="#domains" className="btn-primary">
              View Experience
            </a>
            <a href="#contact" className="btn-secondary">
              Explore My Work
            </a>
          </div>
          <div className="hero-stats fade-up fade-up-delay-4">
            <div>
              <div className="hero-stat-number">
                12<span>+</span>
              </div>
              <div className="hero-stat-label">Years of experience</div>
            </div>
            <div>
              <div className="hero-stat-number">
                40<span>+</span>
              </div>
              <div className="hero-stat-label">Production systems</div>
            </div>
            <div>
              <div className="hero-stat-number">3</div>
              <div className="hero-stat-label">Continents served</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
