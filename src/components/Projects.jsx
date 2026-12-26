import { featuredProjects, otherProjects } from '../data/projects.js';
import EventQRLogo from './EventQRLogo.jsx';
import ProjectCard from './ProjectCard.jsx';
import Section from './Section.jsx';
import SmallProjectCard from './SmallProjectCard.jsx';

export default function Projects() {
  return (
    <Section id="work">
      <h2>Projects</h2>
      <p className="note">All screens show sample data.</p>
      <div>
        {featuredProjects.map((project) => (
          <ProjectCard key={project.name} project={project}>
            {project.name === 'EventQR' && <EventQRLogo />}
          </ProjectCard>
        ))}
      </div>
      <h3 className="more">Also worked on</h3>
      <div className="small">
        {otherProjects.map((project) => <SmallProjectCard key={project.name} project={project} />)}
      </div>
    </Section>
  );
}
