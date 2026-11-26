import { CheckCircle2 } from 'lucide-react';

export default function BusinessCard({ business, isHighlighted, onSelect }) {
  return (
    <article
      className={`vertical-card ${isHighlighted ? 'active' : ''}`}
      role="listitem"
      onClick={() => onSelect(business.id)}
    >
      <div className="vertical-card-media">
        <img src={business.image} alt={business.imageAlt} />
        <span className="vertical-badge">
          {business.index} · {business.shortTag}
        </span>
      </div>

      <div className="vertical-card-body">
        <h3 className="vertical-card-title">{business.name}</h3>
        <p className="vertical-card-desc">{business.summary}</p>

        <ul className="card-compact-list">
          {business.capabilities.map((cap) => (
            <li key={cap.title}>{cap.title}</li>
          ))}
        </ul>

        <div className="card-cert-row">
          {business.certifications.slice(0, 3).map((cert) => (
            <span key={cert} className="card-cert-pill">
              <CheckCircle2 size={11} />
              {cert}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
