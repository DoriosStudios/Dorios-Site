import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import DoriosMarketingShell from '../../../components/DoriosMarketingShell';
import MiningDistribution from '../../../components/MiningDistribution';
import {miningCopy} from '../../../i18n/mining';
import {useSiteI18n} from '../../../i18n/site';
import {miningDimensions, miningOres, miningPacks} from '../../../wiki/miningReference.mjs';
import styles from './mining.module.css';

const dimensionEntries = Object.entries(miningDimensions);
const packEntries = Object.entries(miningPacks);

function normalize(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

function oreUrl(ore) {
  return `/wiki/${ore.pack}/blocks/${ore.id}/`;
}

function formatHeight(min, max) {
  return `Y ${min}–${max}`.replace(/-/g, '−');
}

function MiningTable({ores, t, label, percent}) {
  return (
    <section className={styles.panel} aria-labelledby="mining-table-heading">
      <h2 id="mining-table-heading">{t('ores')}</h2>
      <p className={styles.note}>{t('sieveNote')}</p>
      <div className={styles.tableWrap} role="region" aria-labelledby="mining-table-heading" tabIndex={0}>
        <table className={styles.table}>
          <thead><tr>{['ore', 'height', 'tool', 'alternative'].map(key => <th key={key} scope="col">{t(key)}</th>)}</tr></thead>
          <tbody>
            {ores.map(ore => (
              <tr key={ore.id} id={ore.id}>
                <th scope="row">
                  <Link to={oreUrl(ore)}>{label(ore.names)}</Link>
                  <small>{miningPacks[ore.pack].name}{ore.sharedWith && ` · ${miningPacks[ore.sharedWith].name}`}</small>
                </th>
                <td>
                  {ore.bands ? <>
                    <span className={styles.yRanges}>{ore.bands.map(band => formatHeight(band.min, band.max)).join(' · ')}</span>
                    <small>{label(miningDimensions[ore.dimension].labels)}</small>
                    <details className={styles.ruleDetails}>
                      <summary>{t('details')}</summary>
                      <ul>
                        {ore.bands.map(({min, max, dense, chance, attempts, maxVein}) => (
                          <li key={`${min}:${max}:${dense}`}>
                            <strong>{formatHeight(min, max)}{dense && ` · ${t('dense')}`}</strong>
                            <small>{t(attempts === 1 ? 'oneAttempt' : 'attempts', {count: attempts})} · {t('scatter', {chance: percent.format(chance)})}
                              {maxVein && ` · ${t('vein', {size: maxVein})}`}
                            </small>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </> : <span className={styles.note}>{t('unknown')}</span>}
                </td>
                <td>{t(ore.tool)}</td>
                <td>
                  <ul className={styles.sieveList}>
                    {ore.sieve.map(({input, tier, chance, requires}) => (
                      <li key={input}>
                        <strong>{t(input)}</strong>
                        <small>{t('sieve', {tier, chance: percent.format(chance)})}</small>
                        {requires && <small>{t('requires', {pack: miningPacks[requires].name})}</small>}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function MiningReference() {
  const {locale} = useSiteI18n();
  const {t, label} = miningCopy(locale);
  const [query, setQuery] = useState('');
  const [pack, setPack] = useState('');
  const [dimension, setDimension] = useState('');
  const search = normalize(query);
  const ores = miningOres.filter(ore => (!pack || ore.pack === pack || ore.sharedWith === pack)
    && (!dimension || (ore.dimension ?? 'unknown') === dimension)
    && (!search || ore.names.some(name => normalize(name).includes(search))));
  const percent = new Intl.NumberFormat(locale, {style: 'percent', maximumFractionDigits: 2});

  function resetFilters() {
    setQuery('');
    setPack('');
    setDimension('');
  }

  return (
    <Layout title={t('title')} description={t('lead')} noFooter>
      <DoriosMarketingShell activePage="wiki">
        <main className={styles.page}>
          <header className={styles.hero}>
            <Link to="/wiki/">{t('reference')}</Link>
            <h1>{t('title')}</h1>
            <p>{t('lead')}</p>
          </header>
          <div className={styles.filters}>
            <label>{t('search')}
              <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t('placeholder')} />
            </label>
            <label>{t('addon')}
              <select value={pack} onChange={event => setPack(event.target.value)}>
                <option value="">{t('allAddons')}</option>
                {packEntries.map(([id, item]) => <option key={id} value={id}>{item.name}</option>)}
              </select>
            </label>
            <label>{t('dimension')}
              <select value={dimension} onChange={event => setDimension(event.target.value)}>
                <option value="">{t('allDimensions')}</option>
                {dimensionEntries.map(([id, item]) => <option key={id} value={id}>{label(item.labels)}</option>)}
                <option value="unknown">{t('unknownDimension')}</option>
              </select>
            </label>
          </div>
          <div className={styles.filterSummary}>
            <p role="status">{ores.length ? t(ores.length === 1 ? 'oneOre' : 'count', {count: ores.length}) : t('empty')}</p>
            {(query || pack || dimension) && <button type="button" onClick={resetFilters}>{t('clear')}</button>}
          </div>
          <MiningDistribution className={styles.panel} ores={ores} locale={locale} t={t} label={label} />
          {ores.length > 0 && <MiningTable ores={ores} t={t} label={label} percent={percent} />}
          <section className={styles.sources} aria-labelledby="mining-sources-heading">
            <h2 id="mining-sources-heading">{t('versions')}</h2>
            <p className={styles.note}>{t('versionNote')}</p>
            <ul>{packEntries.map(([id, item]) => <li key={id}><a href={item.source}>{item.name} {item.version}</a></li>)}</ul>
          </section>
        </main>
      </DoriosMarketingShell>
    </Layout>
  );
}
