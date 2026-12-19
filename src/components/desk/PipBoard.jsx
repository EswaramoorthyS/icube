import { MATERIALS } from '../../data/materials';
import { formatPct, formatQty } from '../../lib/trade';
import { Icon, LogoMark } from './Icons';
import Sparkline from './Sparkline';

/**
 * Compact live board rendered inside a Document Picture-in-Picture window or
 * an in-page floating panel when the browser cannot open one. Deliberately
 * built from plain HTML + shared CSS so cloning stylesheets is all it needs.
 */
export default function PipBoard({ quote, money, currency, side, onClose, inPage = false }) {
  const {
    material,
    grade,
    quantity,
    origin,
    dest,
    destCountry,
    mode,
    incoterm,
    transitDays,
    landedTotal,
    landedPerUnit,
    offer,
    dutyRate,
  } = quote;

  const total = side === 'sell' ? offer.netPayout : landedTotal;
  const movers = [...MATERIALS]
    .sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct))
    .slice(0, 5);

  return (
    <div className={`pip-board ${inPage ? 'pip-board-inpage' : ''}`}>
      <div className="pip-top">
        <span className="pip-brand">
          <LogoMark size={26} />
          <span>
            <b>ICube</b>
            <small>Live board</small>
          </span>
        </span>
        <span className="pip-live">
          <span className="live-dot" /> Live
        </span>
        {inPage && onClose && (
          <button
            type="button"
            className="pip-close"
            onClick={onClose}
            aria-label="Close picture-in-picture board"
          >
            <Icon name="close" size={15} />
          </button>
        )}
      </div>

      <div className="pip-quote">
        <div className="pip-quote-head">
          <span
            className="tile tile-sm"
            style={{ '--tile-color': material.accent }}
            aria-hidden="true"
          >
            {material.symbol}
          </span>
          <div className="pip-quote-name">
            <b>{material.name}</b>
            <small>
              {grade.label} · {grade.score}/100
            </small>
          </div>
          <span className={`quote-side quote-side-${side}`}>{side === 'buy' ? 'BUY' : 'SELL'}</span>
        </div>

        <div className="pip-total-row">
          <div>
            <small>{side === 'buy' ? 'Landed total' : 'Net payout'}</small>
            <strong>{money(total)}</strong>
          </div>
          <div className="pip-qty">
            <small>Quantity</small>
            <span>{formatQty(quantity, material.unit)}</span>
          </div>
        </div>

        <div className="pip-route">
          <span>
            {origin.name} → {dest.name}
          </span>
          <span>
            {mode.label} · {incoterm} · ~{transitDays}d
          </span>
        </div>
        {side === 'buy' && (
          <div className="pip-route">
            <span>
              Duty {formatPct(dutyRate, 1)} · {destCountry.name}
            </span>
            <span>
              {money(landedPerUnit, { decimals: landedPerUnit < 100 ? 2 : 0 })}/{material.unit}
            </span>
          </div>
        )}
      </div>

      <div className="pip-movers">
        <div className="pip-section-title">
          <span>Market movers</span>
          <small>{currency} · indicative</small>
        </div>
        {movers.map((item) => {
          const up = item.changePct >= 0;
          return (
            <div
              key={item.id}
              className={`pip-mover ${item.id === material.id ? 'is-current' : ''}`}
            >
              <span className="pip-mover-sym" style={{ color: item.accent }}>
                {item.symbol}
              </span>
              <span className="pip-mover-name">{item.shortName}</span>
              <Sparkline
                points={item.spark}
                color={up ? '#34d399' : '#fb7185'}
                width={46}
                height={16}
                strokeWidth={1.4}
                area={false}
              />
              <span className="pip-mover-price">
                {money(item.basePrice, { decimals: item.basePrice < 1000 ? 2 : 0 })}
              </span>
              <span className={`pip-mover-chg ${up ? 'up' : 'down'}`}>
                {up ? '▲' : '▼'} {Math.abs(item.changePct).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>

      <div className="pip-foot">Synced live with your trade desk</div>
    </div>
  );
}
