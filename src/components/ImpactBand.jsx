import { IMPACT_STATS } from '../data/panIndiaData';

export default function ImpactBand() {
  return (
    <section className="impact-band" aria-label="Pan India institutional overview">
      <div className="container">
        <div className="impact-top">
          <div>
            <span className="eyebrow eyebrow-light">Unified Ecosystem</span>
            <h2>Three essential pillars. One community heartbeat.</h2>
          </div>
          <p>
            When clean food supply, dependable family travel, and neighbourhood healthcare share
            a single trusted community platform, households spend less time coordinating and more
            time thriving together.
          </p>
        </div>

        <div className="impact-metrics">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="impact-metric">
              <div className="impact-value">{stat.value}</div>
              <div className="impact-label">{stat.label}</div>
              <div className="impact-note">{stat.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
