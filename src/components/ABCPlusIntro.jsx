import './ABCPlusIntro.css';

const benefits = [
  'A fully comprehensive competitor link analysis required to rank.',
  'An exact anchor text road map for your backlinks.',
  'Discounts on hand-selected links.',
  'Fully transparent month-to-month reporting.',
];

export default function ABCPlusIntro() {
  return (
    <section className="abc-intro">
      <div className="container">
        <div className="abc-intro-inner">
          <div className="abc-intro-content">
            <h2 className="abc-intro-title">
              INTRODUCING — ABC Plus
            </h2>
            <p className="abc-intro-desc">
              Fully custom link building campaigns delivered by Dr Backlink experts
            </p>
            <a href="#" className="abc-intro-cta">Learn More</a>
          </div>
          <ul className="abc-intro-list">
            {benefits.map((b) => (
              <li key={b} className="abc-intro-item">
                <span className="abc-intro-check">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
