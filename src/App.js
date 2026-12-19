import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Alert from '@mui/material/Alert';
import CssBaseline from '@mui/material/CssBaseline';
import Snackbar from '@mui/material/Snackbar';
import { ThemeProvider, createTheme } from '@mui/material/styles';

import Footer from './components/desk/Footer';
import Hero from './components/desk/Hero';
import MarketBoard from './components/desk/MarketBoard';
import MouseFX from './components/desk/MouseFX';
import OrdersPanel from './components/desk/OrdersPanel';
import PipBoard from './components/desk/PipBoard';
import ShipmentPlanner from './components/desk/ShipmentPlanner';
import TopBar from './components/desk/TopBar';
import TradeDesk from './components/desk/TradeDesk';
import { MATERIALS } from './data/materials';
import {
  buildOrderFromQuote,
  buildSeedOrders,
  clampQuantity,
  computeQuote,
  formatMoney,
  getCity,
  getMaterial,
  nextOrderId,
  normalizeMode,
} from './lib/trade';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/market.css';
import './styles/art.css';
import './styles/trade.css';
import './styles/shipments.css';
import './styles/orders.css';
import './styles/pip.css';
import './styles/responsive.css';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#f6b35a' },
    background: { default: '#05080f', paper: '#0d1424' },
    text: { primary: '#eef3ff', secondary: '#93a4c3' },
  },
  typography: {
    fontFamily: "'Manrope', 'Segoe UI', sans-serif",
  },
  shape: { borderRadius: 14 },
});

/** Copy the app stylesheets/fonts into a Document Picture-in-Picture window. */
function copyStylesToWindow(win) {
  [...document.querySelectorAll('style, link[rel="stylesheet"]')].forEach((node) => {
    win.document.head.appendChild(node.cloneNode(true));
  });
  const base = win.document.createElement('style');
  base.textContent = `
    html, body { margin: 0; padding: 0; background: #05080f; color: #eef3ff; overflow-x: hidden; }
    body { font-family: 'Manrope', 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; }
    #pip-root { min-height: 100vh; }
  `;
  win.document.head.appendChild(base);
}

