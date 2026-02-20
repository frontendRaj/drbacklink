import { Link2, Clock, DollarSign, Timer, FileText, ArrowRight } from 'lucide-react';
import './TrustedBy.css';

const stats = [
  { value: '10K+', label: 'Links built for clients', icon: Link2 },
  { value: '72%', label: 'Decrease in delivery time', icon: Clock },
  { value: '$15K+', label: 'Saved on outreach costs annually', icon: DollarSign },
  { value: '5h/week', label: 'Saved on link building', icon: Timer },
];

const caseStudies = [
  {
    company: 'The Modern Firm',
    quote: 'Dr Backlink streamlined our link building, saving time and improving client experience significantly.',
    author: 'Erin Ricchiazzi',
    role: 'VP of Marketing',
  },
  {
    company: 'Qabiria',
    quote: 'We manage multi-client campaigns more efficiently. Quality links on real sites we are proud to show.',
    author: 'Marco Cevoli',
    role: 'Managing Director',
  },
];

export default function TrustedBy() {
  return (
    <section className="trusted-by">
      <div className="container">
        <h2 className="trusted-title">
          Trusted by forward-thinking agencies and brands worldwide
        </h2>
        <div className="trusted-logos">
          {['Agency One', 'SEO Pro', 'Digital Rise', 'Link Masters', 'Rank Up'].map((name) => (
            <span key={name} className="trusted-logo">{name}</span>
          ))}
        </div>
        <div className="case-studies">
          {caseStudies.map((c) => (
            <div key={c.company} className="case-card">
              <span className="case-badge"><FileText size={14} /> Case study</span>
              <p className="case-quote">"{c.quote}"</p>
              <div className="case-author">
                <strong>{c.author}</strong>
                <span>{c.role} @ {c.company}</span>
              </div>
              <a href="#" className="case-link">Read more <ArrowRight size={14} /></a>
            </div>
          ))}
        </div>
        <div className="stats-wrapper">
          <div className="stats-grid">
          {stats.map((s) => {
            const StatIcon = s.icon;
            return (
            <div key={s.label} className="stat-item">
              <StatIcon className="stat-icon" size={28} />
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
