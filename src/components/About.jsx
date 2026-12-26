import { profile } from '../data/profile.js';
import { skills } from '../data/techStack.js';
import Section from './Section.jsx';

export default function About() {
  return (
    <Section id="about" label="About">
      <h2>Learning in class, building for <em>real clients.</em></h2>
      <div className="columns">
        <p>{profile.education}</p>
        <p>{profile.experience}</p>
      </div>
      <h3 className="minor">What I work with</h3>
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.map(({ name }) => name).join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
