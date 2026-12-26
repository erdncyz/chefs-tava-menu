import React from 'react';
import { Flame } from 'lucide-react';
import { MenuItem } from '../types';
import DishImage from './DishImage';

interface MenuItemCardProps {
  item: MenuItem;
  /** row: liste satırı, photo: büyük fotoğraflı kart, tile: içecek kutusu */
  variant?: 'row' | 'photo' | 'tile';
  eager?: boolean;
  onSelect: (item: MenuItem) => void;
}

export const Price: React.FC<{ value: number }> = ({ value }) => (
  <span className="price">
    {value}
    <small> TL</small>
  </span>
);

export const Spicy: React.FC = () => (
  <span className="spicy">
    <Flame size={13} strokeWidth={2.5} aria-hidden="true" />
    Acılı
  </span>
);

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, variant = 'row', eager, onSelect }) => (
  <button type="button" className={`item item-${variant}`} aria-haspopup="dialog" onClick={() => onSelect(item)}>
    <DishImage item={item} eager={eager} />
    <span className="item-body">
      <span className="item-name">{item.name}</span>
      {variant === 'row' && <span className="item-desc">{item.description}</span>}
      <span className="item-meta">
        <Price value={item.price} />
        {variant !== 'tile' && item.calories && <span className="kcal">{item.calories} kcal</span>}
        {item.isSpicy && <Spicy />}
      </span>
    </span>
  </button>
);

export default React.memo(MenuItemCard);
