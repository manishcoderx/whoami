/* ============================================
   manish_coder — script.js
   ============================================ */

// ── Hero name: letter reveal ──────────────────
const NAME = 'manish_coder';
const nameEl = document.getElementById('hero-name');

// Split into individual <span> elements
NAME.split('').forEach((ch, i) => {
  const span = document.createElement('span');
  span.className = 'char' + (ch === '_' ? ' is-underscore' : '');
  span.textContent = ch;
  // stagger: each letter starts slightly after the previous
  span.style.animationDelay = `${0.4 + i * 0.07}s`;
  nameEl.appendChild(span);
});

// After all letters land, fire a periodic glitch every ~5s
const totalRevealMs = 400 + NAME.length * 70 + 300; // wait for last char + settle
setTimeout(() => {
  function fireGlitch() {
    nameEl.classList.add('glitch-active');
    // animation is 0.12s × 3 iterations = ~360ms
    setTimeout(() => nameEl.classList.remove('glitch-active'), 420);
    // schedule next glitch randomly 4–8s later
    setTimeout(fireGlitch, 4000 + Math.random() * 4000);
  }
  fireGlitch();
}, totalRevealMs);


// ── Typing animation ─────────────────────────
const PHRASES = [
  'status: currently_learning_to_code',
  'mode: curious_always',
  'loop: problem → solution → repeat',
  'process: running...',
];

const typedEl = document.getElementById('typed');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

function type() {
  const phrase = PHRASES[phraseIndex];

  if (!isDeleting) {
    typedEl.textContent = phrase.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === phrase.length) {
      isDeleting = true;
      typingTimeout = setTimeout(type, 2200);
      return;
    }
    typingTimeout = setTimeout(type, 60);
  } else {
    typedEl.textContent = phrase.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % PHRASES.length;
      typingTimeout = setTimeout(type, 400);
      return;
    }
    typingTimeout = setTimeout(type, 30);
  }
}

// start after hero animation delay
setTimeout(type, 1200);


// ── Particle / dot grid background ───────────
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

const GREEN = '#39ff14';
let W, H, dots = [];
const SPACING = 42;
const DOT_R = 1;
const MOUSE_RADIUS = 120;

let mouse = { x: -9999, y: -9999 };

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  buildGrid();
}

function buildGrid() {
  dots = [];
  const cols = Math.ceil(W / SPACING) + 1;
  const rows = Math.ceil(H / SPACING) + 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push({ x: c * SPACING, y: r * SPACING });
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  for (const d of dots) {
    const dx = d.x - mouse.x;
    const dy = d.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const proximity = Math.max(0, 1 - dist / MOUSE_RADIUS);
    const alpha = 0.08 + proximity * 0.7;
    const radius = DOT_R + proximity * 2.5;

    ctx.beginPath();
    ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(57,255,20,${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
window.addEventListener('mouseleave', () => {
  mouse.x = -9999; mouse.y = -9999;
});

resize();
draw();


// ── Nav scroll state ──────────────────────────
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });


// ── Footer year ───────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();
