import React, { useMemo } from 'react';
import { Category, MenuItem } from '../types';

/**
 * Fotoğrafı olmayan ürünler için, ürünün açıklamasındaki malzemelerden
 * üstten görünüş bir tava / tabak çizer. Aynı ürün her zaman aynı çizimi alır.
 */

type Rng = () => number;
type Piece = (x: number, y: number, a: number, r: Rng, key: number) => React.ReactNode;

const seeded = (text: string): Rng => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const pick = <T,>(r: Rng, list: T[]): T => list[Math.floor(r() * list.length)];
const at = (x: number, y: number, a: number) =>
  `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})`;

/* ---------- Malzemeler ---------- */

// Julyen et: kenarları düzensiz, hafif kıvrık, mühürlenmiş şerit
const strip = (tones: string[], shine: string, sear: string, w = 17, h = 5): Piece => (x, y, a, r, key) => {
  const c = pick(r, tones);
  const bend = (r() - 0.5) * 5;
  const j = () => (r() - 0.5) * 1.6;
  const L = w / 2;
  const H = h / 2;
  const d = `M${-L} ${(-H * 0.5 + j()).toFixed(1)}L${(-L + 2.4).toFixed(1)} ${(-H + j()).toFixed(1)}Q0 ${(-H + bend).toFixed(1)} ${(L - 1.6).toFixed(1)} ${(-H + j()).toFixed(1)}L${L} ${(H * 0.4 + j()).toFixed(1)}L${(L - 2.6).toFixed(1)} ${(H + j()).toFixed(1)}Q0 ${(H + bend).toFixed(1)} ${(-L + 1.4).toFixed(1)} ${(H + j()).toFixed(1)}z`;
  const mid = bend / 2;
  return (
    <g key={key} transform={at(x, y, a)} strokeLinejoin="round">
      <path d={d} fill="#000" opacity=".3" transform="translate(.5 1.3)" />
      <path d={d} fill={c} stroke={c} strokeWidth="1" />
      <path d={`M${-L + 2.6} ${-H + 0.5}Q0 ${(-H + 0.5 + bend).toFixed(1)} ${L - 3} ${-H + 0.6}`} stroke={shine} strokeWidth=".9" strokeLinecap="round" fill="none" opacity=".7" />
      <path d={`M${-L * 0.45} ${(mid - 0.6).toFixed(1)}l-1.3 ${H + 0.4}M${L * 0.05} ${(mid - 0.6).toFixed(1)}l-1.3 ${H + 0.4}M${L * 0.55} ${(mid * 0.7 - 0.6).toFixed(1)}l-1.3 ${H + 0.4}`} stroke={sear} strokeWidth="1.1" strokeLinecap="round" opacity=".7" />
    </g>
  );
};

const pepper = (dark: string, light: string): Piece => (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)} fill="none" strokeLinecap="round">
    <path d="M-6 1.8Q0-4 6 1.8" stroke="#000" opacity=".25" strokeWidth="3" transform="translate(0 1)" />
    <path d="M-6 1.8Q0-4 6 1.8" stroke={dark} strokeWidth="3" />
    <path d="M-5 .8Q0-4 5 .8" stroke={light} strokeWidth=".9" />
  </g>
);

const mushroom: Piece = (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <path d="M-5.4 1C-5.4-6.4 5.4-6.4 5.4 1 4 2.4 2 1.8 1.7 2.2V5.4Q0 6.8-1.7 5.4V2.2C-2 1.8-4 2.4-5.4 1z" fill="#000" opacity=".25" transform="translate(.4 1)" />
    <path d="M-5.4 1C-5.4-6.4 5.4-6.4 5.4 1 4 2.4 2 1.8 1.7 2.2V5.4Q0 6.8-1.7 5.4V2.2C-2 1.8-4 2.4-5.4 1z" fill="#f0e0c6" stroke="#a87c52" strokeWidth=".9" />
    <path d="M-3.4.6Q0-1.6 3.4.6" stroke="#a87c52" strokeWidth=".8" fill="none" />
  </g>
);

