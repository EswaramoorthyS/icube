import { useRef } from 'react';
import useCountUp from '../../hooks/useCountUp';
import { MATERIALS } from '../../data/materials';
import { formatPct } from '../../lib/trade';
import { Icon, ModeIcon } from './Icons';
import ParticleField from './ParticleField';
import Sparkline from './Sparkline';

function HeroStat({ value, suffix = '', label, decimals = 0 }) {
  const current = useCountUp(value, { decimals });
  return (
    <div className="hero-stat">
      <span className="hero-stat-value">
        {Number(current).toLocaleString('en-IN', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
        {suffix}
      </span>
      <span className="hero-stat-label">{label}</span>
    </div>
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function Hero({ quote, money, side }) {
  const heroRef = useRef(null);
  const tiltRef = useRef(null);
  const cardRef = useRef(null);

  const { material, grade, quantity, origin, dest, destCountry, mode, incoterm, transitDays } = quote;

  const handleHeroMove = (event) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const handleTiltMove = (event) => {
    if (prefersReducedMotion()) return;
    const wrap = tiltRef.current;
    const card = cardRef.current;
    if (!wrap || !card) return;
    const rect = wrap.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg)`;
  };

  const handleTiltLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  const priceDisplay = side === 'sell' ? quote.offer.netPayout : quote.landedTotal;
  const rise = material.changePct >= 0;

  return (
    <section className="hero" id="top" ref={heroRef} onMouseMove={handleHeroMove}>
      <ParticleField />
      <div className="hero-aurora" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="live-dot" /> Global materials exchange · live desk
          </span>
          <h1>
            Source quality materials.
            <br />
            <span className="text-gradient">Ship anywhere.</span>
          </h1>
          <p className="hero-lead">
            ICube prices every trade on verified <b>quality</b> and order <b>quantity</b>, then plans
            the freight, duty and import paperwork from one city to another — or across borders.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href="#trade">
              Open the trade desk <Icon name="arrowRight" size={18} />
            </a>
            <a className="btn btn-ghost btn-lg" href="#shipments">
              <Icon name="globe" size={18} /> Plan a shipment
            </a>
          </div>

          <div className="hero-stats" aria-label="Desk highlights">
            <HeroStat value={MATERIALS.length} label="Materials on the desk" />
            <HeroStat value={36} suffix="+" label="Sourcing & port cities" />
            <HeroStat value={9} label="Countries served" />
            <HeroStat value={99.2} decimals={1} suffix="%" label="On-time dispatch" />
          </div>
        </div>

        <div
          className="hero-visual"
          ref={tiltRef}
          onMouseMove={handleTiltMove}
          onMouseLeave={handleTiltLeave}
        >
          <div className="hero-terminal" ref={cardRef}>
            <div className="terminal-bar">
              <span className="terminal-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="terminal-title">ICube Terminal</span>
              <span className="terminal-live">
                <span className="live-dot" /> Live quote
              </span>
            </div>

            <div className="terminal-head">
              <span
                className="tile tile-lg"
                style={{ '--tile-color': material.accent }}
                aria-hidden="true"
              >
                {material.symbol}
              </span>
              <div className="terminal-name">
                <strong>{material.name}</strong>
                <span>
                  {material.category} · HS {material.hsCode} · {material.unit}
                </span>
              </div>
              <span className={`change ${rise ? 'up' : 'down'}`}>
                {rise ? '▲' : '▼'} {Math.abs(material.changePct).toFixed(2)}%
              </span>
            </div>

            <div className="terminal-price-row">
              <div>
                <span className="terminal-price">{money(material.basePrice)}</span>
                <span className="terminal-unit">/ {material.unit}</span>
              </div>
              <Sparkline
                points={material.spark}
                color={rise ? '#34d399' : '#fb7185'}
                width={200}
                height={56}
                strokeWidth={2.2}
                className="terminal-spark"
              />
            </div>

            <div className="terminal-grid">
              <div className="terminal-cell">
                <span>Quality</span>
                <strong>{grade.label}</strong>
                <small>Score {grade.score}/100</small>
              </div>
              <div className="terminal-cell">
                <span>Quantity</span>
                <strong>
                  {quantity.toLocaleString('en-IN')} {material.unit}
                </strong>
                <small>Tier {formatPct(quote.tier.discount, 1)} off</small>
              </div>
              <div className="terminal-cell">
                <span>Route</span>
                <strong>
                  {origin.name} → {dest.name}
                </strong>
                <small>
                  {mode.label} · {incoterm}
                </small>
              </div>
              <div className="terminal-cell terminal-cell-total">
                <span>{side === 'sell' ? 'Net payout' : 'Landed cost'}</span>
                <strong>{money(priceDisplay)}</strong>
                <small>
                  {side === 'sell' ? 'Instant settlement' : `Duty ${formatPct(quote.dutyRate, 1)} · ${destCountry.name}`}
                </small>
              </div>
            </div>

            <div className="terminal-eta">
              <span className="terminal-eta-icon">
                <ModeIcon mode={mode.icon} size={17} />
              </span>
              <div className="terminal-eta-track">
                <span className="terminal-eta-fill" style={{ width: `${Math.min(100, Math.max(14, transitDays * 6))}%` }} />
              </div>
              <span className="terminal-eta-label">~{transitDays} days</span>
            </div>
          </div>

          <div className="float-badge float-badge-quality">
            <span className="float-badge-icon">
              <Icon name="shield" size={17} />
            </span>
            <span>
              <b>Quality {grade.score}/100</b>
              <small>{grade.label} verified</small>
            </span>
          </div>

          <div className="float-badge float-badge-import">
            <span className="float-badge-icon">
              <Icon name="doc" size={17} />
            </span>
            <span>
              <b>Import duty {formatPct(quote.dutyRate, 1)}</b>
              <small>HS {material.hsCode} · {destCountry.name}</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
