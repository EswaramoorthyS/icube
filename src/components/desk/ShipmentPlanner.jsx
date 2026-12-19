import { CITIES_BY_COUNTRY, COUNTRIES, INCOTERMS, SHIP_MODES } from '../../data/materials';
import {
  formatDate,
  formatNumber,
  formatPct,
  formatQty,
  getCity,
} from '../../lib/trade';
import { Icon, ModeIcon } from './Icons';

const COVER_KEYS = ['originHandling', 'freight', 'insurance', 'duty', 'tax', 'destCharges'];

function coverLabel(key, quote) {
  switch (key) {
    case 'originHandling':
      return 'Origin handling';
    case 'freight':
      return quote.mode.label;
    case 'insurance':
      return 'Transit insurance';
    case 'duty':
      return 'Import duty';
    case 'tax':
      return quote.taxLabel;
    default:
      return 'Destination & last mile';
  }
}

function LandedRow({ label, sub, value, tone = '', strong = false }) {
  return (
    <div className={`landed-row ${strong ? 'is-strong' : ''}`}>
      <div className="landed-row-label">
        <span>{label}</span>
        {sub && <small>{sub}</small>}
      </div>
      <span className={`landed-row-value ${tone}`}>{value}</span>
    </div>
  );
}

export default function ShipmentPlanner({
  quote,
  money,
  onOriginChange,
  onDestChange,
  onModeChange,
  onIncotermChange,
  onSwapRoute,
  onUseFactoryOrigin,
}) {
  const {
    material,
    grade,
    quantity,
    origin,
    dest,
    originCountry,
    destCountry,
    international,
    mode,
    incoterm,
    incotermInfo,
    distanceKm,
    transitDays,
    chargeableKg,
    loads,
    charges,
    landedTotal,
    landedPerUnit,
  } = quote;

  const unit = material.unit;
  const originCities = CITIES_BY_COUNTRY[origin.country] || [];
  const destCities = CITIES_BY_COUNTRY[dest.country] || [];
  const allowedModes = Object.values(SHIP_MODES).filter((item) =>
    international ? !item.domestic : item.domestic,
  );
  const factoryCity = getCity(material.originCityId);
  const cif = quote.goodsValue + charges.freight + charges.insurance;
  const sellerKeys = international ? COVER_KEYS.filter((key) => quote.sellerCovers[key]) : [];
  const buyerKeys = international ? COVER_KEYS.filter((key) => !quote.sellerCovers[key]) : [];

  const handleCountry = (which, code) => {
    const firstCity = (CITIES_BY_COUNTRY[code] || [])[0];
    if (!firstCity) return;
    if (which === 'origin') onOriginChange(firstCity.id);
    else onDestChange(firstCity.id);
  };

  return (
    <section className="section" id="shipments">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">03 · Logistics &amp; import engine</span>
            <h2>
              From one city to another — <span className="text-gradient">or across borders.</span>
            </h2>
          </div>
          <p className="section-lead">
            Pick an origin and destination. ICube computes the route, transit time, chargeable weight
            and an landed-cost stack with duty, GST/VAT and Incoterm responsibility for imports.
          </p>
        </div>

        <div className="ship-grid">
          <div className="panel planner-card">
            <div className="route-builder">
              <div className="route-point">
                <span className="route-label">Origin</span>
                <label className="field">
                  <span>Country</span>
                  <select
                    value={origin.country}
                    onChange={(event) => handleCountry('origin', event.target.value)}
                    aria-label="Origin country"
                  >
                    {Object.values(COUNTRIES).map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>City</span>
                  <select
                    value={origin.id}
                    onChange={(event) => onOriginChange(event.target.value)}
                    aria-label="Origin city"
                  >
                    {originCities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                type="button"
                className="swap-btn"
                onClick={onSwapRoute}
                aria-label="Swap origin and destination"
                title="Swap origin and destination"
              >
                <Icon name="swap" size={18} />
              </button>

              <div className="route-point">
                <span className="route-label">Destination</span>
                <label className="field">
                  <span>Country</span>
                  <select
                    value={dest.country}
                    onChange={(event) => handleCountry('dest', event.target.value)}
                    aria-label="Destination country"
                  >
                    {Object.values(COUNTRIES).map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>City</span>
                  <select
                    value={dest.id}
                    onChange={(event) => onDestChange(event.target.value)}
                    aria-label="Destination city"
                  >
                    {destCities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="route-visual" aria-label={`Route from ${origin.name} to ${dest.name}`}>
              <div className="route-node">
                <span className="route-node-icon">
                  <Icon name="cube" size={17} />
                </span>
                <b>{origin.name}</b>
                <small>{originCountry.name}</small>
              </div>
              <div className="route-line" aria-hidden="true">
                <span className="route-dash" />
                <span className="route-mover">
                  <ModeIcon mode={mode.icon} size={15} />
                </span>
                <span className="route-meta">
                  {formatNumber(distanceKm)} km · ~{transitDays} days
                </span>
              </div>
              <div className="route-node route-node-end">
                <span className="route-node-icon">
                  <Icon name="globe" size={17} />
                </span>
                <b>{dest.name}</b>
                <small>{destCountry.name}</small>
              </div>
            </div>

            <div className="planner-block">
              <div className="form-label">
                <span>Freight mode</span>
                <span className="form-hint">
                  {international ? 'Cross-border · sea or air' : 'Domestic · road or rail'}
                </span>
              </div>
              <div className="mode-grid" role="radiogroup" aria-label="Freight mode">
                {allowedModes.map((item) => {
                  const active = mode.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`mode-card ${active ? 'is-active' : ''}`}
                      onClick={() => onModeChange(item.id)}
                    >
                      <span className="mode-icon">
                        <ModeIcon mode={item.icon} size={20} />
                      </span>
                      <span className="mode-text">
                        <b>{item.label}</b>
                        <small>{item.tagline}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {international ? (
              <div className="planner-block">
                <div className="form-label">
                  <span>Incoterm</span>
                  <span className="form-hint">Who arranges each cost leg</span>
                </div>
                <div className="incoterm-grid" role="radiogroup" aria-label="Incoterm">
                  {Object.values(INCOTERMS).map((item) => {
                    const active = incoterm === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`incoterm-card ${active ? 'is-active' : ''}`}
                        onClick={() => onIncotermChange(item.id)}
                      >
                        <b>{item.id}</b>
                        <small>{item.name}</small>
                      </button>
                    );
                  })}
                </div>
                <p className="incoterm-blurb">
                  <b>{incotermInfo.id} · {incotermInfo.name}</b> — {incotermInfo.blurb}
                </p>
              </div>
            ) : (
              <div className="domestic-note">
                <Icon name="check" size={16} />
                <span>
                  <b>Domestic movement.</b> No customs duty applies; {destCountry.taxLabel} at{' '}
                  {formatPct(quote.taxRate, 0)} is included on goods + freight. Terms: delivered to{' '}
                  {dest.name}.
                </span>
              </div>
            )}

            <div className="cargo-card">
              <span
                className="tile tile-md"
                style={{ '--tile-color': material.accent }}
                aria-hidden="true"
              >
                {material.symbol}
              </span>
              <div className="cargo-main">
                <span className="cargo-kicker">Cargo on this quote</span>
                <strong>
                  {material.name} · {grade.label}
                </strong>
                <span>
                  {formatQty(quantity, unit)} · {formatNumber(chargeableKg)} kg chargeable
                </span>
              </div>
              <button
                type="button"
                className="chip chip-btn"
                onClick={onUseFactoryOrigin}
                title={`Move origin to ${factoryCity.name}`}
              >
                <Icon name="cube" size={13} /> Factory origin · {factoryCity.name}
              </button>
            </div>

            <div className="cargo-facts">
              <div>
                <small>HS code</small>
                <b>{material.hsCode}</b>
              </div>
              <div>
                <small>Duty class</small>
                <b className="capitalize">{material.dutyClass}</b>
              </div>
              <div>
                <small>Quality score</small>
                <b>{grade.score}/100</b>
              </div>
              <div>
                <small>Load estimate</small>
                <b>
                  {(loads >= 10 ? Math.round(loads) : loads.toFixed(1)).toLocaleString('en-IN')} ×{' '}
                  {mode.loadLabel}
                </b>
              </div>
            </div>
          </div>

          <aside className="panel landed-card" aria-label="Landed cost breakdown">
            <div className="landed-head">
              <div>
                <span className="quote-kicker">{international ? 'Import & landed cost' : 'Delivery cost'}</span>
                <h3>{international ? `Landing in ${destCountry.name}` : `Delivering in ${originCountry.name}`}</h3>
              </div>
              <span className="landed-eta">
                ETA ~ {formatDate(quote.eta)} <small>{transitDays} days</small>
              </span>
            </div>

            <div className="landed-rows">
              <LandedRow
                label="Goods value (ex-works)"
                sub={`${formatQty(quantity, unit)} × ${money(quote.unitPrice, { decimals: quote.unitPrice < 100 ? 2 : 0 })} effective / ${unit}`}
                value={money(quote.goodsValue)}
                strong
              />

              {international ? (
                <>
                  <LandedRow
                    label="Origin handling & docs"
                    sub="Export packaging, loading, documentation"
                    value={money(charges.originHandling)}
                  />
                  <LandedRow
                    label={`${mode.label}`}
                    sub={`${formatNumber(chargeableKg)} kg × ${formatNumber(distanceKm)} km`}
                    value={money(charges.freight)}
                  />
                  <LandedRow
                    label="Transit insurance"
                    sub="0.5% of goods + freight"
                    value={money(charges.insurance)}
                  />
                  <div className="landed-cif">
                    <span>CIF value</span>
                    <b>{money(cif)}</b>
                  </div>
                  <LandedRow
                    label={`Import duty · ${formatPct(quote.dutyRate)}`}
                    sub={quote.dutyNote || `HS ${material.hsCode} · ${material.dutyClass} tariff`}
                    value={money(charges.duty)}
                  />
                  <LandedRow
                    label={`${quote.taxLabel} · ${formatPct(quote.taxRate)}`}
                    sub="Applied on duty-paid CIF value"
                    value={money(charges.tax)}
                  />
                  <LandedRow
                    label="Clearance, handling & last mile"
                    sub={`${destCountry.name} port · clearance · local delivery`}
                    value={money(charges.destCharges)}
                  />
                </>
              ) : (
                <>
                  <LandedRow
                    label={`${mode.label} freight`}
                    sub={`${formatNumber(chargeableKg)} kg × ${formatNumber(distanceKm)} km`}
                    value={money(charges.freight)}
                  />
                  <LandedRow
                    label="Transit insurance"
                    sub="0.5% of goods + freight"
                    value={money(charges.insurance)}
                  />
                  <LandedRow
                    label={`${quote.taxLabel} · ${formatPct(quote.taxRate, 0)}`}
                    sub="Domestic GST/VAT on goods + freight"
                    value={money(charges.tax)}
                  />
                  <LandedRow
                    label="Terminal handling & last mile"
                    sub={`${dest.name} hub`}
                    value={money(charges.destCharges)}
                  />
                </>
              )}
            </div>

            <div className="landed-total">
              <div>
                <span>Total landed cost</span>
                <small>
                  {money(landedPerUnit, { decimals: landedPerUnit < 100 ? 2 : 0 })} / {unit} landed at{' '}
                  {dest.name}
                </small>
              </div>
              <strong>{money(landedTotal)}</strong>
            </div>

            {international ? (
              <>
                <div className="responsibility">
                  <div className="resp-head">
                    <span className="quote-kicker">Incoterm {incoterm}</span>
                    <b>{incotermInfo.name}</b>
                    <p>{incotermInfo.blurb}</p>
                  </div>
                  <div className="resp-grid">
                    <div>
                      <h5>Seller arranges</h5>
                      <div className="resp-chips">
                        {sellerKeys.length === 0 ? (
                          <span className="resp-none">Nothing · buyer collects</span>
                        ) : (
                          sellerKeys.map((key) => (
                            <span key={key} className="resp-chip is-seller">
                              {coverLabel(key, quote)}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                    <div>
                      <h5>Buyer arranges</h5>
                      <div className="resp-chips">
                        {buyerKeys.length === 0 ? (
                          <span className="resp-none">Nothing · included in invoice</span>
                        ) : (
                          buyerKeys.map((key) => (
                            <span key={key} className="resp-chip">
                              {coverLabel(key, quote)}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="compliance">
                  <h5>Import checklist</h5>
                  <ul>
                    {[
                      `Commercial invoice & packing list`,
                      `HS ${material.hsCode} classification`,
                      `Certificate of origin (${originCountry.name})`,
                      mode.id === 'sea' ? 'Bill of Lading (B/L)' : 'Air Waybill (AWB)',
                      `${destCountry.name} duty & ${quote.taxLabel} assessment`,
                    ].map((item) => (
                      <li key={item}>
                        <span className="compliance-check">
                          <Icon name="check" size={11} strokeWidth={2.4} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <div className="domestic-note domestic-note-inline">
                <Icon name="check" size={16} />
                <span>
                  <b>No import duty.</b> Domestic movement priced with {quote.taxLabel} at{' '}
                  {formatPct(quote.taxRate, 0)} and door delivery in {dest.name}.
                </span>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
