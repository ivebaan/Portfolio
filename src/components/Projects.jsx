import { projects } from '../data/projects.js';
import ProjectCard from './ProjectCard.jsx';
import Section from './Section.jsx';

export default function Projects() {
  return (
    <Section id="work" label="Selected work">
      <div className="heading">
        <h2>Projects I’ve <em>worked on.</em></h2>
        <p>Freelance and capstone projects. FinTrack and EventQR screens show sample data.</p>
      </div>
      {projects.map((project, index) => (
        <ProjectCard key={project.name} project={project} number={index + 1} />
      ))}
    </Section>
  );
}