const dot = (rad: number, fill: string, light: string): Piece => (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <circle r={rad} cy=".9" fill="#000" opacity=".25" />
    <circle r={rad} fill={fill} />
    <path d={`M${-rad * 0.55} ${-rad * 0.2}Q${-rad * 0.3} ${-rad * 0.7} ${rad * 0.25} ${-rad * 0.6}`} stroke={light} strokeWidth=".9" fill="none" strokeLinecap="round" />
  </g>
);

const shallot: Piece = (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <circle r="4.1" cy=".9" fill="#000" opacity=".25" />
    <circle r="4.1" fill="#b4627a" />
    <circle r="3.1" fill="#f3dbe0" />
    <circle r="1.8" fill="none" stroke="#b4627a" strokeWidth=".7" />
  </g>
);

const onion: Piece = (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)} fill="none" strokeLinecap="round">
    <path d="M-4.6 2A5 5 0 0 1 4.6 2" stroke="#a3476b" strokeWidth="2.2" />
    <path d="M-4 2.2A4.3 4.3 0 0 1 4 2.2" stroke="#f6e3ea" strokeWidth="1.3" />
  </g>
);

const garlic: Piece = (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <path d="M-3.6.4Q-2.4-3.2 3.4-1.2 2.6 3-1.4 2.6-3.4 2.2-3.6.4z" fill="#f8ebc8" stroke="#c99a55" strokeWidth=".7" />
  </g>
);

const penne: Piece = (x, y, a, r, key) => {
  const c = pick(r, ['#f3c74e', '#f7d269', '#ecb93d']);
  return (
    <g key={key} transform={at(x, y, a)}>
      <path d="M-6.5-.9 5-2.4 7 2.4-4.5 4z" fill="#000" opacity=".22" />
      <path d="M-7-2.3H4.6L7 2.3H-4.6z" fill={c} stroke="#c98f1e" strokeWidth=".5" strokeLinejoin="round" />
      <path d="M-4.6-.8H4M-4 .8H5" stroke="#fff0b8" strokeWidth=".6" opacity=".9" />
      <path d="M4.6-2.3Q7.4-1 7 2.3 4.6 1.2 4.6-2.3z" fill="#a86f12" />
    </g>
  );
};

const almond: Piece = (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <path d="M-4 0Q0-3.6 4 0 0 3.6-4 0z" fill="#e8c08a" stroke="#9b6330" strokeWidth=".8" />
    <path d="M-2.4 0H2.4" stroke="#9b6330" strokeWidth=".5" />
  </g>
);

const cheese: Piece = (x, y, a, _r, key) => (
  <path key={key} transform={at(x, y, a)} d="M-6 0Q-5-4.6 0-3.6 5-5 6 0 6.6 4 1 3.4-5 5-6 0z" fill="#ffe28a" stroke="#f0b73d" strokeWidth=".8" />
);

const sprout: Piece = (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <path d="M-6 1Q-1-4 5 0" stroke="#fbf4dc" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    <circle cx="5.2" r="1.2" fill="#e9d36a" />
  </g>
);

const leaf: Piece = (x, y, a, r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <path d="M-9 0Q-8-6-3-5 0-8 4-5 9-5 9 0 9 5 4 5 0 8-3 5-8 6-9 0z" fill={pick(r, ['#5f9e35', '#7ab546', '#4b862b'])} />
    <path d="M-7 0H7M-2 0l-2-3M2 0l2-3M-2 0l-2 3M2 0l2 3" stroke="#cbe59a" strokeWidth=".7" fill="none" />
  </g>
);

const fry: Piece = (x, y, a, r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <rect x="-10" y="-.6" width="20" height="3.6" rx=".8" fill="#000" opacity=".2" />
    <rect x="-10" y="-1.9" width="20" height="3.8" rx=".8" fill={pick(r, ['#f6c343', '#f9d064', '#efb231'])} />
    <rect x="-9" y="-1.3" width="18" height="1" rx=".5" fill="#ffe9a3" />
    <rect x="-10" y="-1.9" width="2" height="3.8" rx=".8" fill="#d18d22" />
  </g>
);

