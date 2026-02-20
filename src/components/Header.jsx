import { useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import './Header.css';

const navLinks = [
  { label: 'Link Building', submenu: ['Guest Posts', 'Link Insertions'] },
  { label: 'AI Visibility', submenu: ['ABC AI Plus', 'Content Refresh', 'Digital PR'] },
  { label: 'Managed Services', submenu: ['ABC Plus', 'ABC Platinum'] },
  { label: 'Content', submenu: ['SEO Blogs', 'SEO Copywriting'] },
  { label: 'Other SEO', submenu: ['Citations', 'Technical SEO', 'Local SEO'] },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <header className="header">
      <div className="header-inner">
        <a href="/" className="logo">
          <img src="/logo.svg" alt="Dr Backlink" className="logo-img" />
        </a>

        <nav className="nav-desktop">
          {navLinks.map((item) => (
            <div
              key={item.label}
              className="nav-item"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-link">{item.label} <ChevronDown size={16} /></button>
              {activeDropdown === item.label && (
                <div className="dropdown">
                  {item.submenu.map((sub) => (
                    <a key={sub} href="#" className="dropdown-link">
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#" className="btn-link">Sign in</a>
          <a href="#contact" className="btn-primary">Start free trial <ArrowRight size={16} /></a>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          {navLinks.map((item) => (
            <div key={item.label} className="mobile-nav-item">
              <button className="mobile-nav-link">{item.label}</button>
              <div className="mobile-submenu">
                {item.submenu.map((sub) => (
                  <a key={sub} href="#" className="mobile-dropdown-link">
                    {sub}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <div className="mobile-actions">
            <a href="#" className="btn-link">Sign in</a>
            <a href="#contact" className="btn-primary">Start free trial</a>
          </div>
        </div>
      )}
    </header>
  );
}
