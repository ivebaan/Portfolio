import { useEffect, useRef } from 'react';

const SLOWDOWN = 325; // ms; higher glides further
const MAX_SPEED = 4; // px per ms
const MIN_SPEED = 0.03;

// Horizontal dragging, flicking with momentum, and touchpad swipes.
// onMove(distance) gets each movement in px; onStateChange gets 'dragging', 'gliding' or 'idle'.
export function useSwipe(ref, { onMove, onStateChange }) {
  const drag = useRef(null); // { x, time, speed } while held
  const frame = useRef(0);
  const move = useRef(onMove);

  useEffect(() => { move.current = onMove; });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Added by hand because React's wheel listener can't stop the browser's swipe-to-go-back.
  useEffect(() => {
    const element = ref.current;
    function onWheel(event) {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      move.current(-event.deltaX);
    }
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [ref]);

  function glide(speed) {
    let last = performance.now();
    function step(now) {
      const elapsed = Math.max(0, now - last);
      last = now;
      move.current(speed * elapsed);
      speed *= Math.exp(-elapsed / SLOWDOWN);
      if (Math.abs(speed) > MIN_SPEED) frame.current = requestAnimationFrame(step);
      else onStateChange('idle');
    }
    onStateChange('gliding');
    frame.current = requestAnimationFrame(step);
  }

  return {
    onPointerDown(event) {
      if (event.button !== 0 || !event.isPrimary) return;
      cancelAnimationFrame(frame.current);
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { x: event.clientX, time: event.timeStamp, speed: 0 };
      onStateChange('dragging');
    },
    onPointerMove(event) {
      const held = drag.current;
      if (!held || !event.isPrimary) return;
      const distance = event.clientX - held.x;
      const elapsed = Math.max(1, event.timeStamp - held.time);
      drag.current = {
        x: event.clientX,
        time: event.timeStamp,
        speed: held.speed * 0.6 + (distance / elapsed) * 0.4,
      };
      move.current(distance);
    },
    onPointerUp(event) {
      const held = drag.current;
      if (!held || !event.isPrimary) return;
      drag.current = null;
      const stopped = event.timeStamp - held.time > 80; // paused before letting go
      if (stopped || Math.abs(held.speed) < 0.1) onStateChange('idle');
      else glide(Math.max(-MAX_SPEED, Math.min(MAX_SPEED, held.speed)));
    },
    onPointerCancel() {
      if (!drag.current) return;
      drag.current = null;
      onStateChange('idle');
    },
  };
}
