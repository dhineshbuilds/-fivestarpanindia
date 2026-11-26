import { Phone } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_PHONE_RAW,
} from '../data/panIndiaData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/pan-india-logo.png" alt="Pan India 5-Star Logo" />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    lineHeight: 1.1,
                  }}
                >
                  Pan India
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-bright)',
                  }}
                >
                  Community Applications
                </div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.65, maxWidth: '34ch' }}>
              Integrating Food Processing, Tours &amp; Travels, and Health Care under a
              5-star community charter across India.
            </p>
          </div>

          <div>
            <h4 className="footer-col-title">Core Businesses</h4>
            <ul className="footer-links">
              <li>
                <a href="#businesses">Community Applications</a>
              </li>
              <li>
                <a href="#businesses">Food Processing</a>
              </li>
              <li>
                <a href="#businesses">Tours and Travels</a>
              </li>
              <li>
                <a href="#businesses">Health Care</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-links">
              <li>
                <a href="#community-apps">Community Applications</a>
              </li>
              <li>
                <a href="#standards">The 5-Star Standard</a>
              </li>
              <li>
                <a href="#stories">Community Voices</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Direct Phone Line</h4>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.86rem' }}>
              Speak directly with our central coordination desk:
            </p>
            <a
              href={CONTACT_PHONE_HREF}
              className="footer-phone-box"
              aria-label={`Call Pan India at ${CONTACT_PHONE_DISPLAY}`}
            >
              <Phone size={16} style={{ color: 'var(--gold-bright)' }} />
              <span>{CONTACT_PHONE_RAW}</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} Pan India · Community Applications</span>
          <span>Community Applications · Food Processing · Tours &amp; Travels · Health Care</span>
        </div>
      </div>
    </footer>
  );
}
