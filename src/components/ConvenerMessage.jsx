import founderImg from '../images/oyedele-abraham.jpg';
import './ConvenerMessage.css';

const OBJECTIVES = [
  {
    label: 'Historical Consciousness',
    text: 'Reignite appreciation for our national history, achievements and exemplary citizens as foundations for a brighter future.',
  },
  {
    label: 'Value Reorientation',
    text: 'Promote hard work, integrity, discipline, patriotism and civic responsibility as essential ingredients of national development.',
  },
  {
    label: 'Intergenerational Mentorship',
    text: 'Transfer practical life, leadership and nation-building lessons from accomplished Nigerians to emerging generations.',
  },
  {
    label: 'Enterprise and Leadership Readiness',
    text: 'Inspire the clarity, creativity and resilience required to excel in business, governance and community development.',
  },
  {
    label: 'Legacy Preservation and Promotion',
    text: 'Celebrate, document and continually promote the contributions of exceptional Nigerians whose lives exemplify the values we seek to restore.',
  },
];

export default function ConvenerMessage() {
  return (
    <section className="convener" id="convener">
      <div className="container">
        <div className="convener__header" data-aos="fade-up">
          <span
            className="section-label"
            style={{ color: 'var(--red)', background: 'var(--red-tint)' }}
          >
            A Message from the Convener
          </span>
          <h2 className="section-heading">
            Shaping Minds. <span style={{ color: 'var(--red)' }}>Building Legacies.</span>
          </h2>
        </div>

        <div className="convener__layout">
          <aside className="convener__profile" data-aos="fade-up">
            <div className="convener__img-wrap">
              <img src={founderImg} alt="Pastor Abraham Oyedele" loading="lazy" decoding="async" />
            </div>
            <h3 className="convener__name">Pastor Abraham Oyedele</h3>
            <p className="convener__title">Convener, Youth Engage Programme</p>
          </aside>

          <div className="convener__message" data-aos="fade-up">
            <p>
              Every generation stands at a crossroads between drift and destiny. Since
              founding the Youth Engage Programme in 2011, my conviction has remained
              unwavering: young people do not lack potential; they need authentic role
              models, proven examples of excellence and a deeper appreciation of history
              to build a better future.
            </p>
            <p>
              Through compelling television storytelling, direct engagement, mentorship
              and institutional partnerships, Youth Engage bridges the gap between
              accomplished leaders and the rising generation, transforming lived
              experiences and historical lessons into practical inspiration for
              tomorrow's leaders.
            </p>
            <p>
              But our mission goes beyond profiling and engaging living icons. We are
              equally committed to celebrating and promoting the enduring legacies of
              exceptional Nigerians whose integrity, discipline, courage, patriotism and
              selfless service deserve greater recognition and must never be forgotten.
            </p>
            <p>
              Through sustained legacy and promotional campaigns, we seek to bring these
              remarkable lives back into national consciousness, including Dora Akunyili,
              Dr. Ameyo Adadevoh, Alhaji Ali Monguno, Chief Obafemi Awolowo, Alhaji
              Maitama Sule and Emeritus Professor Ladipo Akinkugbe, among others. Their
              stories represent the values and principles our society must consciously
              preserve and pass on to future generations.
            </p>

            <h3 className="convener__subhead">Our Vision</h3>
            <p>
              To raise an ethically grounded, historically conscious and enterprising
              generation of African youth, inspired by exemplary legacies and equipped to
              build a better future.
            </p>

            <h3 className="convener__subhead">Our Mission</h3>
            <p>
              To connect young people with distinguished leaders, innovators and
              nation-builders through impactful television broadcasts, campus engagements
              and strategic mentorship initiatives that inspire purpose, character,
              integrity and excellence.
            </p>

            <h3 className="convener__subhead">Our Core Objectives</h3>
            <ul className="convener__objectives">
              {OBJECTIVES.map((o) => (
                <li key={o.label}>
                  <strong>{o.label}:</strong> {o.text}
                </li>
              ))}
            </ul>

            <h3 className="convener__subhead">Join Us in Building a New Nigeria</h3>
            <p>
              Building a new Nigeria where positive core values reign cannot be left to
              government or any single institution. It is a collective responsibility
              that demands deliberate action, shared commitment and investment in the
              minds and character of our young people.
            </p>
            <p>
              We therefore invite corporate institutions, development partners,
              educational establishments, public-spirited individuals, mentors and young
              Nigerians to join hands with us.
            </p>
            <p>
              Let us celebrate those who have lived exemplary lives, preserve the values
              they represent and inspire a generation determined to do better.
            </p>
            <p>
              Together, we can shape minds, build enduring legacies and contribute to a
              new Nigeria where integrity, discipline, hard work and responsible
              citizenship are celebrated and rewarded.
            </p>

            <p className="convener__closing">
              The future we desire begins with the values we choose to promote today.
            </p>

            <p className="convener__signature">
              Pastor Abraham Oyedele
              <br />
              Convener, Youth Engage Programme
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
