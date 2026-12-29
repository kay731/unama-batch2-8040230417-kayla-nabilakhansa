import React, { useContext } from 'react';
import ThemeContext from '../context/ThemeContext.jsx';

export default function Header() {
  const { dark, toggle } = useContext(ThemeContext);
  return <header className={dark ? 'dark' : ''}>
    <div className="actions">
      <h1>Buku Kontak</h1>
      <button type="button" aria-pressed={dark} onClick={toggle}>{dark ? 'Mode terang' : 'Mode gelap'}</button>
    </div>
  </header>;
}
