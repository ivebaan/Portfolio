import { profile } from '../data/profile.js';
import CopyButton from './CopyButton.jsx';
import Icon from './Icon.jsx';
import Section from './Section.jsx';

export default function Contact() {
  return (
    <Section as="footer" id="contact" label="Contact">
      <div className="panel">
        <h2>Have a project or a role in mind? <em>Tell me about it.</em></h2>
        <div className="reach">
          <div>
            <h3 className="minor">Email me</h3>
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyButton text={profile.email} label="Copy email" />
          </div>
          <ul className="links">
            <li>
              <a href={profile.github}>
                <img src="img/tech/github.svg" alt="" width="22" height="22" />
                {profile.github.replace('https://', '')}
                <Icon name="arrow" />
              </a>
            </li>
            <li><span><Icon name="pin" />{profile.location}</span></li>
          </ul>
        </div>
      </div>
      <div className="end">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top</a>
      </div>
    </Section>
  );
}
