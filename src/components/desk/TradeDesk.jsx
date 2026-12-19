import Slider from '@mui/material/Slider';
import { MATERIALS } from '../../data/materials';
import {
  BID_SPREAD,
  chargeRows,
  formatPct,
  formatQty,
  getCity,
  getNextTier,
  signedMoney,
} from '../../lib/trade';
import { Icon, ModeIcon } from './Icons';
import MaterialArt from './MaterialArt';

const sliderSx = {
  color: '#f6b35a',
  height: 6,
  padding: '14px 0',
  '& .MuiSlider-thumb': {
    width: 18,
    height: 18,
    background: '#0b1220',
    border: '2px solid #f6b35a',
    boxShadow: '0 0 0 0 rgba(246,179,90,0)',
    transition: 'box-shadow .2s',
    '&:hover, &.Mui-focusVisible': {
      boxShadow: '0 0 0 8px rgba(246,179,90,.18)',
    },
  },
  '& .MuiSlider-rail': { background: 'rgba(148,163,184,.22)', opacity: 1 },
  '& .MuiSlider-track': { border: 'none', background: 'linear-gradient(90deg,#f6b35a,#ffd38a)' },
};

function QuoteRow({ label, sub, value, tone = '', badge }) {
  return (
    <div className={`q-row ${tone ? `q-row-${tone}` : ''}`}>
      <div className="q-row-label">
        <span>{label}</span>
        {sub && <small>{sub}</small>}
      </div>
      <div className="q-row-value">
        {badge && <em className="q-badge">{badge}</em>}
        {value}
      </div>
    </div>
  );
}

