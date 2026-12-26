export default function Section({ as: Tag = 'section', id, children }) {
  return <Tag className="band" id={id}>{children}</Tag>;
}
