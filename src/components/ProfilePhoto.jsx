import { useState } from 'react';

// Shows initials until the photo file exists.
export default function ProfilePhoto({ src, name }) {
  const [missing, setMissing] = useState(false);
  const words = name.split(' ');
  const initials = words[0][0] + words.at(-1)[0];

  return (
    <div className="photo" id="photo">
      {missing
        ? <span role="img" aria-label={name}>{initials}</span>
        : <img src={src} alt={name} draggable="false" onError={() => setMissing(true)} />}
    </div>
  );
}