export default function TradeDesk({
  side,
  onSideChange,
  quote,
  money,
  onMaterialChange,
  onGradeChange,
  onQuantityChange,
  onPlaceOrder,
}) {
  const { material, grade, quantity, tier, origin, dest, destCountry, mode, incotermInfo } = quote;
  const unit = material.unit;
  const stepper = material.maxOrder >= 2000 ? 50 : material.maxOrder >= 500 ? 10 : 1;
  const presets = Array.from(
    new Set([0.1, 0.25, 0.5, 1].map((fraction) => Math.max(1, Math.round(material.maxOrder * fraction)))),
  );
  const nextTier = getNextTier(material, quantity);
  const remaining = nextTier ? nextTier.min - quantity : 0;
  const rows = chargeRows(quote);

  const setQty = (value) => {
    const clamped = Math.min(material.maxOrder, Math.max(1, Math.floor(Number(value) || 1)));
    onQuantityChange(clamped);
  };

  return (
    <section className="section" id="trade">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">02 · Trade desk</span>
            <h2>
              Buy or sell with <span className="text-gradient">quality &amp; quantity</span> priced in.
            </h2>
          </div>
          <p className="section-lead">
            Every grade carries a verified quality score and price multiplier. Order size unlocks
            volume tiers, while the landed-cost engine folds freight, duty and taxes into one number.
          </p>
        </div>

        <div className="trade-spotlight" style={{ '--accent': material.accent }}>
          <div className="ts-art" aria-hidden="true">
            <MaterialArt id={material.id} accent={material.accent} />
            <span className="ts-art-tag">{material.tag || material.category}</span>
          </div>
          <div className="ts-copy">
            <span className="ts-kicker">
              {material.category} · HS {material.hsCode} · per {unit}
            </span>
            <h3>{material.name}</h3>
            <p>{material.summary}</p>
            <div className="ts-facts">
              <span>
                <small>Stock on hand</small>
                <b>{formatQty(material.stock, unit)}</b>
              </span>
              <span>
                <small>Quality grades</small>
                <b>{material.grades.length} verified</b>
              </span>
              <span>
                <small>Factory origin</small>
                <b>{getCity(material.originCityId).name}</b>
              </span>
              <span>
                <small>Selected grade</small>
                <b>{grade.label} · {grade.score}/100</b>
              </span>
            </div>
          </div>
          <div className="ts-flow">
            <span className="ts-flow-label">Trade flow</span>
            <ol className="ts-flow-steps">
              <li className="is-done">
                <b>01</b>
                <span>Factory</span>
                <small>{origin.name}</small>
              </li>
              <li className="is-done">
                <b>02</b>
                <span>Freight</span>
                <small>{mode.label}</small>
              </li>
              <li className={quote.international ? 'is-done' : ''}>
                <b>03</b>
                <span>Customs</span>
                <small>{quote.international ? `Duty ${formatPct(quote.dutyRate, 1)}` : 'Domestic'}</small>
              </li>
              <li>
                <b>04</b>
                <span>Delivered</span>
                <small>{dest.name}</small>
              </li>
            </ol>
            <span className="ts-flow-track" aria-hidden="true">
              <span className="ts-flow-runner" />
            </span>
            <span className="ts-flow-note">
              <ModeIcon mode={mode.icon} size={15} /> {origin.name} → {dest.name} · ~{quote.transitDays} days
            </span>
          </div>
        </div>

        <div className="trade-grid">
          <div className="panel trade-form">
            <div className="side-toggle" role="tablist" aria-label="Trade side">
              <button
                type="button"
                role="tab"
                aria-selected={side === 'buy'}
                className={`side-btn ${side === 'buy' ? 'is-active is-buy' : ''}`}
                onClick={() => onSideChange('buy')}
              >
                <span className="side-dot" /> Buy material
                <small>Landed to your city</small>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={side === 'sell'}
                className={`side-btn ${side === 'sell' ? 'is-active is-sell' : ''}`}
                onClick={() => onSideChange('sell')}
              >
                <span className="side-dot" /> Sell material
                <small>Instant bid &amp; payout</small>
              </button>
            </div>

            <div className="form-block">
              <div className="form-label">
                <span>Material</span>
                <span className="form-hint">
                  {material.category} · HS {material.hsCode}
                </span>
              </div>
              <div className="select-shell">
                <span
                  className="tile tile-sm"
                  style={{ '--tile-color': material.accent }}
                  aria-hidden="true"
                >
                  {material.symbol}
                </span>
                <select
                  value={material.id}
                  onChange={(event) => onMaterialChange(event.target.value)}
                  aria-label="Material"
                >
                  {MATERIALS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — per {item.unit}
                    </option>
                  ))}
                </select>
              </div>
              <p className="form-note">{material.summary}</p>
            </div>

            <div className="form-block">
              <div className="form-label">
                <span>Quality grade</span>
                <span className="form-hint">Multiplier applies to the base material value</span>
              </div>
              <div className="grade-grid" role="radiogroup" aria-label="Quality grade">
                {material.grades.map((item) => {
                  const active = item.id === grade.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`grade-card ${active ? 'is-active' : ''}`}
                      onClick={() => onGradeChange(item.id)}
                    >
                      <span className="grade-top">
                        <span className="grade-name">{item.label}</span>
                        <span className="grade-mult">
                          {item.multiplier > 1 ? '+' : ''}
                          {formatPct(item.multiplier - 1, 1)}
                        </span>
                      </span>
                      <span className="grade-note">{item.note}</span>
                      <span className="grade-meter" aria-hidden="true">
                        <span style={{ width: `${item.score}%` }} />
                      </span>
                      <span className="grade-score">
                        Quality score <b>{item.score}</b>/100
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-block">
              <div className="form-label">
                <span>Quantity</span>
                <span className="form-hint">
                  Max order {formatQty(material.maxOrder, unit)} · Stock {formatQty(material.stock, unit)}
                </span>
              </div>

              <div className="qty-row">
                <div className="qty-stepper">
                  <button
                    type="button"
                    aria-label={`Decrease quantity by ${stepper}`}
                    onClick={() => setQty(quantity - stepper)}
                  >
                    −
                  </button>
                  <label className="qty-input">
                    <input
                      type="number"
                      min="1"
                      max={material.maxOrder}
                      value={quantity}
                      onChange={(event) => setQty(event.target.value)}
                      aria-label={`Quantity in ${unit}`}
                    />
                    <span>{unit}</span>
                  </label>
                  <button
                    type="button"
                    aria-label={`Increase quantity by ${stepper}`}
                    onClick={() => setQty(quantity + stepper)}
                  >
                    +
                  </button>
                </div>
                <div className="qty-presets" aria-label="Quick quantities">
                  {presets.map((value) => (
                    <button
                      key={value}
                      type="button"
                      className={`chip ${value === quantity ? 'is-active' : ''}`}
                      onClick={() => setQty(value)}
                    >
                      {value.toLocaleString('en-IN')} {unit}
                    </button>
                  ))}
                </div>
              </div>

              <Slider
                value={Math.min(quantity, material.maxOrder)}
                min={1}
                max={material.maxOrder}
                step={1}
                size="small"
                onChange={(_, value) => onQuantityChange(Array.isArray(value) ? value[0] : value)}
                aria-label={`Quantity slider in ${unit}`}
                sx={sliderSx}
              />
              <div className="qty-scale">
                <span>1 {unit}</span>
                <span>{formatQty(material.maxOrder, unit)}</span>
              </div>

              <div className={`tier-hint ${tier.discount > 0 ? 'is-unlocked' : ''}`}>
                <Icon name="bolt" size={16} />
                {nextTier ? (
                  <span>
                    <b>
                      {tier.discount > 0
                        ? `Tier unlocked · ${formatPct(tier.discount, 1)} ${side === 'buy' ? 'off' : 'volume premium'}`
                        : 'Standard volume tier'}
                    </b>{' '}
                    — add {formatQty(remaining, unit)} more to reach {formatPct(nextTier.discount, 1)}{' '}
                    {side === 'buy' ? 'off' : 'premium'}.
                  </span>
                ) : (
                  <span>
                    <b>Top volume tier unlocked · {formatPct(tier.discount, 1)}</b>{' '}
                    {side === 'buy' ? 'off this order' : 'volume premium'}.
                  </span>
                )}
              </div>
            </div>
          </div>

          <aside className="panel quote-card" aria-label="Live quote">
            <div className="quote-head">
              <div>
                <span className="quote-kicker">Live quote</span>
                <h3>
                  {side === 'buy' ? 'Buy order estimate' : 'Sell offer estimate'}
                </h3>
              </div>
              <span className="quote-live">
                <span className="live-dot" /> Updates live
              </span>
            </div>

            <div className="quote-title">
              <span
                className="tile tile-md"
                style={{ '--tile-color': material.accent }}
                aria-hidden="true"
              >
                {material.symbol}
              </span>
              <div>
                <strong>{material.name}</strong>
                <span>
                  {grade.label} · {formatQty(quantity, unit)}
                </span>
              </div>
              <span className={`quote-side quote-side-${side}`}>{side === 'buy' ? 'BUY' : 'SELL'}</span>
            </div>

            <div className="q-rows">
              <QuoteRow
                label="Base value"
                sub={`${formatQty(quantity, unit)} × ${money(material.basePrice)}`}
                value={money(quote.baseAmount)}
              />
              <QuoteRow
                label={`Quality adjustment · ${grade.label}`}
                sub={`Score ${grade.score}/100 · ×${grade.multiplier.toFixed(2)}`}
                value={signedMoney(quote.qualityAdj)}
                tone={quote.qualityAdj > 0 ? 'up' : quote.qualityAdj < 0 ? 'down' : ''}
              />

              {side === 'buy' ? (
                <>
                  <QuoteRow
                    label="Volume discount"
                    sub={
                      tier.discount > 0
                        ? `${tier.min}+ ${unit} tier · ${formatPct(tier.discount, 1)} off`
                        : 'Standard tier — no discount yet'
                    }
                    value={signedMoney(quote.volumeDiscount)}
                    tone={quote.volumeDiscount < 0 ? 'up' : ''}
                  />

                  <div className="q-divider">
                    <span>Logistics &amp; import</span>
                    <span>
                      {origin.name} → {dest.name}
                    </span>
                  </div>

                  {rows.map((row) => (
                    <QuoteRow
                      key={row.key}
                      label={row.label}
                      sub={row.note}
                      value={money(row.value)}
                      badge={quote.international && quote.sellerCovers[row.key] ? 'Seller' : undefined}
                    />
                  ))}

                  <div className="q-total">
                    <div>
                      <span>Total landed cost</span>
                      <small>
                        {money(quote.landedPerUnit, { decimals: quote.landedPerUnit < 100 ? 2 : 0 })} / {unit}{' '}
                        · delivered {dest.name}, {destCountry.name}
                      </small>
                    </div>
                    <strong aria-live="polite">{money(quote.landedTotal)}</strong>
                  </div>
                </>
              ) : (
                <>
                  <QuoteRow
                    label="Volume premium"
                    sub={
                      tier.discount > 0
                        ? `${tier.min}+ ${unit} tier · ${formatPct(tier.discount, 1)} premium`
                        : 'Standard tier — sell more to earn a premium'
                    }
                    value={signedMoney(quote.offer.volumeBonus)}
                    tone={quote.offer.volumeBonus > 0 ? 'up' : ''}
                  />
                  <QuoteRow
                    label="Gross offer"
                    sub="Benchmark × quality × volume premium"
                    value={money(quote.offer.grossOffer)}
                  />
                  <QuoteRow
                    label="Platform fee"
                    sub={`${formatPct(BID_SPREAD, 1)} of gross offer · pickup arranged by ICube`}
                    value={signedMoney(-quote.offer.platformFee)}
                    tone="down"
                  />
                  <div className="q-total">
                    <div>
                      <span>Net payout to you</span>
                      <small>Instant settlement · pickup from {origin.name}</small>
                    </div>
                    <strong aria-live="polite">{money(quote.offer.netPayout)}</strong>
                  </div>
                </>
              )}
            </div>

            {side === 'buy' ? (
              <>
                <div className="quote-route">
                  <span className="quote-route-chip">
                    <ModeIcon mode={mode.icon} size={15} /> {mode.label}
                  </span>
                  <span className="quote-route-chip">{incotermInfo.id}</span>
                  <span className="quote-route-chip">~{quote.transitDays} days</span>
                  <span className="quote-route-chip">{quote.distanceKm.toLocaleString('en-IN')} km</span>
                </div>
                <div className="incoterm-note">
                  <b>{incotermInfo.id}</b> {incotermInfo.blurb}{' '}
                  <a href="#shipments">Change route &amp; incoterm</a>
                </div>
              </>
            ) : (
              <div className="incoterm-note">
                <b>How the bid works</b> Benchmark × quality multiplier, plus your volume premium,
                less the {formatPct(BID_SPREAD, 1)} platform fee. ICube picks up from {origin.name}.
              </div>
            )}

            <button
              type="button"
              className={`btn btn-lg btn-block ${side === 'buy' ? 'btn-primary' : 'btn-sell'}`}
              onClick={onPlaceOrder}
              disabled={quantity < 1}
            >
              {side === 'buy' ? (
                <>
                  Confirm buy · {money(quote.landedTotal)} <Icon name="arrowRight" size={18} />
                </>
              ) : (
                <>
                  Accept offer · {money(quote.offer.netPayout)} <Icon name="arrowRight" size={18} />
                </>
              )}
            </button>
            <p className="quote-disclaimer">
              Indicative estimate in {material.unit === 'm³' ? 'cubic metres' : 'metric tonnes'}. Duty
              and taxes are estimates subject to destination assessment.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
