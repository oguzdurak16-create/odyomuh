'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ArchiveHome.module.css';

function fold(value) {
  return value.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
}

export default function QuickArchiveSearch({ entries }) {
  const node = useRef(null);
  const input = useRef(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(false);
  const words = fold(query).trim().split(/\s+/).filter(Boolean);
  const matches = words.length && words.join('').length >= 2
    ? entries.filter((entry) => words.every((word) => fold(entry.terms).includes(word))).slice(0, 5)
    : [];

  useEffect(() => {
    const handle = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        input.current?.focus({ preventScroll: false });
      }
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);

  const show = active && words.length > 0 && words.join('').length >= 2;
  return <div className={styles.searchWrap} ref={node}
    onFocus={() => setActive(true)}
    onBlur={(event) => { if (!node.current?.contains(event.relatedTarget)) setActive(false); }}
    onKeyDown={(event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        input.current?.focus();
        setActive(false);
      }
    }}>
    <form className={styles.search} action="/search" method="get" role="search">
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
      <input ref={input} type="search" autoComplete="off" name="q" aria-label="Tarih arşivinde ara" placeholder="Konu veya soru ara…" value={query}
        onChange={(event) => { setQuery(event.target.value); setActive(true); }}
        onKeyDown={(event) => { if (event.key === 'ArrowDown' && show) {
          const first = node.current?.querySelector('[data-search-result]');
          if (first) { event.preventDefault(); first.focus(); }
        } }} />
      {!query && <kbd aria-hidden="true" className={styles.searchKey}>Ctrl K</kbd>}
      <button type="submit">Ara</button>
    </form>
    {show && <div className={styles.suggestions}>
      <p role="status">{matches.length ? `Hızlı sonuçlar: ${matches.length}` : 'Hızlı öneri yok. Tüm arşivde arayabilirsin.'}</p>
      {matches.length > 0 && <ul aria-label="Hızlı arama sonuçları">{matches.map(({ title, href }) =>
        <li key={href}><a href={href} data-search-result>{title}<span aria-hidden="true">↗</span></a></li>)}</ul>}
      <a href={`/search?q=${encodeURIComponent(query.trim())}`}>Tüm sonuçları göster →</a>
    </div>}
  </div>;
}
