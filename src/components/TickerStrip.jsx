import { CONTACT_PHONE_RAW } from '../data/panIndiaData';

const TICKER_ITEMS = [
  'Community Applications · Civic & Neighbourhood Tech',
  'Food Processing · Farm-to-Pantry Cold Chains',
  'Tours & Travels · Heritage & Pilgrimage Circuits',
  'Health Care · Neighbourhood Primary Clinics',
  `Direct Assistance · ${CONTACT_PHONE_RAW}`,
];

export default function TickerStrip() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="ticker-band" aria-label="Pan India highlights">
      <div className="ticker-track">
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`} className="ticker-item">
            <span className="ticker-star" aria-hidden="true">
              ★
            </span>
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
