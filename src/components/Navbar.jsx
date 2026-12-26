import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/profile.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className={open ? 'nav open' : 'nav'} aria-label="Main">
      <div className="bar">
        <button
          className="toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <i /><i />
        </button>
        <a className="me" href="#top">{profile.shortName}</a>
        <a className="talk" href="#contact">Contact me</a>
      </div>
      <ul id="menu" hidden={!open}>
        {navLinks.map(({ label, href }) => (
          <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
