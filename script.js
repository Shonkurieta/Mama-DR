const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const canvas = document.getElementById('petalCanvas');
const ctx = canvas.getContext('2d');
let W, H, petals = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const colors = [
  'rgba(232,160,176,',
  'rgba(249,200,215,',
  'rgba(240,218,176,',
  'rgba(255,228,235,',
];

class Petal {
  constructor() { this.reset(false); }
  reset(fromTop) {
    this.x      = Math.random() * W;
    this.y      = fromTop ? -20 : Math.random() * H;
    this.r      = Math.random() * 8 + 4;
    this.rx     = Math.random() * 3 + 2;
    this.speed  = Math.random() * 1 + 0.4;
    this.wind   = (Math.random() - 0.5) * 0.5;
    this.rot    = Math.random() * Math.PI * 2;
    this.rotS   = (Math.random() - 0.5) * 0.03;
    this.phase  = Math.random() * Math.PI * 2;
    this.alpha  = Math.random() * 0.45 + 0.3;
    this.color  = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.phase += 0.02;
    this.x += this.wind + Math.sin(this.phase) * 0.4;
    this.y += this.speed;
    this.rot += this.rotS;
    if (this.y > H + 20) this.reset(true);
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, this.rx, this.r, 0, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.alpha + ')';
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 30; i++) petals.push(new Petal());

function loop() {
  ctx.clearRect(0, 0, W, H);
  petals.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(loop);
}
loop();