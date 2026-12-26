// `white` shows a dark logo in plain white, so it stands out on the black page.
export default function TechBadge({ name, logo, white = false }) {
  return (
    <li className="badge">
      <img className={white ? 'white' : undefined} draggable="false" src={`img/tech/${logo}.svg`} alt={name} title={name} width="60" height="60" />
    </li>
  );
}
