import { useState } from 'react';
import BrowserFrame from './BrowserFrame.jsx';
import CodeLink from './CodeLink.jsx';
import PhoneFrame from './PhoneFrame.jsx';
import TechList from './TechList.jsx';

// `children` shows instead of the phones until every screenshot file exists.
export default function ProjectCard({ project, children }) {
  const [missing, setMissing] = useState(false);
  const { name, kind, web, screens = [], about, highlights, tech, code } = project;
  return (
    <article className="project">
      <div className="pic">
        {web && <BrowserFrame {...web} />}
        {missing ? children : screens.length > 0 && (
          <div className="phones">
            {screens.map((screen) => (
              <PhoneFrame key={screen.src} {...screen} onMissing={() => setMissing(true)} />
            ))}
          </div>
        )}
      </div>
      <div>
        <h3>{name}</h3>
        <p className="kind">{kind}</p>
        <p>{about}</p>
        <ul>{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        <TechList items={tech} />
        <CodeLink href={code} project={name} />
      </div>
    </article>
  );
}
