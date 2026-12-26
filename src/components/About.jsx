import { certifications, profile } from '../data/profile.js';
import { skills } from '../data/techStack.js';
import Section from './Section.jsx';
import SkillList from './SkillList.jsx';

export default function About() {
  return (
    <Section id="about">
      <div className="row">
        <h2>About me</h2>
        <div>
          <p className="lead">{profile.education}</p>
          <p>{profile.experience}</p>
        </div>
      </div>
      <div className="row">
        <h3>What I work with</h3>
        <SkillList skills={skills} />
      </div>
      <div className="row">
        <h3>Certifications</h3>
        <ul className="certs">
          {certifications.map(({ name, date, label }) => (
            <li key={name}><time dateTime={date}>{label}</time><span>{name}</span></li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