const ring = (size: number): Piece => (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)} fill="none">
    <circle r={size} cy="1.6" stroke="#000" opacity=".2" strokeWidth={size * 0.56} />
    <circle r={size} stroke="#d58a2a" strokeWidth={size * 0.6} />
    <circle r={size} stroke="#f0b04a" strokeWidth={size * 0.36} />
    <circle r={size * 1.05} stroke="#ffd98a" strokeWidth=".9" strokeDasharray="2.5 4" />
  </g>
);

const broccoli: Piece = (x, y, a, _r, key) => (
  <g key={key} transform={at(x, y, a)}>
    <path d="M-1.6 0H1.6L2.4 6H-2.4z" fill="#a9cb6b" />
    <circle cx="-3.4" cy="-.6" r="3.2" fill="#3f7d2c" />
    <circle cx="3.4" cy="-.6" r="3.2" fill="#3f7d2c" />
    <circle cy="-3" r="3.8" fill="#4f9336" />
    <path d="M-1.6-4.6h.1M1.4-3.4h.1M-4-1.4h.1M3.6-1.6h.1" stroke="#a6d470" strokeWidth="1.4" strokeLinecap="round" />
  </g>
);

const CHICKEN = strip(['#dc9748', '#cd8033', '#e6ab63'], '#ffe2b0', '#94500f');
const BEEF = strip(['#7a4130', '#8c4d36', '#693526'], '#d79c80', '#3f1a10', 18, 5.6);
const LIVER = strip(['#6a332c', '#7c3f34', '#582823'], '#c58b7d', '#36130f', 14, 4);
const GREEN = pepper('#4f8c2b', '#a4cf63');
const RED = pepper('#d1331c', '#ff9670');
const CARROT = dot(3.6, '#f07d1c', '#ffc27d');

/* ---------- Dizilim ---------- */

const spread = (n: number, rad: number, r: Rng, cx = 50, cy = 50) => {
  const turn = r() * 360;
  return Array.from({ length: n }, (_, i) => {
    const d = rad * Math.sqrt((i + 0.5) / n);
    const a = ((i * 137.5 + turn) * Math.PI) / 180;
    return { x: cx + d * Math.cos(a) + (r() - 0.5) * 2, y: cy + d * Math.sin(a) + (r() - 0.5) * 2, a: r() * 360 };
  });
};

const SAUCES: [RegExp, string][] = [
  [/barbekü/, '#7c2a14'],
  [/sweet chilli|sriccha|meksika/, '#cf3a17'],
  [/köri/, '#e0a21d'],
  [/teriyaki|asya/, '#5b2c17'],
  [/cajun/, '#bd4f1b'],
  [/hardal/, '#dba624'],
  [/cafe de paris/, '#a9a04a'],
  [/kremalı|mantar sos/, '#ead9b8'],
  [/domates sos/, '#c43318'],
  [/vişne/, '#7d1130'],
  [/patlıcanlı yoğurt/, '#efe6d2'],
  [/tereyağ/, '#d89a35'],
  [/osmanlı/, '#b87424'],
];

const lower = (s: string) => s.toLocaleLowerCase('tr');

