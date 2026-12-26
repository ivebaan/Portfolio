import { certifications, experience } from '../data/profile.js';
import Section from './Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      <div className="split">
        <h2>Where I am <em>right now.</em></h2>
        <div>
          <ol className="timeline">
            {experience.map(({ when, title, place, about }) => (
              <li key={title}>
                <span className="when">{when}</span>
                <div>
                  <h3>{title}</h3>
                  <p className="place">{place}</p>
                  <p>{about}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="minor">Certifications</h3>
          <ul className="certs">
            {certifications.map(({ name, date, label }) => (
              <li key={name}><span>{name}</span><time dateTime={date}>{label}</time></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
