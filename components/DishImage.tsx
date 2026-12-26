import React from 'react';
import { Category, MenuItem } from '../types';
import DishArt from './DishArt';

/** Ürünün arka planı silinmiş fotoğrafı; fotoğraf yoksa malzemelerinden çizilen görsel. */
const DishImage: React.FC<{ item: MenuItem; eager?: boolean }> = ({ item, eager }) => {
  const kind = !item.image ? 'is-art' : item.category === Category.ICECEK ? 'is-drink' : 'is-plate';
  return (
    <span className={`dish-image ${kind}`}>
      {item.image ? (
        <img src={item.image} alt={item.name} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />
      ) : (
        <DishArt item={item} />
      )}
    </span>
  );
};

export default DishImage;
