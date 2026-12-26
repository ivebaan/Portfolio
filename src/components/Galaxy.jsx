import { useEffect, useRef } from 'react';
import { drawSolarSystem } from '../canvas/planets.js';

const PUSH_RADIUS = 130; // px around the mouse where stars move away
const EDGE = 16; // px stars travel past the screen edge before coming back on the other side
const COLORS = ['#ffffff', '#ffffff', '#dfe8ff', '#b9d4ff', '#ffe6c2']; // mostly white, some cool or warm

const random = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Every twelfth star is bright. The rest are mostly small and faint, as in a real night sky.
function makeStars(count) {
  return Array.from({ length: count }, (_, index) => {
    const bright = index % 12 === 0;
    const depth = bright ? random(0.75, 1) : 0.15 + 0.55 * Math.random() ** 2; // nearer stars move more
    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      bright,
      radius: bright ? random(1, 1.5) : 0.4 + depth * 0.7,
      alpha: bright ? 0.9 : 0.25 + depth * 0.7,
      phase: random(0, Math.PI * 2),
      pace: random(900, 2600), // ms; each star twinkles at its own speed
      color: pick(COLORS),
    };
  });
}

const GLOW_SIZE = 64; // px
const GLOW_REACH = 7; // how many times wider than its star a glow is
const glows = new Map();

// A soft halo for bright stars, painted once per color.
function getGlow(color) {
  if (glows.has(color)) return glows.get(color);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = GLOW_SIZE;
  const context = canvas.getContext('2d');
  const half = GLOW_SIZE / 2;
  const halo = context.createRadialGradient(half, half, 0, half, half, half);
  halo.addColorStop(0, `${color}99`);
  halo.addColorStop(0.3, `${color}2e`);
  halo.addColorStop(1, `${color}00`);
  context.fillStyle = halo;
  context.fillRect(0, 0, GLOW_SIZE, GLOW_SIZE);
  glows.set(color, canvas);
  return canvas;
}

const wrap = (value, size) => ((((value + EDGE) % size) + size) % size) - EDGE;

// A starry sky fixed behind the page, with a solar system centered on the element `centerOn`.
// Planets fade as they pass behind the element `keepClear`.
// Stars drift with the mouse and move out of its way. A click sends a shooting star.
export default function Galaxy({ centerOn, keepClear }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = { x: -999, y: -999, driftX: 0, driftY: 0, targetX: 0, targetY: 0 };
    let shooting = [];
    let stars = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    function drawStar({ color, bright }, x, y, radius, alpha) {
      const dx = x - mouse.x;
      const dy = y - mouse.y;
      const away = Math.hypot(dx, dy);
      if (away < PUSH_RADIUS && away > 0) {
        const force = 1 - away / PUSH_RADIUS;
        x += (dx / away) * force * 38;
        y += (dy / away) * force * 38;
        radius *= 1 + force * 0.6;
        alpha += force * 0.4;
      }
      context.globalAlpha = Math.min(1, alpha);
      if (bright) {
        const reach = radius * GLOW_REACH;
        context.drawImage(getGlow(color), x - reach, y - reach, reach * 2, reach * 2);
      }
      context.fillStyle = color;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }

    function drawStars(now) {
      for (const star of stars) {
        const x = star.x * width + mouse.driftX * star.depth;
        const y = star.y * height - scrollY * star.depth * 0.15 + mouse.driftY * star.depth;
        const twinkle = 0.75 + 0.25 * Math.sin(now / star.pace + star.phase);
        drawStar(
          star,
          wrap(x, width + EDGE * 2),
          wrap(y, height + EDGE * 2),
          star.radius,
          star.alpha * twinkle,
        );
      }
    }

    function drawPlanets(now) {
      const box = document.getElementById(centerOn)?.getBoundingClientRect();
      if (!box) return;
      const radius = box.width * 1.18;
      const centerX = box.left + box.width / 2 + mouse.driftX * 0.5;
      const centerY = box.top + box.height / 2 + mouse.driftY * 0.5;
      if (centerY < -radius * 1.2 || centerY > height + radius * 1.2) return;

      const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      glow.addColorStop(0, 'rgba(255, 214, 150, 0.35)');
      glow.addColorStop(0.5, 'rgba(150, 96, 220, 0.14)');
      glow.addColorStop(1, 'rgba(40, 60, 160, 0)');
      context.globalAlpha = 1;
      context.fillStyle = glow;
      context.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

      drawSolarSystem(context, {
        x: centerX,
        y: centerY,
        width: box.width,
        now,
        textBox: document.getElementById(keepClear)?.getBoundingClientRect(),
      });
    }

    function drawShooting(now) {
      shooting = shooting.filter(({ start }) => now - start < 900);
      for (const { x, y, start } of shooting) {
        const age = Math.max(0, (now - start) / 900);
        const headX = x + age * 420;
        const headY = y + age * 190;
        const tail = context.createLinearGradient(headX, headY, headX - 130, headY - 59);
        tail.addColorStop(0, '#fff');
        tail.addColorStop(1, 'rgba(255, 255, 255, 0)');
        context.globalAlpha = 1 - age;
        context.strokeStyle = tail;
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(headX, headY);
        context.lineTo(headX - 130, headY - 59);
        context.stroke();
      }
    }

    function draw(now) {
      mouse.driftX += (mouse.targetX - mouse.driftX) * 0.06;
      mouse.driftY += (mouse.targetY - mouse.driftY) * 0.06;
      context.clearRect(0, 0, width, height);
      drawStars(now);
      drawPlanets(now);
      drawShooting(now);
    }

    function loop(now) {
      draw(now);
      frame = requestAnimationFrame(loop);
    }

    // Moves while the page is visible, or draws one still picture if animations are turned off.
    function start() {
      cancelAnimationFrame(frame);
      if (calm.matches) draw(0);
      else if (!document.hidden) frame = requestAnimationFrame(loop);
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.imageSmoothingQuality = 'high'; // keeps the edges of small planets clean
      const count = width < 760 ? 100 : 230;
      if (stars.length !== count) stars = makeStars(count);
      start();
    }

    function onMove(event) {
      if (event.pointerType !== 'mouse' || calm.matches) return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.targetX = (0.5 - event.clientX / width) * 50;
      mouse.targetY = (0.5 - event.clientY / height) * 50;
    }

    function onLeave() {
      mouse.x = mouse.y = -999;
    }

    function onClick(event) {
      if (!calm.matches) shooting.push({ x: event.clientX, y: event.clientY, start: performance.now() });
    }

    function onScroll() {
      if (calm.matches) draw(0);
    }

    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', onMove);
    addEventListener('click', onClick);
    addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', start);
    calm.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      removeEventListener('click', onClick);
      removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', start);
      calm.removeEventListener('change', start);
    };
  }, [centerOn, keepClear]);

  return <canvas className="galaxy" ref={canvasRef} aria-hidden="true" />;
}
