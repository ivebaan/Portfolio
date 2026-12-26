export default function CodeLink({ href, project }) {
  if (!href) return null;
  return <a href={href}>View code for {project}</a>;
}
