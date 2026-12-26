import React from 'react';

/** Alevli tava ve el yazısı marka adı. Orijinal logo dosyası gelince burası değiştirilebilir. */
const Logo: React.FC<{ as?: 'h1' | 'p' }> = ({ as: Tag = 'p' }) => (
  <Tag className="logo">
    <svg viewBox="0 0 120 104" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M44 56C28 46 32 28 45 19c-1 8 3 11 6 12C49 18 55 8 67 2c-3 11 4 16 9 23 2-3 2-6 1-9 13 11 14 30 0 40" />
      <path d="M53 56c-5-8 1-15 8-22 1 7 9 11 6 22" />
      <path d="M14 65C14 57 98 57 98 65 98 73 14 73 14 65z" />
      <path d="M14 66c2 20 16 33 42 33s40-13 42-33" />
      <path d="M97 66c8-3 13-8 20-13" strokeWidth="9" />
    </svg>
    <span className="logo-name">
      <span className="logo-chef">Chef's</span> <span className="logo-tava">Tava</span>
    </span>
  </Tag>
);

export default Logo;
