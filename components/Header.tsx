import React from 'react';
import chefImg from '../assets/kesim/sef.webp';
import Logo from './Logo';

// Alevden yükselen kıvılcımlar: [soldan %, gecikme sn, süre sn, boyut px]
const SPARKS = [
  [58, 0, 4.2, 4], [66, 1.1, 5, 3], [72, 2.3, 3.8, 5], [79, 0.6, 4.6, 3], [84, 3.1, 5.4, 4],
  [62, 3.6, 4.4, 3], [75, 1.8, 5.8, 2], [88, 2.7, 4, 3], [69, 4.2, 4.8, 2],
];

const Header: React.FC = () => (
  <header className="hero">
    <div className="hero-photo">
      <img src={chefImg} alt="Şef, alev alan tavada yemek pişiriyor" fetchPriority="high" />
      <div className="sparks" aria-hidden="true">
        {SPARKS.map(([left, delay, time, size]) => (
          <i key={left} style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${time}s` }} />
        ))}
      </div>
    </div>
    <div className="hero-text">
      <Logo as="h1" />
      <p className="hero-by">by Diyetisyen K. Furkan Altun</p>
      <p className="hero-line">Ateşle harmanlanan, usta ellerden çıkan eşsiz lezzet yolculuğu.</p>
    </div>
  </header>
);

export default Header;
