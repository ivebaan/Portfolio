import { profile } from '../data/profile.js';
import Button from './Button.jsx';
import Navbar from './Navbar.jsx';
import ProfilePhoto from './ProfilePhoto.jsx';

export default function Hero() {
  return (
    <header className="hero">
      <ProfilePhoto src={profile.photo} name={profile.name} />
      <Navbar />
      <div className="intro" id="intro">
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p>{profile.intro}</p>
        <div className="go">
          <Button href="#work">See my work</Button>
          <Button href={profile.github} variant="secondary">GitHub</Button>
        </div>
        <ul className="facts">
          {profile.facts.map(({ label, value }) => (
            <li key={label}><span>{label}</span> {value}</li>
          ))}
        </ul>
      </div>
    </header>
  );
}
