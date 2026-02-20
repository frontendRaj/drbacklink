import { Sparkles, ArrowRight, Calendar, Link2, TrendingUp, BarChart3, Globe } from 'lucide-react';
import './Hero.css';

const platforms = [
  'Google', 'Moz', 'Ahrefs', 'Semrush', 'Majestic',
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-gradient-orb hero-gradient-orb-1" />
        <div className="hero-gradient-orb hero-gradient-orb-2" />
        <div className="hero-gradient-orb hero-gradient-orb-3" />
      </div>
      <div className="hero-content">
        <span className="hero-badge">
          <Sparkles size={16} /> High-quality backlinks that drive real results
        </span>
        <h1 className="hero-title">
          The easiest way to build authority and grow your rankings
        </h1>
        <p className="hero-subtitle">
          Stay organized and get more done in less time with our simple yet powerful
          link building service for agencies, brands, and marketers.
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="hero-cta-primary">Get started for free <ArrowRight size={18} /></a>
          <a href="#contact" className="hero-cta-secondary"><Calendar size={18} /> Book a demo</a>
        </div>
        <p className="hero-trial">Free consultation — No credit card required.</p>
        <div className="hero-integrations">
          <span className="integrations-label"><Globe size={16} /> Trusted by SEO teams at</span>
          <div className="integrations-logos">
            {platforms.map((p) => (
              <span key={p} className="integration-logo">{p}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="hero-preview">
        <div className="preview-card">
          <div className="preview-header">
            <span className="preview-badge">Link Building Dashboard</span>
            <span className="preview-time">Last 30 days</span>
          </div>
          <div className="preview-metrics">
            <div className="preview-metric">
              <Link2 className="metric-icon" size={24} />
              <span className="metric-value">127</span>
              <span className="metric-label">Links Built</span>
            </div>
            <div className="preview-metric">
              <TrendingUp className="metric-icon" size={24} />
              <span className="metric-value">+34%</span>
              <span className="metric-label">Organic Traffic</span>
            </div>
            <div className="preview-metric">
              <BarChart3 className="metric-icon" size={24} />
              <span className="metric-value">89</span>
              <span className="metric-label">DA Avg</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
