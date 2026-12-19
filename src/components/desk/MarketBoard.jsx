import { MATERIALS } from '../../data/materials';
import Sparkline from './Sparkline';

function MaterialCard({ material, selected, money, onSelect }) {
  const rise = material.changePct >= 0;

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
  };

  return (
    <button
      type="button"
      className={`material-card ${selected ? 'is-selected' : ''}`}
      style={{ '--accent': material.accent }}
      onClick={() => onSelect(material.id)}
      onMouseMove={handleMove}
      aria-pressed={selected}
      aria-label={`${material.name}, ${money(material.basePrice)} per ${material.unit}, ${
        rise ? 'up' : 'down'
      } ${Math.abs(material.changePct).toFixed(2)} percent. Load in trade desk`}
    >
      <span className="mc-top">
        <span className="tile" aria-hidden="true">
          {material.symbol}
        </span>
        <span className="mc-id">
          <span className="mc-category">{material.category}</span>
          <span className="mc-name">{material.name}</span>
        </span>
        <span className={`change mc-change ${rise ? 'up' : 'down'}`}>
          {rise ? '▲' : '▼'} {Math.abs(material.changePct).toFixed(2)}%
        </span>
      </span>

      <span className="mc-price-row">
        <span className="mc-price">{money(material.basePrice)}</span>
        <span className="mc-unit">/ {material.unit}</span>
      </span>

      <span className="mc-spark">
        <Sparkline
          points={material.spark}
          color={rise ? '#34d399' : '#fb7185'}
          width={150}
          height={40}
          strokeWidth={1.8}
          className="mc-spark-svg"
        />
      </span>

      <span className="mc-foot">
        <span className="mc-grade">
          <b>{material.grades[0].label}</b> · {material.grades[0].score}/100
        </span>
        <span className="mc-hs">HS {material.hsCode}</span>
      </span>

      <span className="mc-cta">
        {selected ? (
          <>
            <span className="mc-cta-dot" /> Loaded in trade desk
          </>
        ) : (
          'Trade this material →'
        )}
      </span>
    </button>
  );
}

export default function MarketBoard({ selectedId, onSelect, money }) {
  return (
    <section className="section" id="market">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">01 · Market board</span>
            <h2>
              Ten essential materials. <span className="text-gradient">One transparent desk.</span>
            </h2>
          </div>
          <p className="section-lead">
            Every card carries a benchmark grade and indicative price. Pick any material to load it
            into the trade desk — quality and quantity reprice in real time.
          </p>
        </div>

        <div className="material-grid">
          {MATERIALS.map((material) => (
            <MaterialCard
              key={material.id}
              material={material}
              selected={selectedId === material.id}
              money={money}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
