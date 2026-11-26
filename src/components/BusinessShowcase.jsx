import { BUSINESS_VERTICALS } from '../data/panIndiaData';
import BusinessCard from './BusinessCard';

export default function BusinessShowcase({ activeVerticalId, onSelectVertical }) {
  return (
    <section id="businesses" className="section-pad businesses-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Core Enterprises</span>
            <h2 className="display-title">
              Four essential businesses powering resilient communities.
            </h2>
          </div>
          <p>
            Pan India serves neighbourhoods through Community Applications, Food Processing,
            Tours &amp; Travels, and accessible primary Health Care.
          </p>
        </div>

        <div className="triptych-grid" role="list" aria-label="Pan India four core businesses">
          {BUSINESS_VERTICALS.map((biz) => (
            <BusinessCard
              key={biz.id}
              business={biz}
              isHighlighted={biz.id === activeVerticalId}
              onSelect={onSelectVertical}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
