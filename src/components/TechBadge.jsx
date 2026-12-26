// `white` shows a dark logo in plain white, so it stands out on the teal background.
export default function TechBadge({ name, logo, white = false }) {
  return (
    <li className="badge">
      <img className={white ? 'white' : undefined} draggable="false" src={`img/tech/${logo}.svg`} alt="" width="76" height="76" />
      {name}
    </li>
  );
}
