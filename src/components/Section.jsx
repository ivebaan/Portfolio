export default function Section({ as: Tag = 'section', id, label, children }) {
  return (
    <Tag className="section" id={id}>
      <p className="label">{label}</p>
      {children}
    </Tag>
  );
}
