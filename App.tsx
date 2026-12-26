import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import Logo from './components/Logo';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import MenuItemCard from './components/MenuItemCard';
import ProductModal from './components/ProductModal';
import SearchPanel from './components/SearchPanel';
import { DishArtDefs } from './components/DishArt';
import { CONTACT, MENU_ITEMS, POPULAR_ITEMS } from './constants';
import { Category, MenuItem } from './types';

/** Tarayıcı geçmişinde tutulan görünüm; telefonun geri tuşu detayı ve aramayı kapatır. */
interface View {
  search?: boolean;
  item?: string;
}

const itemsOf = (c: Category) =>
  c === Category.POPULAR
    ? POPULAR_ITEMS.map((id) => MENU_ITEMS.find((i) => i.id === id)).filter((i): i is MenuItem => !!i)
    : MENU_ITEMS.filter((i) => i.category === c);

const SECTIONS = Object.values(Category)
  .map((category, i) => ({ category, id: `bolum-${i}`, items: itemsOf(category) }))
  .filter((s) => s.items.length > 0);
const CATEGORIES = SECTIONS.map((s) => s.category);

// Siyah akışın içinde öne çıkan bölümler
const TONE: Partial<Record<Category, string>> = {
  [Category.MENU]: 'red',
  [Category.ICECEK]: 'coal',
};

const LAYOUT: Partial<Record<Category, 'photo' | 'tile'>> = {
  [Category.POPULAR]: 'photo',
  [Category.BURRITO]: 'photo',
  [Category.ICECEK]: 'tile',
};

const App: React.FC = () => {
  const [view, setView] = useState<View>({});
  const [active, setActive] = useState<Category>(CATEGORIES[0]);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuScroll = useRef(0);
  const spyPausedUntil = useRef(0);
  const wasSearching = useRef(false);

  const searching = !!view.search;
  const selected = view.item ? MENU_ITEMS.find((i) => i.id === view.item) ?? null : null;

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.history.replaceState({}, '');
    const onPop = (e: PopStateEvent) => setView((e.state as View) || {});
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const go = (next: View, replace = false) => {
    if (replace) window.history.replaceState(next, '');
    else window.history.pushState(next, '');
    setView(next);
  };
  const back = useCallback(() => window.history.back(), []);

  const openItem = useCallback((item: MenuItem) => go({ search: searching, item: item.id }), [searching]);
  const swapItem = useCallback((item: MenuItem) => go({ search: searching, item: item.id }, true), [searching]);

  const openSearch = () => {
    menuScroll.current = window.scrollY;
    // iOS klavyeyi yalnızca dokunuşun içinde odaklanınca açar
    flushSync(() => go({ search: true }));
    inputRef.current?.focus({ preventScroll: true });
  };

  // Aramadan dönünce menüde kalınan yere git
  useLayoutEffect(() => {
    if (searching === wasSearching.current) return;
    wasSearching.current = searching;
    window.scrollTo({ top: searching ? 0 : menuScroll.current, behavior: 'instant' as ScrollBehavior });
  }, [searching]);

  // Kaydırdıkça bulunulan bölümün sekmesini işaretle
  useEffect(() => {
    if (searching) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < spyPausedUntil.current) return;
      const line = window.innerHeight * 0.35;
      let current = SECTIONS[0];
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? CATEGORIES[CATEGORIES.length - 1] : current.category);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [searching]);

  const goTo = (category: Category) => {
    const section = SECTIONS.find((s) => s.category === category);
    if (!section) return;
    spyPausedUntil.current = Date.now() + 900;
    setActive(category);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(section.id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <>
      <DishArtDefs />
      {searching ? (
        <SearchPanel inputRef={inputRef} onClose={back} onSelect={openItem} />
      ) : (
        <>
          <Header />
          <CategoryNav categories={CATEGORIES} active={active} onSelect={goTo} onSearch={openSearch} />
          <main>
            {SECTIONS.map(({ category, id, items }) => {
              const layout = LAYOUT[category];
              const popular = category === Category.POPULAR;
              return (
                <section key={id} id={id} className={`section tone-${TONE[category] ?? 'black'}`} aria-labelledby={`${id}-baslik`}>
                  <div className="wrap">
                    <div className="section-head">
                      {/* lang="en": büyük harfe çevrilirken "Burrito" "BURRİTO" olmasın */}
                      <h2 id={`${id}-baslik`} lang={category === Category.BURRITO ? 'en' : undefined}>{category}</h2>
                      <span>{popular ? 'en çok sevilenler' : `${items.length} çeşit lezzet`}</span>
                    </div>
                    <div className={popular ? 'popular' : layout === 'photo' ? 'photos' : layout === 'tile' ? 'tiles' : 'rows'}>
                      {items.map((item, i) => (
                        <MenuItemCard key={item.id} item={item} variant={layout ?? 'row'} eager={popular && i < 2} onSelect={openItem} />
                      ))}
                    </div>
                  </div>
                </section>
              );
            })}
          </main>
          <footer className="foot">
            <div className="wrap">
              <Logo />
              <p>En iyi malzemelerle, en lezzetli anlar.</p>
              <address>{CONTACT.address}</address>
              <div className="foot-links">
                <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer"><MapPin size={19} aria-hidden="true" />Yol tarifi</a>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}><Phone size={19} aria-hidden="true" />{CONTACT.phone}</a>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} aria-hidden="true" />chefstava</a>
              </div>
              <p className="foot-small">&copy; {new Date().getFullYear()} Tüm hakları saklıdır.</p>
              <a className="foot-by" href="https://erdincyilmaz.netlify.app/" target="_blank" rel="noopener noreferrer">
                Powered by Erdinç Yılmaz
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </footer>
        </>
      )}
      <ProductModal item={selected} onClose={back} onSwap={swapItem} />
    </>
  );
};

export default App;