const Pan: React.FC<{ item: MenuItem }> = ({ item }) => {
  const r = seeded(item.id + item.name);
  const text = lower(`${item.name} ${item.description}`);
  const has = (w: string) => text.includes(w);
  const sauce = SAUCES.find(([re]) => re.test(text))?.[1] ?? '#8d5327';
  const meat = has('ciğer') ? LIVER : has('bonfile') ? BEEF : CHICKEN;

  const extras: Piece[] = [];
  if (has('yeşil biber')) extras.push(GREEN, GREEN);
  if (has('kapya')) extras.push(RED, RED);
  if (has('mantar')) extras.push(mushroom, mushroom);
  if (has('arpacık')) extras.push(shallot, shallot);
  else if (has('soğan')) extras.push(onion, onion, onion);
  if (has('sarımsak')) extras.push(garlic, garlic);
  if (has('badem')) extras.push(almond, almond, almond);
  if (has('kayısı')) extras.push(dot(3.8, '#f0912a', '#ffd08a'), dot(3.8, '#f0912a', '#ffd08a'));
  if (has('üzüm')) extras.push(dot(1.9, '#43202b', '#9a6473'), dot(1.9, '#43202b', '#9a6473'), dot(1.9, '#43202b', '#9a6473'));
  if (has('vişne')) extras.push(dot(3.2, '#9c0f36', '#f28aa4'), dot(3.2, '#9c0f36', '#f28aa4'), dot(3.2, '#9c0f36', '#f28aa4'));
  if (has('kaşar')) extras.push(cheese, cheese, cheese, cheese);
  if (has('filizi')) extras.push(sprout, sprout, sprout);

  const pasta = has('makarna');
  const puree = has('püre');
  const veg = has('sebze mix');
  const side = pasta || puree || veg;

  const points = spread(34, 28, r);
  const sidePts = side ? points.filter((p) => p.x + p.y * 0.55 < 68) : [];
  const mainPts = side ? points.filter((p) => p.x + p.y * 0.55 >= 68) : points;

  const bits: React.ReactNode[] = [];
  let k = 0;

  if (pasta) sidePts.forEach((p) => bits.push(penne(p.x, p.y, p.a, r, k++)));
  if (veg) {
    const vegPts = [[30, 35], [40, 26], [24, 46], [33, 25], [23, 57]];
    vegPts.forEach(([x, y], i) => bits.push((i % 2 ? CARROT : broccoli)(x, y, i % 2 ? 0 : r() * 50 - 25, r, k++)));
  }

  // Malzemeleri etin arasına eşit dağıt
  const every = extras.length ? mainPts.length / extras.length : Infinity;
  let next = every / 2;
  let e = 0;
  const order = extras.map((p) => ({ p, s: r() })).sort((a, b) => a.s - b.s).map((o) => o.p);
  mainPts.forEach((p, i) => {
    const extra = extras.length && i >= next && e < order.length && i % 2 === 1;
    if (extra) {
      bits.push(order[e++](p.x, p.y, p.a, r, k++));
      next += Math.max(1, every * 0.8);
    } else {
      bits.push(meat(p.x, p.y, p.a, r, k++));
    }
  });
  while (e < order.length) {
    const p = mainPts[Math.floor(r() * mainPts.length)];
    bits.push(order[e++](p.x + r() * 6 - 3, p.y + r() * 6 - 3, r() * 360, r, k++));
  }

  return (
    <>
      <g transform="rotate(-42 50 50)">
        <rect x="84" y="44.5" width="31" height="11" rx="5.5" fill="#4a403d" />
        <rect x="88" y="46.2" width="22" height="2" rx="1" fill="#9b8c86" />
        <circle cx="109.5" cy="50" r="2" fill="#120d0d" />
      </g>
      <circle cx="50" cy="50" r="41" fill="#4a403d" />
      <circle cx="50" cy="50" r="40.2" fill="none" stroke="#a89992" strokeWidth="1.3" />
      <circle cx="50" cy="50" r="35" fill="url(#pan-in)" />
      <path d="M50 19c12-1 25 6 30 18 5 13 1 28-9 36-11 9-27 10-38 3C21 69 16 55 20 42c4-13 16-22 30-23z" fill={sauce} />
      {puree && <path d="M44 20C28 23 18 37 19 52c1 13 8 22 17 26 6-6 2-14 6-22s9-10 9-20-2-14-7-16z" fill="#f6c42e" stroke="#ffe07a" strokeWidth="1.6" />}
      {bits}
      {(has('susam') || has('teriyaki')) &&
        spread(26, 27, r, 54, 52).map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx="1.1" ry=".65" transform={`rotate(${p.a.toFixed(0)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`} fill="#fff3d2" />)}
      {has('kekik') &&
        spread(22, 27, r, 54, 52).map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx="1.6" ry=".7" transform={`rotate(${p.a.toFixed(0)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})`} fill="#3f7328" />)}
    </>
  );
};

