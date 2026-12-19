import { CURRENCIES } from '../../data/materials';
import { Icon, LogoMark } from './Icons';
import Ticker from './Ticker';

const NAV = [
  { href: '#market', label: 'Market' },
  { href: '#trade', label: 'Trade desk' },
  { href: '#shipments', label: 'Shipments' },
  { href: '#orders', label: 'Orders' },
];

export default function TopBar({
  currency,
  onCurrencyChange,
  pipMode,
  onTogglePip,
  money,
  selectedMaterialId,
  onSelectMaterial,
}) {
  const pipOn = pipMode !== 'closed';
  return (
    <header className="site-header">
      <div className="container topbar-inner">
        <a className="brand" href="#top" aria-label="ICube Materials Desk — back to top">
          <LogoMark size={40} />
          <span className="brand-text">
            <span className="brand-name">
              ICube<span className="brand-dot">.</span>
            </span>
            <span className="brand-sub">Materials Trade Desk</span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary navigation">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <label className="mini-field">
            <span className="mini-field-label">Currency</span>
            <select
              value={currency}
              onChange={(event) => onCurrencyChange(event.target.value)}
              aria-label="Display currency"
            >
              {Object.values(CURRENCIES).map((item) => (
                <option key={item.code} value={item.code}>
                  {item.code}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className={`pip-toggle ${pipOn ? 'is-on' : ''}`}
            onClick={onTogglePip}
            aria-pressed={pipOn}
            title="Open the live trade board in picture-in-picture"
          >
            <Icon name="pip" size={18} />
            <span className="pip-toggle-text">{pipOn ? 'Close PiP' : 'PiP board'}</span>
          </button>

          <a className="btn btn-primary btn-sm topbar-cta" href="#trade">
            Trade now <Icon name="arrowUpRight" size={15} />
          </a>
        </div>
      </div>

      <Ticker money={money} selectedId={selectedMaterialId} onSelect={onSelectMaterial} />
    </header>
  );
}
