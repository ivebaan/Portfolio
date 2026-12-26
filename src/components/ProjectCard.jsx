import BrowserFrame from './BrowserFrame.jsx';
import PhoneFrame from './PhoneFrame.jsx';

// Shows the project's screens beside its details. Projects without screens get a short text row.
export default function ProjectCard({ project, number }) {
  const { name, kind, about, tech, web, screens = [], highlights = [] } = project;
  const hasPreview = Boolean(web) || screens.length > 0;
  return (
    <article className={hasPreview ? 'project' : 'project plain'}>
      {hasPreview && (
        <div className="screens">
          {web && <BrowserFrame {...web} />}
          {screens.length > 0 && (
            <div className="phones">
              {screens.map((screen) => <PhoneFrame key={screen.src} {...screen} />)}
            </div>
          )}
        </div>
      )}
      <div>
        <p className="count">{String(number).padStart(2, '0')} / {kind}</p>
        <h3>{name}</h3>
        <p>{about}</p>
        {highlights.length > 0 && (
          <ul className="highlights">{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        )}
        <p className="meta">{tech.join(', ')}</p>
      </div>
    </article>
  );
}
