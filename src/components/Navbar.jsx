import { useState } from 'react';

const links = ['Home', 'Products', 'About', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`navbar${open ? ' menu-open' : ''}`}>
      <a href="#home" className="logo"><span className="logo-mark" aria-hidden="true">T</span>Tinkro Labs</a>
      <button className="menu-btn" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">Menu</button>
      <nav className={open ? 'open' : ''} aria-label="Main navigation">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>
        ))}
      </nav>
    </header>
  );
}
