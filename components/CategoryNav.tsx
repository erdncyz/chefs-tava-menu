import React, { useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { Category } from '../types';

interface CategoryNavProps {
  categories: Category[];
  active: Category;
  onSelect: (category: Category) => void;
  onSearch: () => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ categories, active, onSelect, onSearch }) => {
  const listRef = useRef<HTMLDivElement>(null);

  // Etkin sekmeyi ortala. scrollIntoView sayfanın kendi kaydırmasını kestiği için kullanılmıyor.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !tab) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <nav className="bar" aria-label="Menü kategorileri">
      <div className="bar-inner">
        <button type="button" className="bar-search" onClick={onSearch} aria-label="Menüde ara">
          <Search size={20} strokeWidth={2.4} aria-hidden="true" />
          <span>Ara</span>
        </button>
        <div className="tabs" ref={listRef}>
          {categories.map((c) => (
            <button key={c} type="button" className="tab" aria-current={c === active ? 'true' : undefined} onClick={() => onSelect(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoryNav;
