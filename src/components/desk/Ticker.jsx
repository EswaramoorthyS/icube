import { MATERIALS } from '../../data/materials';
import Sparkline from './Sparkline';

/**
 * Infinite marquee of indicative material prices. Clicking a symbol loads it
 * into the trade desk. The second copy is hidden from assistive tech.
 */
export default function Ticker({ money, selectedId, onSelect }) {
  const loop = [...MATERIALS, ...MATERIALS];
  return (
    <div className="ticker" aria-label="Indicative material prices">
      <div className="ticker-track">
        {loop.map((material, index) => {
          const up = material.changePct >= 0;
          const duplicate = index >= MATERIALS.length;
          return (
            <button
              key={`${material.id}-${index}`}
              type="button"
              className={`ticker-item ${selectedId === material.id ? 'is-active' : ''}`}
              onClick={() => onSelect(material.id)}
              tabIndex={duplicate ? -1 : 0}
              aria-hidden={duplicate ? 'true' : undefined}
            >
              <span className="ticker-sym" style={{ color: material.accent }}>
                {material.symbol}
              </span>
              <span className="ticker-name">{material.shortName}</span>
              <span className="ticker-price">
                {money(material.basePrice, { decimals: material.basePrice < 1000 ? 2 : 0 })}
              </span>
              <span className={`ticker-chg ${up ? 'up' : 'down'}`}>
                {up ? '▲' : '▼'} {Math.abs(material.changePct).toFixed(2)}%
              </span>
              <Sparkline
                points={material.spark}
                color={up ? '#34d399' : '#fb7185'}
                width={44}
                height={16}
                strokeWidth={1.4}
                area={false}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