const PlateBase = () => (
  <>
    <circle cx="51" cy="54.5" r="43" fill="#000" opacity=".16" />
    <circle cx="50" cy="50" r="43" fill="#fff" />
    <circle cx="50" cy="50" r="34" fill="#f3f0ed" />
    <circle cx="50" cy="50" r="34" fill="none" stroke="#ddd6d0" strokeWidth=".8" />
  </>
);

const WrapHalf: React.FC<{ x: number; y: number; a: number; sauce: string; meat: string }> = ({ x, y, a, sauce, meat }) => (
  <g transform={at(x, y, a)}>
    <rect x="-20" y="-7" width="38" height="19" rx="8" fill="#000" opacity=".2" />
    <path d="M-20 0Q-20-9.5-11-9.5H14V9.5H-11Q-20 9.5-20 0z" fill="#edcb93" />
    <path d="M-17-5Q-14-8-10-8H14" stroke="#fbe7c1" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M-11-3q5-2 9 0M-3 3q5-2 9 0M-14 4q3-1 6 0M3-5q3-1 6 0" stroke="#bb7a38" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity=".75" />
    <ellipse cx="14" rx="5.6" ry="9.5" fill="#dcae6b" />
    <ellipse cx="14.4" rx="4.4" ry="8" fill={sauce} />
    <path d="M12-6q3 1 5-1M11.6 5.6q3-2 6 0" stroke="#79b445" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <circle cx="13.4" cy="-2" r="2" fill={meat} />
    <circle cx="16" cy="1.4" r="2" fill={meat} />
    <circle cx="13" cy="3" r="1.6" fill="#f4dfe5" />
  </g>
);

const Plate: React.FC<{ item: MenuItem }> = ({ item }) => {
  const r = seeded(item.id + item.name);
  const text = lower(`${item.name} ${item.description}`);
  const bits: React.ReactNode[] = [];
  let k = 0;

  if (item.category === Category.WRAP || item.category === Category.MENU || item.category === Category.BURRITO) {
    const sauce = SAUCES.find(([re]) => re.test(text))?.[1] ?? '#b5602a';
    const meat = text.includes('ciğer') ? '#5b2a26' : '#d98a3c';
    const combo = item.category === Category.MENU;
    return (
      <>
        <PlateBase />
        {spread(13, 13, r, 35, 67).map((p) => fry(p.x, p.y, -60 + r() * 70, r, k++))}
        {combo && [[66, 72], [78, 60], [62, 61]].map(([x, y]) => ring(6)(x, y, r() * 360, r, k++))}
        <WrapHalf x={43} y={33} a={-14} sauce={sauce} meat={meat} />
        <WrapHalf x={combo ? 60 : 59} y={combo ? 45 : 53} a={-32} sauce={sauce} meat={meat} />
      </>
    );
  }

  if (text.includes('halkası')) {
    const spots = text.includes('6 adet')
      ? [[36, 34], [61, 32], [74, 52], [58, 70], [34, 65], [50, 50]]
      : [[39, 38], [63, 46], [43, 65]];
    spots.forEach(([x, y]) => bits.push(ring(spots.length > 3 ? 8.4 : 10)(x, y, r() * 360, r, k++)));
  } else if (text.includes('patates')) {
    spread(text.includes('200 g') ? 34 : 18, text.includes('200 g') ? 25 : 18, r).forEach((p) => bits.push(fry(p.x, p.y, r() * 180, r, k++)));
  } else if (text.includes('salata')) {
    spread(20, 26, r).forEach((p) => bits.push(leaf(p.x, p.y, p.a, r, k++)));
    spread(5, 20, r).forEach((p) => bits.push(dot(4.2, '#dc3a20', '#ffb09b')(p.x, p.y, p.a, r, k++)));
    spread(5, 24, r).forEach((p) => bits.push(onion(p.x, p.y, p.a, r, k++)));
  } else {
    const pesto = text.includes('pesto');
    if (pesto) bits.push(<circle key="s" cx="50" cy="50" r="29" fill="#a9b45c" />);
    spread(30, 26, r).forEach((p) => bits.push(penne(p.x, p.y, p.a, r, k++)));
    if (pesto) spread(26, 26, r).forEach((p, i) => bits.push(<circle key={`p${i}`} cx={p.x} cy={p.y} r={0.8 + r()} fill="#47752a" />));
    if (text.includes('buğday')) bits.push(<circle key="w" cx="50" cy="50" r="33" fill="#7a4310" opacity=".28" />);
  }

  return (
    <>
      <PlateBase />
      {bits}
    </>
  );
};

