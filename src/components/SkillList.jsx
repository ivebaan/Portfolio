export default function SkillList({ skills }) {
  return (
    <dl>
      {skills.map(({ group, items }) => (
        <div key={group}>
          <dt>{group}</dt>
          <dd>{items.map(({ name }) => name).join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}
