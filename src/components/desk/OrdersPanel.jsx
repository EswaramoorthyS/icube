import { formatDate, formatQty, getCity, getGrade, getMaterial, getMode } from '../../lib/trade';

const STATUS_CLASS = {
  'In transit': 'status-transit',
  Delivered: 'status-done',
  Confirmed: 'status-confirmed',
  Settled: 'status-settled',
};

export default function OrdersPanel({ orders, money }) {
  const totalValue = orders.reduce((sum, order) => sum + order.totalUsd, 0);
  const inMotion = orders.filter(
    (order) => order.status === 'In transit' || order.status === 'Confirmed',
  ).length;
  const materialsTraded = new Set(orders.map((order) => order.materialId)).size;
  const destinations = new Set(orders.map((order) => order.destId)).size;
  const buys = orders.filter((order) => order.side === 'buy').length;
  const sells = orders.length - buys;

  return (
    <section className="section" id="orders">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">04 · Order book</span>
            <h2>
              Every trade, tracked from <span className="text-gradient">quote to delivery.</span>
            </h2>
          </div>
          <p className="section-lead">
            Orders placed on the trade desk land here instantly with their quality, quantity, route
            and settled value.
          </p>
        </div>

        <div className="order-stats">
          <div className="stat-card">
            <span>Orders booked</span>
            <strong>{orders.length}</strong>
            <small>
              {buys} buys · {sells} sells
            </small>
          </div>
          <div className="stat-card">
            <span>Book value</span>
            <strong>{money(totalValue)}</strong>
            <small>Landed cost / net payout basis</small>
          </div>
          <div className="stat-card">
            <span>In motion</span>
            <strong>{inMotion}</strong>
            <small>Confirmed or in transit</small>
          </div>
          <div className="stat-card">
            <span>Materials traded</span>
            <strong>{materialsTraded}</strong>
            <small>
              Across {destinations} destination{destinations === 1 ? '' : 's'}
            </small>
          </div>
        </div>

        <div className="panel orders-panel">
          <div className="orders-row orders-head" aria-hidden="true">
            <span>Order</span>
            <span>Side</span>
            <span>Material &amp; quality</span>
            <span>Quantity</span>
            <span>Route</span>
            <span>Value</span>
            <span>Status</span>
          </div>
          <div className="orders-body">
            {orders.map((order) => {
              const material = getMaterial(order.materialId);
              const grade = getGrade(material, order.gradeId);
              const origin = getCity(order.originId);
              const dest = getCity(order.destId);
              const mode = getMode(order.mode);
              const crossBorder = origin.country !== dest.country;
              return (
                <div className="orders-row order-row" key={order.id}>
                  <div className="order-cell order-id" data-label="Order">
                    <b>{order.id}</b>
                    <small>{formatDate(order.createdAt, true)}</small>
                  </div>
                  <div className="order-cell" data-label="Side">
                    <span className={`side-pill side-pill-${order.side}`}>
                      {order.side === 'buy' ? 'BUY' : 'SELL'}
                    </span>
                  </div>
                  <div className="order-cell order-material" data-label="Material">
                    <span
                      className="tile tile-xs"
                      style={{ '--tile-color': material.accent }}
                      aria-hidden="true"
                    >
                      {material.symbol}
                    </span>
                    <div>
                      <b>{material.name}</b>
                      <small>
                        {grade.label} · {grade.score}/100
                      </small>
                    </div>
                  </div>
                  <div className="order-cell" data-label="Quantity">
                    <b>{formatQty(order.quantity, order.unit)}</b>
                  </div>
                  <div className="order-cell order-route" data-label="Route">
                    <b>
                      {origin.name}
                      {origin.id !== dest.id ? ` → ${dest.name}` : ''}
                    </b>
                    <small>
                      {order.side === 'sell'
                        ? `Pickup · ${mode.label}`
                        : `${mode.label} · ${crossBorder ? order.incoterm : 'Domestic'}`}
                    </small>
                  </div>
                  <div className="order-cell order-value" data-label="Value">
                    <b>{money(order.totalUsd)}</b>
                    <small>{order.side === 'buy' ? 'Landed cost' : 'Net payout'}</small>
                  </div>
                  <div className="order-cell order-status-cell" data-label="Status">
                    <span className={`status-pill ${STATUS_CLASS[order.status] || ''}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
