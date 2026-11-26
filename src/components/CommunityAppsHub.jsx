import { Layers, Phone } from 'lucide-react';
import {
  COMMUNITY_APPS,
  CONTACT_PHONE_HREF,
  CONTACT_PHONE_RAW,
} from '../data/panIndiaData';

export default function CommunityAppsHub() {
  return (
    <section id="community-apps" className="section-pad apps-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Community Applications</span>
            <h2 className="display-title">
              Digital tools built for neighbourhoods, not tech insiders.
            </h2>
          </div>
          <p>
            Low-bandwidth, vernacular-ready apps bridging farmers, travellers, patients, and
            households with direct coordination.
          </p>
        </div>

        <div className="apps-grid">
          {COMMUNITY_APPS.map((app) => (
            <article key={app.id} className="app-preview-shell">
              <div className="app-preview-topbar">
                <div>
                  <span>{app.vertical}</span>
                  <h3>{app.name}</h3>
                </div>
                <Layers size={18} style={{ color: 'var(--gold-bright)', flexShrink: 0 }} />
              </div>

              <div className="app-preview-body">
                <p className="app-preview-summary">{app.tagline}</p>

                <div className="app-workflow-grid">
                  {app.workflows.map((flow) => (
                    <div key={flow.step} className="app-workflow-row">
                      <strong>{flow.step}</strong>
                      <span className="app-status-pill">{flow.status}</span>
                    </div>
                  ))}
                </div>

                <div className="app-preview-footer">
                  <span>{app.audience}</span>
                  <a href={CONTACT_PHONE_HREF} className="app-desk-link">
                    <Phone size={13} />
                    {CONTACT_PHONE_RAW}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
