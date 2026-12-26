import { techStack } from '../data/techStack.js';
import Marquee from './Marquee.jsx';
import TechBadge from './TechBadge.jsx';

export default function TechStack() {
  return (
    <Marquee label="Tech stack">
      {techStack.map((tech) => <TechBadge key={tech.name} {...tech} />)}
    </Marquee>
  );
}
