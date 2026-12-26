import CodeLink from './CodeLink.jsx';
import TechList from './TechList.jsx';

export default function SmallProjectCard({ project }) {
  const { name, about, tech, code } = project;
  return (
    <article>
      <h4>{name}</h4>
      <p>{about}</p>
      <TechList items={tech} />
      <CodeLink href={code} project={name} />
    </article>
  );
}
