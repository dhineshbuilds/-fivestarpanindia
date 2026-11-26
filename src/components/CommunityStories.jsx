import { COMMUNITY_VOICES } from '../data/panIndiaData';

export default function CommunityStories() {
  return (
    <section id="stories" className="section-pad stories-section" aria-label="Community voices">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Community Voices</span>
            <h2 className="display-title">
              Trusted across kitchens, journeys, and clinics.
            </h2>
          </div>
          <p>
            How housing cooperatives, senior travel circles, and neighbourhood clinics use Pan
            India’s services and community applications every week.
          </p>
        </div>

        <div className="stories-grid">
          {COMMUNITY_VOICES.map((item) => (
            <article key={item.author} className="story-card">
              <div>
                <div className="story-sector">{item.sector}</div>
                <blockquote className="story-quote">“{item.quote}”</blockquote>
              </div>
              <div className="story-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
