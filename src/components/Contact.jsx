import { profile } from '../data/profile.js';
import Button from './Button.jsx';
import CopyButton from './CopyButton.jsx';
import Section from './Section.jsx';

export default function Contact() {
  return (
    <Section as="footer" id="contact">
      <div className="contact">
        <div>
          <h2>Have a project or a role in mind?</h2>
          <p>Email me and tell me about it.</p>
        </div>
        <div>
          <p className="mail"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <div className="go">
            <CopyButton text={profile.email} label="Copy email" />
            <Button href={profile.github} variant="secondary">GitHub</Button>
          </div>
        </div>
      </div>
      <div className="end">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top</a>
      </div>
    </Section>
  );
}
