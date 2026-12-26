import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { MENU_ITEMS, SIDE_SUGGESTIONS } from '../constants';
import { Category, MenuItem } from '../types';
import DishImage from './DishImage';
import { Price, Spicy } from './MenuItemCard';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onSwap: (item: MenuItem) => void;
}

const NO_SIDES = [Category.ICECEK, Category.ALTERNATIF, Category.MENU];
const SIDES = MENU_ITEMS.filter((i) => SIDE_SUGGESTIONS.includes(i.id));
const EXIT_MS = 240;

const ProductModal: React.FC<ProductModalProps> = ({ item, onClose, onSwap }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; t: number } | null>(null);
  // Kapanış animasyonu boyunca son ürünü ekranda tut
  const [shown, setShown] = useState<MenuItem | null>(item);
  if (item && item !== shown) setShown(item);

  const open = !!item;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        if (dialog.showModal) dialog.showModal();
        else dialog.setAttribute('open', '');
      }
      if (sheetRef.current) sheetRef.current.style.transform = '';
      document.documentElement.classList.add('locked');
      return () => document.documentElement.classList.remove('locked');
    }
    const timer = window.setTimeout(() => {
      if (dialog.open) {
        if (dialog.close) dialog.close();
        else dialog.removeAttribute('open');
      }
      setShown(null);
    }, EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (item) scrollRef.current?.scrollTo(0, 0);
  }, [item]);

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    drag.current = { y: e.clientY, t: e.timeStamp };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (sheetRef.current) sheetRef.current.style.transition = 'none';
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !sheetRef.current) return;
    sheetRef.current.style.transform = `translateY(${Math.max(0, e.clientY - drag.current.y)}px)`;
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag.current || !sheetRef.current) return;
    const dy = e.clientY - drag.current.y;
    const speed = dy / Math.max(1, e.timeStamp - drag.current.t);
    drag.current = null;
    sheetRef.current.style.transition = '';
    if (dy > 110 || (dy > 30 && speed > 0.5)) onClose();
    else sheetRef.current.style.transform = '';
  };

  return (
    <dialog
      ref={dialogRef}
      className={`detail${open ? '' : ' closing'}`}
      aria-labelledby="detail-name"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {shown && (
        <div className="sheet" ref={sheetRef}>
          <button type="button" className="sheet-close" onClick={onClose} aria-label="Kapat">
            <X size={22} aria-hidden="true" />
          </button>
          <div className="sheet-scroll" ref={scrollRef}>
            <div className="sheet-photo" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
              <DishImage key={shown.id} item={shown} eager />
            </div>
            <div className="sheet-body">
              <p className="sheet-cat">{shown.category}</p>
              <h2 id="detail-name">{shown.name}</h2>
              <div className="item-meta">
                <Price value={shown.price} />
                {shown.calories && <span className="kcal">{shown.calories} kcal</span>}
                {shown.isSpicy && <Spicy />}
              </div>
              <p className="sheet-desc">{shown.description}</p>
              {!NO_SIDES.includes(shown.category) && (
                <div className="sides">
                  <h3>Yanına ne gider?</h3>
                  <div className="sides-row">
                    {SIDES.map((s) => (
                      <button key={s.id} type="button" className="side" onClick={() => onSwap(s)}>
                        <DishImage item={s} />
                        <span className="item-name">{s.name}</span>
                        <Price value={s.price} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};

export default ProductModal;
