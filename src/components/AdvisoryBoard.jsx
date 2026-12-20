import advisoryBoard from '../data/advisoryBoard';
import './AdvisoryBoard.css';

function AdvisorCard({ name, aka, title, bio, image, orgLogo, orgName }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <article className="advisor-card">
      {orgLogo && (
        <img
          className="advisor-card__org-logo"
          src={orgLogo}
          alt={orgName}
          title={orgName}
          loading="lazy"
        />
      )}
      <div className="advisor-card__img-wrap">
        {image ? (
          <img src={image} alt={name} loading="lazy" decoding="async" />
        ) : (
          <span className="advisor-card__placeholder" aria-hidden="true">{initials}</span>
        )}
      </div>
      <div className="advisor-card__body">
        <h3 className="advisor-card__name">
          {name}
          {aka && <span className="advisor-card__aka"> ({aka})</span>}
        </h3>
        <p className="advisor-card__title">{title}</p>
        <p className="advisor-card__bio">{bio}</p>
      </div>
    </article>
  );
}

export default function AdvisoryBoard() {
  return (
    <section className="advisory-board" id="advisory-board">
      <div className="container">
        <div className="advisory-board__header" data-aos="fade-up">
          <span
            className="section-label"
            style={{ color: 'var(--red)', background: 'var(--red-tint)' }}
          >
            Advisory Board
          </span>
          <h2 className="section-heading">
            Guided by <span style={{ color: 'var(--red)' }}>Wisdom & Experience</span>
          </h2>
          <p className="section-body">
            Distinguished Nigerians lending their expertise, credibility, and mentorship
            to shape the direction of the Youth Engage Programme.
          </p>
        </div>

        <div className="advisory-board__grid">
          {advisoryBoard.map((person, i) => (
            <div
              key={person.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 100, 300)}
            >
              <AdvisorCard {...person} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
