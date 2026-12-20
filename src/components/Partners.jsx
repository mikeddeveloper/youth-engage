import partners from '../data/partners';
import './Partners.css';

export default function Partners() {
  return (
    <section className="partners" id="partners">
      <div className="container">
        <div className="partners__header" data-aos="fade-up">
          <span
            className="section-label"
            style={{ color: 'var(--red)', background: 'var(--red-tint)' }}
          >
            Our Partners
          </span>
          <h2 className="section-heading">
            Working With <span style={{ color: 'var(--red)' }}>Leading Institutions</span>
          </h2>
          <p className="section-body">
            Proud to collaborate with institutions that share our commitment to
            raising principled, capable young Nigerians.
          </p>
        </div>

        <div className="partners__grid">
          {partners.map((p, i) => (
            <div
              key={p.id}
              className="partners__logo-card"
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 100, 300)}
            >
              <img src={p.logo} alt={p.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
