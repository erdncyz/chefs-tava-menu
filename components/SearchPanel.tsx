import React, { useMemo, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import MenuItemCard from './MenuItemCard';

interface SearchPanelProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  onClose: () => void;
  onSelect: (item: MenuItem) => void;
}

// "koz" yazınca "Köz", "cig" yazınca "Ciğer" bulunsun
const fold = (s: string) =>
  s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const INDEX = MENU_ITEMS.map((item) => ({ item, text: fold(`${item.name} ${item.description} ${item.category}`) }));

const FILTERS: { id: string; label: string; test: (i: MenuItem) => boolean }[] = [
  { id: 'light', label: '500 kcal altı', test: (i) => !!i.calories && i.calories < 500 },
  { id: 'spicy', label: 'Acılı', test: (i) => !!i.isSpicy },
];

const SearchPanel: React.FC<SearchPanelProps> = ({ inputRef, onClose, onSelect }) => {
  const [query, setQuery] = useState('');
  const [on, setOn] = useState<string[]>([]);

  const results = useMemo(() => {
    const words = fold(query).split(/\s+/).filter(Boolean);
    const tests = FILTERS.filter((f) => on.includes(f.id));
    return INDEX.filter(({ item, text }) => words.every((w) => text.includes(w)) && tests.every((f) => f.test(item))).map((e) => e.item);
  }, [query, on]);

  const clear = () => {
    setQuery('');
    setOn([]);
    inputRef.current?.focus();
  };

  return (
    <div className="search">
      <div className="bar">
        <form className="bar-inner" role="search" onSubmit={(e) => { e.preventDefault(); inputRef.current?.blur(); }}>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Menüye dön">
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <input
            ref={inputRef}
            id="menu-search"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="Menüde ara"
            placeholder="Yemek ya da malzeme ara"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="icon-btn" onClick={() => { setQuery(''); inputRef.current?.focus(); }} aria-label="Aramayı temizle">
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </form>
      </div>
      <main className="wrap search-body">
        <div className="chips">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="chip"
              aria-pressed={on.includes(f.id)}
              onClick={() => setOn((v) => (v.includes(f.id) ? v.filter((x) => x !== f.id) : [...v, f.id]))}
            >
              {f.label}
            </button>
          ))}
          <span className="count" role="status">{results.length} ürün</span>
        </div>
        {results.length ? (
          <div className="rows">
            {results.map((item) => <MenuItemCard key={item.id} item={item} onSelect={onSelect} />)}
          </div>
        ) : (
          <div className="empty">
            <p>Bu aramaya uyan ürün yok.</p>
            <button type="button" className="chip" onClick={clear}>Aramayı temizle</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default SearchPanel;
