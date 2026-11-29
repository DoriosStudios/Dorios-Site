import React, {useEffect, useRef, useState} from 'react';
import {miningDimensions, miningOres, placementAttemptsByHeight} from '../../wiki/miningReference.mjs';
import styles from './styles.module.css';

const seriesColors = ['#2193c6', '#e56b27', '#ab6cde', '#d45075', '#39a379'];
const oreColors = Object.fromEntries(miningOres.filter(ore => ore.bands).map((ore, index) => [ore.id, seriesColors[index]]));
const totalColor = 'var(--ds-text)';
const height = 285;
const top = 12;
const bottom = height - 28;

function linePath(points, start, x, y, logarithmic) {
  if (logarithmic) {
    return points.map((value, index) => {
      if (!value) return '';
      const from = index && points[index - 1] ? 'L' : 'M';
      const left = index ? start + index - .5 : start;
      const right = index === points.length - 1 ? start + index : start + index + .5;
      return `${from}${x(left)} ${y(value)}H${x(right)}`;
    }).join('');
  }
  return points.slice(1).reduce((path, value, index) => (
    `${path}H${x(start + index + .5)}V${y(value)}`
  ), `M${x(start)} ${y(points[0])}`) + `H${x(start + points.length - 1)}`;
}

function axesFor(series, logarithmic) {
  const positive = series.flatMap(item => item.points).filter(value => value > 0);
  const peak = Math.max(...positive);
  if (logarithmic) {
    const low = Math.floor(Math.log10(Math.min(...positive)));
    const high = Math.max(low + 1, Math.ceil(Math.log10(peak)));
    const ticks = Array.from({length: high - low + 1}, (_, index) => 10 ** (low + index));
    return {ticks, ratio: value => (Math.log10(value) - low) / (high - low)};
  }

  const magnitude = 10 ** Math.floor(Math.log10(peak / 4));
  const unit = [1, 2, 2.5, 5, 10].find(multiplier => 4 * multiplier * magnitude >= peak) * magnitude;
  return {ticks: [0, unit, unit * 2, unit * 3, unit * 4], ratio: value => value / (unit * 4)};
}

