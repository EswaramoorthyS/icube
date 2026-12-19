import { Icon, LogoMark } from './Icons';

const DESK_LINKS = [
  { href: '#market', label: 'Market board' },
  { href: '#trade', label: 'Trade desk' },
  { href: '#shipments', label: 'Shipments & import' },
  { href: '#orders', label: 'Order book' },
];

const MARKETS = ['Metals', 'Construction', 'Softs', 'Agri'];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a className="brand" href="#top" aria-label="ICube Materials Desk — back to top">
              <LogoMark size={40} />
              <span className="brand-text">
                <span className="brand-name">
                  ICube<span className="brand-dot">.</span>
                </span>
                <span className="brand-sub">Materials Trade Desk</span>
              </span>
            </a>
            <p>
              A modern desk for physical materials — quality-graded pricing, quantity tiers,
              city-to-city freight and border-ready import costs in one place.
            </p>
            <a className="footer-cube-chip" href="#market">
              <Icon name="layers" size={15} /> Back to the market board
            </a>
          </div>

          <div className="footer-col">
            <h4>Desk</h4>
            <ul>
              {DESK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Markets</h4>
            <ul>
              {MARKETS.map((item) => (
                <li key={item}>
                  <a href="#market">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:info@icubetraders.com">info@icubetraders.com</a>
              </li>
              <li>
                <a href="http://www.icubetraders.com/" target="_blank" rel="noopener noreferrer">
                  www.icubetraders.com <Icon name="arrowUpRight" size={13} />
                </a>
              </li>
              <li>
                <span className="footer-plain">Bengaluru · India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ICube Traders. All rights reserved.</span>
          <span className="footer-fineprint">
            Indicative pricing for demonstration. Duty and tax estimates are subject to customs
            assessment.
          </span>
        </div>
      </div>
    </footer>
  );
}
