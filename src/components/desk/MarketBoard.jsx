import { useMemo, useState } from 'react';
import { CATEGORIES, MATERIALS } from '../../data/materials';
import MaterialArt from './MaterialArt';
import Sparkline from './Sparkline';

function matchesCategory(material, category) {
  if (!category || !category.categories) return true;
  return category.categories.includes(material.category);
}

function CategoryCard({ category, count, active, onSelect }) {
  return (
    <button
      type="button"
      className={`category-card ${active ? 'is-active' : ''}`}
      style={{ '--accent': category.accent }}
      onClick={() => onSelect(category.id)}
      aria-pressed={active}
      aria-label={`${category.label}, ${count} materials`}
    >
      <span className="cat-art" aria-hidden="true">
        <MaterialArt id={category.artId} accent={category.accent} />
      </span>
      <span className="cat-shade" aria-hidden="true" />
      <span className="cat-body">
        <span className="cat-count">
          {count} {count === 1 ? 'material' : 'materials'}
        </span>
        <strong>{category.label}</strong>
        <small>{category.blurb}</small>
      </span>
      <span className="cat-arrow" aria-hidden="true">
        →
      </span>
    </button>
  );
}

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
      <span className="mc-art" aria-hidden="true">
        <MaterialArt id={material.id} accent={material.accent} />
        <span className="mc-art-shade" />
        <span className="mc-art-badge">{material.tag || material.category}</span>
        <span className="mc-art-symbol">{material.symbol}</span>
      </span>

      <span className="mc-top">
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

function ProductRow({ material, selected, money, onSelect }) {
  const rise = material.changePct >= 0;

  return (
    <button
      type="button"
      className={`product-row ${selected ? 'is-selected' : ''}`}
      style={{ '--accent': material.accent }}
      onClick={() => onSelect(material.id)}
      aria-pressed={selected}
      aria-label={`${material.name}, ${money(material.basePrice)} per ${material.unit}. Load in trade desk`}
    >
      <span className="pr-art" aria-hidden="true">
        <MaterialArt id={material.id} accent={material.accent} />
      </span>
      <span className="pr-main">
        <span className="pr-cat">
          {material.category} · {material.grades[0].label}
        </span>
        <strong>{material.name}</strong>
        <small>{material.summary}</small>
      </span>
      <span className="pr-spec">
        <small>HS code</small>
        <b>{material.hsCode}</b>
      </span>
      <span className="pr-spec">
        <small>Quality</small>
        <b>{material.grades[0].score}/100</b>
      </span>
      <span className="pr-price">
        <strong>{money(material.basePrice)}</strong>
        <small>/ {material.unit}</small>
      </span>
      <span className={`change ${rise ? 'up' : 'down'}`}>
        {rise ? '▲' : '▼'} {Math.abs(material.changePct).toFixed(2)}%
      </span>
      <span className="pr-cta">{selected ? 'Loaded' : 'Trade →'}</span>
    </button>
  );
}

export default function MarketBoard({ selectedId, onSelect, money }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [view, setView] = useState('grid');

  const category = CATEGORIES.find((item) => item.id === activeCategory) || CATEGORIES[0];
  const materials = useMemo(
    () => MATERIALS.filter((material) => matchesCategory(material, category)),
    [category],
  );

  const countFor = (item) =>
    MATERIALS.filter((material) => matchesCategory(material, item)).length;

  return (
    <section className="section" id="market">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">01 · Market board</span>
            <h2>
              Sixteen materials. <span className="text-gradient">One transparent desk.</span>
            </h2>
          </div>
          <p className="section-lead">
            Steel, fasteners, springs, marine plate, missile-grade alloys and agri softs — every
            card carries product artwork, a benchmark grade and an indicative price. Pick any
            material to load it into the trade desk.
          </p>
        </div>

        <div className="category-rail" aria-label="Product categories">
          {CATEGORIES.map((item) => (
            <CategoryCard
              key={item.id}
              category={item}
              count={countFor(item)}
              active={activeCategory === item.id}
              onSelect={setActiveCategory}
            />
          ))}
        </div>

        <div className="market-toolbar">
          <span className="market-count">
            <b>{materials.length}</b> {materials.length === 1 ? 'product' : 'products'} in{' '}
            {category.label.toLowerCase()}
          </span>
          <div className="view-toggle" role="group" aria-label="Product view">
            <button
              type="button"
              className={view === 'grid' ? 'is-active' : ''}
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              Grid
            </button>
            <button
              type="button"
              className={view === 'list' ? 'is-active' : ''}
              aria-pressed={view === 'list'}
              onClick={() => setView('list')}
            >
              Product list
            </button>
          </div>
        </div>

        {view === 'grid' ? (
          <div className="material-grid">
            {materials.map((material) => (
              <MaterialCard
                key={material.id}
                material={material}
                selected={selectedId === material.id}
                money={money}
                onSelect={onSelect}
              />
            ))}
          </div>
        ) : (
          <div className="product-list">
            {materials.map((material) => (
              <ProductRow
                key={material.id}
                material={material}
                selected={selectedId === material.id}
                money={money}
                onSelect={onSelect}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