function DistributionPlot({series, reference, dimension, logarithmic, locale, t, label}) {
  const plotRef = useRef(null);
  const [width, setWidth] = useState(700);
  const [focusedY, setFocusedY] = useState(null);
  const {ticks, labels} = miningDimensions[dimension];
  const start = ticks[0];
  const end = ticks.at(-1);
  const selectedY = focusedY ?? start;
  const number = new Intl.NumberFormat(locale, {maximumSignificantDigits: 3});
  const left = 47;
  const right = width - 27;
  const x = level => left + (right - left) * (level - start) / (end - start);
  const axis = axesFor(reference, logarithmic);
  const y = attempts => bottom - (bottom - top) * axis.ratio(attempts);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(200, Math.floor(entry.contentRect.width))));
    observer.observe(plotRef.current);
    return () => observer.disconnect();
  }, []);

  function readPointer(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const localX = (event.clientX - rect.left) * width / rect.width;
    const level = start + (localX - left) * (end - start) / (right - left);
    setFocusedY(Math.min(end, Math.max(start, Math.round(level))));
  }

  return (
    <div>
      <div ref={plotRef} className={styles.plotFrame}>
        <svg
          className={styles.plot}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${t('chart')} · ${label(labels)}`}
          onPointerMove={event => { if (event.pointerType === 'mouse') readPointer(event); }}
          onPointerDown={readPointer}>
          <title>{t('axis')}</title>
          {axis.ticks.map(value => (
            <g key={value}>
              <line className={styles.plotGrid} x1={left} x2={right} y1={y(value)} y2={y(value)} />
              <text x={left - 8} y={y(value)} textAnchor="end" dominantBaseline="middle">{number.format(value)}</text>
            </g>
          ))}
          {ticks.map((value, index) => (
            <g key={value}>
              <line className={styles.plotGrid} x1={x(value)} x2={x(value)} y1={top} y2={bottom} />
              <text x={x(value)} y={bottom + 20} textAnchor="middle">{index === 0 ? 'Y ' : ''}{number.format(value)}</text>
            </g>
          ))}
          {series.map(item => (
            <path key={item.id} d={linePath(item.points, start, x, y, logarithmic)} stroke={item.color}
              className={styles.plotLine} strokeDasharray={item.id === 'total' ? '6 4' : undefined} />
          ))}
          {focusedY !== null && (
            <g>
              <line className={styles.crosshair} x1={x(selectedY)} x2={x(selectedY)} y1={top} y2={bottom} />
              {series.map(item => {
                const value = item.points[selectedY - start];
                return value > 0 && <circle key={item.id} cx={x(selectedY)} cy={y(value)} r={4} fill={item.color} />;
              })}
            </g>
          )}
        </svg>
      </div>
      <div className={styles.readout}>
        <label>
          <span>{t('inspectHeight')} <strong>Y {selectedY}</strong></span>
          <input type="range" min={start} max={end} value={selectedY} onChange={event => setFocusedY(Number(event.target.value))} />
        </label>
        {focusedY !== null && (
          <ul aria-label={t('axis')}>
            {series.map(item => (
              <li key={item.id}><span style={{color: item.color}}>●</span> {item.name} <strong>{number.format(item.points[selectedY - start])}</strong></li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function MiningDistribution({className, ores, locale, t, label}) {
  const [preferredDimension, setPreferredDimension] = useState('overworld');
  const [hidden, setHidden] = useState([]);
  const [logarithmic, setLogarithmic] = useState(false);
  const [showTotal, setShowTotal] = useState(false);
  const dimensions = Object.entries(miningDimensions).filter(([id]) => ores.some(ore => ore.dimension === id));
  const dimension = dimensions.find(([id]) => id === preferredDimension)?.[0] ?? dimensions[0]?.[0];
  if (!dimension) return null;

  const {ticks} = miningDimensions[dimension];
  const start = ticks[0];
  const end = ticks.at(-1);
  const available = ores.filter(ore => ore.dimension === dimension).map(ore => ({
    id: ore.id, name: label(ore.names), color: oreColors[ore.id],
    points: placementAttemptsByHeight(ore.bands, start, end),
  }));
  const selected = available.filter(item => !hidden.includes(item.id));
  const allAvailable = selected.length === available.length;
  const totalOf = items => available[0].points.map((_, index) => items.reduce((sum, item) => sum + item.points[index], 0));
  const total = showTotal && selected.length > 1
    ? [{id: 'total', name: t('total'), color: totalColor, points: totalOf(selected)}] : [];
  const reference = showTotal && available.length > 1 ? [...available, {points: totalOf(available)}] : available;

  function toggle(id) {
    setHidden(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  }

  function toggleAll() {
    const ids = new Set(available.map(item => item.id));
    setHidden(current => allAvailable ? [...current, ...ids] : current.filter(id => !ids.has(id)));
  }

  return (
    <section className={className} aria-labelledby="mining-chart-heading">
      <h2 id="mining-chart-heading">{t('chart')}</h2>
      <p className={styles.axisLabel}>{t('axis')}</p>
      <div className={styles.dimensions} role="group" aria-label={t('dimension')}>
        {dimensions.map(([id, item]) => (
          <button type="button" key={id} aria-pressed={id === dimension} onClick={() => setPreferredDimension(id)}>
            {label(item.labels)}
          </button>
        ))}
      </div>
      <div className={styles.series} role="group" aria-label={t('series')}>
        {available.length > 1 && <label><input type="checkbox" checked={allAvailable} onChange={toggleAll} />{t('selectAll')}</label>}
        {available.map(item => (
          <label key={item.id}><input type="checkbox" checked={!hidden.includes(item.id)} onChange={() => toggle(item.id)} />
            <span className={styles.seriesLine} style={{background: item.color}} aria-hidden="true" />{item.name}
          </label>
        ))}
        {available.length > 1 && <label><input type="checkbox" checked={showTotal} onChange={event => setShowTotal(event.target.checked)} />{t('total')}</label>}
      </div>
      <DistributionPlot key={dimension} series={[...selected, ...total]} reference={reference}
        dimension={dimension} logarithmic={logarithmic} locale={locale} t={t} label={label} />
      <label className={styles.scale}><input type="checkbox" checked={logarithmic} onChange={event => setLogarithmic(event.target.checked)} />{t('logarithmic')}</label>
      <p className={styles.method}>{t('rangeNote')}</p>
      {selected.some(item => item.id === 'deepslate-tungsten-ore') && <p className={styles.method}>{t('tungstenTerrain')}</p>}
    </section>
  );
}
