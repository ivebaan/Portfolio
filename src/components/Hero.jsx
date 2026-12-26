import { profile } from '../data/profile.js';
import Button from './Button.jsx';

export default function Hero() {
  return (
    <header className="hero">
      <div className="intro">
        <h1>{profile.headline} <em>{profile.headlineEnd}</em></h1>
        <p>{profile.intro}</p>
        <div className="actions">
          <Button href="#work">See my work</Button>
          <Button href="#contact" variant="secondary">Contact me</Button>
        </div>
        <dl className="facts">
          {profile.facts.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
      <div className="portrait">
        <img src={profile.photo} alt={profile.name} width="960" height="960" />
      </div>
    </header>
  );
}
