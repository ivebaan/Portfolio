import { useRef, useState } from 'react';
import { useSwipe } from '../hooks/useSwipe.js';

// Scrolls its children from left to right in an endless loop, and can be dragged or swiped either way.
// The second copy fills the gap as the first moves on, and is hidden from screen readers.
export default function Marquee({ label, seconds = 50, children }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [state, setState] = useState('idle'); // 'idle', 'dragging' or 'gliding'

  // Moves the animation's own clock, so the loop stays seamless in both directions.
  function moveBy(distance) {
    const track = trackRef.current;
    const animation = track?.getAnimations()[0];
    if (!animation) return; // the visitor has animations turned off
    const duration = seconds * 1000;
    const time = animation.currentTime + (distance / (track.offsetWidth / 2)) * duration;
    animation.currentTime = ((time % duration) + duration) % duration;
  }

  const swipeHandlers = useSwipe(sectionRef, { onMove: moveBy, onStateChange: setState });

  return (
    <section ref={sectionRef} className={`marquee ${state}`} aria-label={label} {...swipeHandlers}>
      <div className="track" ref={trackRef} style={{ animationDuration: `${seconds}s` }}>
        <ul>{children}</ul>
        <ul aria-hidden="true">{children}</ul>
      </div>
    </section>
  );
}
