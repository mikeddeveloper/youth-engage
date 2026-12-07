import founder from '../data/team';
import './Team.css';

export default function Team() {
  return (
    <section className="team" id="team">
      <div className="container">
        <div className="team__header" data-aos="fade-up">
          <span
            className="section-label"
            style={{ color: 'var(--red)', background: 'var(--red-tint)' }}
          >
            Our Founder
          </span>
          <h2 className="section-heading">
            The Drive Behind{' '}
            <span style={{ color: 'var(--red)' }}>Our Mission</span>
          </h2>
          <p className="section-body">
            Dedicated to creating meaningful impact in the lives of Nigerian youth.
          </p>
        </div>

        <article className="founder-card" data-aos="fade-up">
          <div className="founder-card__img-wrap">
            <img src={founder.image} alt={founder.name} loading="eager" decoding="async" />
          </div>
          <div className="founder-card__body">
            <span className="founder-card__eyebrow">Founder</span>
            <h3 className="founder-card__name">{founder.name}</h3>
            <p className="founder-card__title">{founder.title}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
