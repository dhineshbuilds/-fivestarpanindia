import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { CONTACT_PHONE_HREF, CONTACT_PHONE_RAW } from '../data/panIndiaData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: 'Businesses', href: '#businesses' },
    { label: 'Community Apps', href: '#community-apps' },
    { label: '5-Star Standard', href: '#standards' },
    { label: 'Community Voices', href: '#stories' },
  ];

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <a href="#top" className="brand-lockup" aria-label="Pan India Home">
          <img
            src="/pan-india-logo.png"
            alt="Pan India 5-Star Logo"
            className="brand-mark"
          />
          <span className="brand-text">
            <span className="brand-name">Pan India</span>
            <span className="brand-sub">Community Applications</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right-actions">
          <a
            href={CONTACT_PHONE_HREF}
            className="phone-pill"
            aria-label={`Call Pan India at ${CONTACT_PHONE_RAW}`}
          >
            <Phone size={15} strokeWidth={2.2} />
            <span>{CONTACT_PHONE_RAW}</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="mobile-nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
