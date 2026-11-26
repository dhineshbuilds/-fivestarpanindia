import { ArrowUpRight, Phone } from 'lucide-react';
import {
  BUSINESS_VERTICALS,
  CONTACT_PHONE_HREF,
  CONTACT_PHONE_RAW,
} from '../data/panIndiaData';

export default function HeroBanner({ onSelectVertical }) {
  const handlePillarJump = (id) => {
    onSelectVertical(id);
    const el = document.getElementById('businesses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">Pan India · Four Core Businesses</span>
          <h1 className="display-title hero-title">
            Serving everyday Bharat through <em>apps, food, travel,</em> and <em>care.</em>
          </h1>
          <p className="hero-lead">
            Pan India operates across four essential pillars —{' '}
            <strong>Community Applications</strong>, <strong>Food Processing</strong>,{' '}
            <strong>Tours and Travels</strong>, and <strong>Health Care</strong> — built for
            Indian households, cooperatives, and neighbourhoods.
          </p>

          <div className="hero-actions">
            <a href="#businesses" className="btn btn-primary">
              Explore Our 4 Businesses
              <ArrowUpRight size={17} />
            </a>
            <a href="#community-apps" className="btn btn-secondary">
              View Community Apps
            </a>
          </div>

          <div className="hero-pillars" aria-label="Four core Pan India businesses">
            {BUSINESS_VERTICALS.map((biz) => (
              <button
                key={biz.id}
                type="button"
                className="hero-pillar-btn"
                onClick={() => handlePillarJump(biz.id)}
              >
                <span className="hero-pillar-index">{biz.index}</span>
                <span className="hero-pillar-name">{biz.name}</span>
                <span className="hero-pillar-meta">{biz.shortTag}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hero-visual-wrap">
          <div className="hero-frame">
            <img
              src="/images/hero-pan-india.jpg"
              alt="Pan India modern sandstone and cream enterprise campus in morning light"
            />
          </div>

          <div className="hero-seal-card">
            <img src="/pan-india-logo.png" alt="Pan India 5-Star emblem" />
            <div>
              <div className="hero-seal-title">5-Star Community Charter</div>
              <div className="hero-seal-sub">
                Direct desk:{' '}
                <a
                  href={CONTACT_PHONE_HREF}
                  style={{
                    color: 'var(--maroon)',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                  }}
                >
                  <Phone size={12} />
                  {CONTACT_PHONE_RAW}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
