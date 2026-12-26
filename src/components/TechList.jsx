export default function TechList({ items }) {
  return <p className="tech">{items.join(', ')}</p>;
}
