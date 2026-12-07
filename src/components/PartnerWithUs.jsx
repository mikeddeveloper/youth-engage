import './PartnerWithUs.css';

const ACCOUNTS = [
  {
    name: 'Youth Engage Ventures',
    bank: 'First Bank Nigeria',
    ngn: '2048130631',
    usd: '2048130765',
  },
  {
    name: 'Abraham Oyedele Productions Limited',
    bank: 'Wema Bank',
    ngn: '0123662927',
    usd: '0621866362',
  },
];

function AccountCard({ name, bank, ngn, usd }) {
  return (
    <article className="partner-card" data-aos="fade-up">
      <h3 className="partner-card__name">{name}</h3>
      <p className="partner-card__bank">{bank}</p>
      <div className="partner-card__row">
        <span className="partner-card__label">Naira (NGN)</span>
        <span className="partner-card__value">{ngn}</span>
      </div>
      <div className="partner-card__row">
        <span className="partner-card__label">Dollar (USD)</span>
        <span className="partner-card__value">{usd}</span>
      </div>
    </article>
  );
}

export default function PartnerWithUs() {
  return (
    <section className="partner" id="partner">
      <div className="container">
        <div className="partner__header" data-aos="fade-up">
          <span
            className="section-label"
            style={{ color: '#9a7a00', background: 'var(--yellow-tint)' }}
          >
            Support Us
          </span>
          <h2 className="section-heading">
            Partner With Us{' '}
            <span style={{ color: '#9a7a00' }}>Today</span>
          </h2>
          <p className="section-body">
            If you would like to support the Youth Engage Programme initiative, all
            financial contributions can be made directly to our verified corporate
            bank accounts:
          </p>
        </div>

        <div className="partner__grid">
          {ACCOUNTS.map((a) => (
            <AccountCard key={a.name} {...a} />
          ))}
        </div>
      </div>
    </section>
  );
}