export default function App() {
  const [currency, setCurrency] = useState('INR');
  const [side, setSide] = useState('buy');
  const [materialId, setMaterialId] = useState(MATERIALS[0].id);
  const [gradeId, setGradeId] = useState(MATERIALS[0].grades[0].id);
  const [quantity, setQuantity] = useState(25);
  const [originId, setOriginId] = useState('raipur');
  const [destId, setDestId] = useState('dubai');
  const [modeId, setModeId] = useState('sea');
  const [incoterm, setIncoterm] = useState('CIF');
  const [orders, setOrders] = useState(() => buildSeedOrders());
  const [toast, setToast] = useState(null);
  const [pipMode, setPipMode] = useState('closed'); // closed | open | fallback
  const [pipContainer, setPipContainer] = useState(null);
  const pipWindowRef = useRef(null);

  const money = useCallback((usd, options) => formatMoney(usd, currency, options), [currency]);

  const quote = useMemo(
    () =>
      computeQuote({
        materialId,
        gradeId,
        quantity,
        originId,
        destId,
        modeId,
        incoterm,
      }),
    [materialId, gradeId, quantity, originId, destId, modeId, incoterm],
  );

  const handleMaterialChange = useCallback((id) => {
    const next = getMaterial(id);
    setMaterialId(next.id);
    setGradeId(next.grades[0].id);
    setQuantity((current) => clampQuantity(next, current));
  }, []);

  const handleGradeChange = useCallback((id) => setGradeId(id), []);

  const handleQuantityChange = useCallback(
    (value) => {
      setQuantity(clampQuantity(getMaterial(materialId), value));
    },
    [materialId],
  );

  const handleOriginChange = useCallback(
    (cityId) => {
      setOriginId(cityId);
      setModeId((current) => normalizeMode(current, cityId, destId));
    },
    [destId],
  );

  const handleDestChange = useCallback(
    (cityId) => {
      setDestId(cityId);
      setModeId((current) => normalizeMode(current, originId, cityId));
    },
    [originId],
  );

  const handleSwapRoute = useCallback(() => {
    setOriginId(destId);
    setDestId(originId);
    setModeId((current) => normalizeMode(current, destId, originId));
  }, [originId, destId]);

  const handleUseFactoryOrigin = useCallback(() => {
    const material = getMaterial(materialId);
    setOriginId(material.originCityId);
    setModeId((current) => normalizeMode(current, material.originCityId, destId));
    setToast({
      severity: 'info',
      message: `Origin moved to ${getCity(material.originCityId).name} — the factory gate for ${material.name}.`,
    });
  }, [materialId, destId]);

  const handlePlaceOrder = useCallback(() => {
    if (quote.quantity < 1) return;
    const order = buildOrderFromQuote(quote, { side, id: nextOrderId(orders) });
    setOrders((prev) => [order, ...prev]);
    setToast({
      severity: 'success',
      message: `${side === 'buy' ? 'Buy' : 'Sell'} order ${order.id} placed · ${order.quantity.toLocaleString(
        'en-IN',
      )} ${order.unit} ${quote.material.name} · ${money(order.totalUsd)}`,
    });
  }, [orders, quote, side, money]);

  const closePip = useCallback(() => {
    if (pipWindowRef.current) {
      const win = pipWindowRef.current;
      pipWindowRef.current = null;
      try {
        win.close();
      } catch (error) {
        /* window already closed */
      }
    }
    setPipContainer(null);
    setPipMode('closed');
  }, []);

  const togglePip = useCallback(async () => {
    if (pipMode === 'open') {
      closePip();
      return;
    }
    if (pipMode === 'fallback') {
      setPipMode('closed');
      return;
    }

    if (typeof window !== 'undefined' && 'documentPictureInPicture' in window) {
      try {
        const win = await window.documentPictureInPicture.requestWindow({
          width: 400,
          height: 640,
        });
        copyStylesToWindow(win);
        const container = win.document.createElement('div');
        container.id = 'pip-root';
        win.document.body.appendChild(container);
        pipWindowRef.current = win;
        win.addEventListener('pagehide', () => {
          pipWindowRef.current = null;
          setPipContainer(null);
          setPipMode('closed');
        });
        setPipContainer(container);
        setPipMode('open');
        return;
      } catch (error) {
        // Document PiP unavailable or blocked in this context — use the in-page board.
      }
    }
    setPipMode('fallback');
  }, [pipMode, closePip]);

  useEffect(
    () => () => {
      if (pipWindowRef.current) {
        try {
          pipWindowRef.current.close();
        } catch (error) {
          /* noop */
        }
      }
    },
    [],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="app-shell">
        <MouseFX />
        <a className="skip-link" href="#trade">
          Skip to trade desk
        </a>

        <TopBar
          currency={currency}
          onCurrencyChange={setCurrency}
          pipMode={pipMode}
          onTogglePip={togglePip}
          money={money}
          selectedMaterialId={materialId}
          onSelectMaterial={handleMaterialChange}
        />

        <main>
          <Hero quote={quote} money={money} side={side} />
          <MarketBoard selectedId={materialId} onSelect={handleMaterialChange} money={money} />
          <TradeDesk
            side={side}
            onSideChange={setSide}
            quote={quote}
            money={money}
            onMaterialChange={handleMaterialChange}
            onGradeChange={handleGradeChange}
            onQuantityChange={handleQuantityChange}
            onPlaceOrder={handlePlaceOrder}
          />
          <ShipmentPlanner
            quote={quote}
            money={money}
            onOriginChange={handleOriginChange}
            onDestChange={handleDestChange}
            onModeChange={setModeId}
            onIncotermChange={setIncoterm}
            onSwapRoute={handleSwapRoute}
            onUseFactoryOrigin={handleUseFactoryOrigin}
          />
          <OrdersPanel orders={orders} money={money} />
        </main>

        <Footer />

        {pipMode === 'open' &&
          pipContainer &&
          createPortal(
            <PipBoard quote={quote} money={money} currency={currency} side={side} />,
            pipContainer,
          )}

        {pipMode === 'fallback' && (
          <div className="pip-float" role="dialog" aria-label="Picture-in-picture live board">
            <PipBoard
              quote={quote}
              money={money}
              currency={currency}
              side={side}
              inPage
              onClose={() => setPipMode('closed')}
            />
          </div>
        )}

        <Snackbar
          open={Boolean(toast)}
          autoHideDuration={4200}
          onClose={() => setToast(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity={toast?.severity || 'success'}
            variant="filled"
            onClose={() => setToast(null)}
            sx={{ fontFamily: 'inherit', fontWeight: 600, borderRadius: '14px', maxWidth: 620 }}
          >
            {toast?.message}
          </Alert>
        </Snackbar>
      </div>
    </ThemeProvider>
  );
}
