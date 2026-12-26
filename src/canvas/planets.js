// The solar system drawn on the background canvas.
// `orbit` and `size` are measured in photo widths from the photo's centre; `seconds` is the time per lap.
const PLANETS = [
  { name: 'Mercury', orbit: 0.65, size: 0.013, seconds: 38, start: 3.6, colors: ['#b9aea3', '#8f857c'], spots: '#6f675f' },
  { name: 'Venus', orbit: 0.72, size: 0.023, seconds: 56, start: 0.6, colors: ['#f3d9a0', '#e3b871', '#f0cf8f'] },
  { name: 'Earth', orbit: 0.8, size: 0.026, seconds: 74, start: 2.3, colors: ['#2f7fd6', '#2a6fc4'], spots: '#4fae6a', glow: '#7cc4ff' },
  { name: 'Mars', orbit: 0.88, size: 0.018, seconds: 96, start: 5.2, colors: ['#d9693f', '#c2552f'], spots: '#97402a' },
  { name: 'Jupiter', orbit: 0.98, size: 0.06, seconds: 130, start: 4.1, colors: ['#e9cfa8', '#c08a5c', '#f0dfc2', '#b97c52', '#e6c79c', '#cf9f70'] },
  { name: 'Saturn', orbit: 1.08, size: 0.045, seconds: 165, start: 1.5, colors: ['#ecd9a4', '#d8bd80', '#f2e3b8', '#cfb072'], ring: '#e2cc97' },
  { name: 'Uranus', orbit: 1.16, size: 0.034, seconds: 200, start: 2.95, colors: ['#a6e6ea', '#8ad6df', '#b8eef0'], glow: '#a6e6ea' },
  { name: 'Neptune', orbit: 1.24, size: 0.032, seconds: 240, start: 5.9, colors: ['#4a6cf0', '#3a57d6', '#5b7ff5'], glow: '#6f8cff' },
];

const FLATTEN = 0.86; // 1 makes round orbits
const LEAN = -0.35; // radians the orbits lean
const RING_TILT = 0.32;
const TEXTURE = 256; // px
const textures = new Map();

// Paints a flat, round surface once; light and shadow are added on every frame.
function getTexture({ name, colors, spots }) {
  if (textures.has(name)) return textures.get(name);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = TEXTURE;
  const context = canvas.getContext('2d');
  context.arc(TEXTURE / 2, TEXTURE / 2, TEXTURE / 2 - 1, 0, Math.PI * 2);
  context.clip();

  const bands = context.createLinearGradient(0, 0, 0, TEXTURE);
  const count = colors.length * 2;
  for (let i = 0; i <= count; i += 1) bands.addColorStop(i / count, colors[i % colors.length]);
  context.fillStyle = bands;
  context.fillRect(0, 0, TEXTURE, TEXTURE);

  if (spots) {
    context.fillStyle = spots;
    for (let i = 0; i < 16; i += 1) {
      const x = ((i * 0.618) % 1) * TEXTURE;
      const y = ((i * 0.381 + 0.1) % 1) * TEXTURE;
      context.beginPath();
      context.ellipse(x, y, 14 + (i % 4) * 9, 9 + (i % 3) * 7, i, 0, Math.PI * 2);
      context.fill();
    }
  }
  textures.set(name, canvas);
  return canvas;
}

function drawRing(context, x, y, radius, color, from) {
  context.strokeStyle = color;
  for (const [distance, thickness] of [[1.5, 0.22], [1.85, 0.3]]) {
    context.lineWidth = radius * thickness;
    context.beginPath();
    context.ellipse(x, y, radius * distance, radius * distance * RING_TILT, LEAN, from, from + Math.PI);
    context.stroke();
  }
}

// `light` is the direction of the sun, in radians.
function drawPlanet(context, planet, x, y, radius, light, alpha) {
  context.globalAlpha = alpha;
  if (planet.glow) {
    const glow = context.createRadialGradient(x, y, radius * 0.9, x, y, radius * 1.5);
    glow.addColorStop(0, `${planet.glow}66`);
    glow.addColorStop(1, `${planet.glow}00`);
    context.fillStyle = glow;
    context.beginPath();
    context.arc(x, y, radius * 1.5, 0, Math.PI * 2);
    context.fill();
  }
  if (planet.ring) drawRing(context, x, y, radius, planet.ring, Math.PI);

  context.drawImage(getTexture(planet), x - radius, y - radius, radius * 2, radius * 2);
  const litX = x + Math.cos(light) * radius * 0.6;
  const litY = y + Math.sin(light) * radius * 0.6;
  const shade = context.createRadialGradient(litX, litY, 0, litX, litY, radius * 1.5);
  shade.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
  shade.addColorStop(0.3, 'rgba(8, 9, 28, 0)');
  shade.addColorStop(1, 'rgba(8, 9, 28, 0.92)');
  context.fillStyle = shade;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();

  if (planet.ring) drawRing(context, x, y, radius, planet.ring, 0);
}

// Fades a planet as it nears the text in `box`, so the words stay readable.
function fadeNear(box, x, y, radius) {
  if (!box) return 1;
  const dx = Math.max(box.left - x, 0, x - box.right);
  const dy = Math.max(box.top - y, 0, y - box.bottom);
  const gap = Math.hypot(dx, dy) - radius;
  return 0.2 + 0.8 * Math.max(0, Math.min(1, gap / 50));
}

// Planets circling the point `x`, `y`, where a photo of the given width stands in for the sun.
export function drawSolarSystem(context, { x, y, width, now, textBox }) {
  const cos = Math.cos(LEAN);
  const sin = Math.sin(LEAN);

  context.strokeStyle = '#c3c8ff';
  context.lineWidth = 1;
  context.globalAlpha = 0.1;
  for (const { orbit } of PLANETS) {
    context.beginPath();
    context.ellipse(x, y, orbit * width, orbit * width * FLATTEN, LEAN, 0, Math.PI * 2);
    context.stroke();
  }

  for (const planet of PLANETS) {
    const angle = planet.start + (now / 1000 / planet.seconds) * Math.PI * 2;
    const flatX = Math.cos(angle) * planet.orbit * width;
    const flatY = Math.sin(angle) * planet.orbit * width * FLATTEN;
    const planetX = x + flatX * cos - flatY * sin;
    const planetY = y + flatX * sin + flatY * cos;
    const radius = Math.max(3, planet.size * width);
    const light = Math.atan2(y - planetY, x - planetX);
    drawPlanet(context, planet, planetX, planetY, radius, light, fadeNear(textBox, planetX, planetY, radius));
  }
}