const Drink: React.FC<{ item: MenuItem }> = ({ item }) => {
  const text = lower(item.name);
  if (text.includes('şalgam')) {
    return (
      <>
        <ellipse cx="52" cy="89" rx="22" ry="4" fill="#000" opacity=".15" />
        <path d="M31 14H69L64 88H36z" fill="#fff" opacity=".75" />
        <path d="M32.2 28H67.8L63.6 86H36.4z" fill="#7a1138" />
        <path d="M32.2 28H67.8L67.4 34H32.6z" fill="#a62a55" />
        <path d="M37 34 39.6 80" stroke="#e58aa9" strokeWidth="2.6" strokeLinecap="round" opacity=".7" />
        <path d="M31 14H69L64 88H36z" fill="none" stroke="#cfc6c1" strokeWidth="1.4" />
      </>
    );
  }
  const cola = text.includes('kola');
  const [c, d, l] = cola ? ['#7d1a16', '#5c0f0d', '#d2726a'] : ['#f2831b', '#cc6208', '#ffc078'];
  return (
    <>
      <ellipse cx="52" cy="91" rx="20" ry="3.6" fill="#000" opacity=".15" />
      <path d="M36 12H64L68 19V84L64 90H36L32 84V19z" fill={c} />
      <path d="M57 12H64L68 19V84L64 90H57z" fill={d} />
      <path d="M36 12H64L68 19H32zM32 84H68L64 90H36z" fill="#cfcac7" />
      <ellipse cx="50" cy="12" rx="14" ry="2.6" fill="#f0eeec" />
      <path d="M37.5 25V78" stroke={l} strokeWidth="2.4" strokeLinecap="round" />
      {cola ? (
        <g fill="#f4d9c9">
          <circle cx="48" cy="60" r="3" />
          <circle cx="55" cy="50" r="2.2" />
          <circle cx="47" cy="43" r="1.7" />
          <circle cx="54" cy="36" r="1.2" />
        </g>
      ) : (
        <g>
          <circle cx="50" cy="51" r="12" fill="#fff3dc" />
          <circle cx="50" cy="51" r="10" fill="#ffab3d" />
          <path d="M50 41v20M41.3 46l17.4 10M41.3 56l17.4-10" stroke="#fff3dc" strokeWidth="1.4" />
        </g>
      )}
    </>
  );
};

/** Çizimlerin ortak degradeleri; sayfada bir kez yer alır. */
export const DishArtDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <radialGradient id="pan-in" cx="40%" cy="35%" r="75%">
        <stop offset="0" stopColor="#4a3f3b" />
        <stop offset="1" stopColor="#261f1d" />
      </radialGradient>
    </defs>
  </svg>
);

const PAN: Category[] = [Category.TAVUK, Category.ET, Category.CIGER, Category.ASYA];

const DishArt: React.FC<{ item: MenuItem }> = ({ item }) =>
  useMemo(
    () => (
      <svg className="art" viewBox="0 0 100 100" role="img" aria-label={`${item.name} çizimi`}>
        {PAN.includes(item.category) ? <Pan item={item} /> : item.category === Category.ICECEK ? <Drink item={item} /> : <Plate item={item} />}
      </svg>
    ),
    [item],
  );

export default DishArt;
