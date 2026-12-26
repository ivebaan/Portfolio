import { navLinks, profile } from '../data/profile.js';

export default function Navbar() {
  return (
    <nav aria-label="Main">
      <a className="me" href="#top">{profile.shortName}</a>
      {navLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
    </nav>
  );
}
