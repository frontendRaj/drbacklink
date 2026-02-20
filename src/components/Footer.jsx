import { Link2, FileText, BookOpen, ExternalLink } from 'lucide-react';
import './Footer.css';

const productLinks = [
  'ABC Plus', 'Guest Posts', 'Link Insertions', 'ABC Platinum',
  'Citations', 'Digital PR', 'Technical SEO', 'Local SEO',
];

const companyLinks = [
  { label: 'Case Studies', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Privacy Policy', href: '#' },
];

const resourceLinks = [
  { label: 'Blog', href: '#' },
  { label: 'List Your Site', href: '#' },
  { label: 'Schedule a Call', href: '#' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4 className="footer-heading"><Link2 size={18} /> Products</h4>
            <ul className="footer-links">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href="#"><Link2 size={14} className="footer-link-icon" /> {link}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading"><FileText size={18} /> Company</h4>
            <ul className="footer-links">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}><FileText size={14} className="footer-link-icon" /> {label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading"><BookOpen size={18} /> Resources</h4>
            <ul className="footer-links">
              {resourceLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}><ExternalLink size={14} className="footer-link-icon" /> {label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">© {new Date().getFullYear()} Dr Backlink</p>
        </div>
      </div>
    </footer>
  );
}
