import { Star } from 'lucide-react';
import { FIVE_STAR_STANDARDS } from '../data/panIndiaData';

export default function QualityStandards() {
  return (
    <section id="standards" className="section-pad standards-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">The 5-Star Standard</span>
            <h2 className="display-title">
              Five commitments behind the Pan India emblem.
            </h2>
          </div>
          <p>
            The burgundy five and burnished gold star in our mark represent five measurable
            promises across food safety, travel reliability, primary health care, and community
            accountability.
          </p>
        </div>

        <div className="standards-grid">
          {FIVE_STAR_STANDARDS.map((item) => (
            <article
              key={item.num}
              className={`standard-card ${item.wide ? 'wide' : ''}`}
            >
              <div>
                <div className="standard-num">
                  <span>{item.num}</span>
                  <Star size={20} fill="currentColor" strokeWidth={1.5} />
                </div>
                <h3>{item.title}</h3>
              </div>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
