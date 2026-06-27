/* Zubiya Surprise - Premium Romantic UI */
(function() {
'use strict';

// LOADER
const loader = document.getElementById('loader');
const loaderPercent = document.querySelector('.loader-percentage');
let loadProgress = 0;
function updateLoader() {
  if (loadProgress < 100) {
    loadProgress += Math.floor(Math.random() * 8) + 2;
    if (loadProgress > 100) loadProgress = 100;
    loaderPercent.textContent = loadProgress + '%';
    if (loadProgress < 100) {
      setTimeout(updateLoader, 100 + Math.random() * 200);
    } else {
      setTimeout(() => {
        loader.classList.remove('active');
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        initAurora();
        initStars();
        initQuotes();
        startTypewriter();
        startLoveCounter();
        initGallery();
        initGift();
        initButterflies();
        initShootingStars();
        startPetalRain();
        initMusic();
      }, 600);
    }
  }
}
document.body.style.overflow = 'hidden';
setTimeout(updateLoader, 500);

// AURORA
function initAurora() {
  const canvas = document.getElementById('aurora-canvas');
  const ctx = canvas.getContext('2d');
  let w, h;
  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  const waves = [
    { y: 0.3, amp: 60, speed: 0.0005, color: 'rgba(214,51,132,0.08)', freq: 0.003 },
    { y: 0.5, amp: 80, speed: 0.0007, color: 'rgba(255,107,157,0.06)', freq: 0.002 },
    { y: 0.7, amp: 50, speed: 0.0004, color: 'rgba(255,64,129,0.05)', freq: 0.004 },
  ];
  function draw(time) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, w, h);
    waves.forEach(wave => {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 3) {
        const y = h * wave.y + Math.sin(x * wave.freq + time * wave.speed) * wave.amp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = wave.color;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

// STARS
function initStars() {
  const container = document.getElementById('stars-container');
  const count = window.innerWidth < 768 ? 60 : 120;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--dur', (2 + Math.random() * 4) + 's');
    star.style.setProperty('--op', (0.3 + Math.random() * 0.7));
    star.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(star);
  }
}

// MOUSE GLOW
const mouseGlow = document.getElementById('mouse-glow');
document.addEventListener('mousemove', (e) => {
  mouseGlow.style.left = e.clientX + 'px';
  mouseGlow.style.top = e.clientY + 'px';
});

// FLOATING HEARTS
function spawnHeart() {
  const container = document.getElementById('hearts-container');
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = ['❤️','💖','💕','💗','💓','💘'][Math.floor(Math.random() * 6)];
  heart.style.left = Math.random() * 90 + '%';
  heart.style.setProperty('--size', (1 + Math.random() * 2.5) + 'rem');
  heart.style.setProperty('--dur', (8 + Math.random() * 10) + 's');
  container.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
}
setInterval(spawnHeart, 1200);

// PETAL RAIN
function startPetalRain() {
  const container = document.getElementById('petals-container');
  setInterval(() => {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.setProperty('--w', (8 + Math.random() * 16) + 'px');
    petal.style.setProperty('--h', (12 + Math.random() * 18) + 'px');
    petal.style.setProperty('--dur', (5 + Math.random() * 8) + 's');
    petal.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
    petal.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
    container.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove());
  }, 400);
}

// SHOOTING STARS
function initShootingStars() {
  const container = document.getElementById('shooting-stars-container');
  setInterval(() => {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.left = Math.random() * 80 + '%';
    star.style.top = Math.random() * 40 + '%';
    star.style.setProperty('--dur', (2 + Math.random() * 3) + 's');
    container.appendChild(star);
    star.addEventListener('animationend', () => star.remove());
  }, 4000);
}

// BUTTERFLIES
function initButterflies() {
  const container = document.getElementById('butterflies-container');
  const chars = ['🦋','🧚‍♀️','🦋','🧚','🦋','🧚‍♂️'];
  setInterval(() => {
    const b = document.createElement('div');
    b.className = 'butterfly';
    b.textContent = chars[Math.floor(Math.random() * chars.length)];
    b.style.left = Math.random() * 90 + '%';
    b.style.top = Math.random() * 80 + '%';
    b.style.setProperty('--dur', (6 + Math.random() * 8) + 's');
    container.appendChild(b);
    setTimeout(() => b.remove(), 14000);
  }, 3000);
}

// QUOTES
function initQuotes() {
  const container = document.getElementById('quotes-container');
  const quotes = [
    'You are my today and all of my tomorrows, Zubiya',
    'Every love story is beautiful, but ours is my favorite',
    'I love you more than yesterday, but less than tomorrow',
    'You had me at hello, Zubiya',
    'My heart is and always will be yours, Zubiya',
    'If I know what love is, it is because of you, Zubiya',
    'To the world you may be one person, but to me you are the world',
    'I would rather spend one lifetime with you, than face all the ages of this world alone',
    'You are the finest, loveliest, tenderest, and most beautiful person I have ever known',
    'My love for you has no depths, its boundaries are ever-extending',
  ];
  function spawn() {
    const q = document.createElement('div');
    q.className = 'floating-quote';
    q.textContent = quotes[Math.floor(Math.random() * quotes.length)];
    q.style.left = Math.random() * 70 + '%';
    q.style.top = Math.random() * 80 + '%';
    q.style.setProperty('--size', (1 + Math.random() * 1.5) + 'rem');
    q.style.setProperty('--dur', (12 + Math.random() * 10) + 's');
    q.style.setProperty('--rot', (Math.random() * 20 - 10) + 'deg');
    q.style.setProperty('--tx', (Math.random() * 200 - 100) + 'px');
    q.style.setProperty('--ty', (Math.random() * 200 - 100) + 'px');
    container.appendChild(q);
    q.addEventListener('animationend', () => q.remove());
  }
  setInterval(spawn, 8000);
  for (let i = 0; i < 3; i++) setTimeout(spawn, i * 2000);
}

// TYPEWRITER
function startTypewriter() {
  const el = document.getElementById('typewriter');
  const phrases = ["My dearest Zubiya,","You are my everything","My heart belongs to you forever","I love you endlessly, Zubiya","Forever and always ❤️"];
  let idx = 0, ci = 0, del = false;
  function type() {
    const current = phrases[idx];
    if (!del) {
      el.textContent = current.substring(0, ci + 1);
      ci++;
      if (ci === current.length) { del = true; setTimeout(type, 2000); return; }
      setTimeout(type, 80 + Math.random() * 60);
    } else {
      el.textContent = current.substring(0, ci - 1);
      ci--;
      if (ci === 0) { del = false; idx = (idx + 1) % phrases.length; setTimeout(type, 500); return; }
      setTimeout(type, 40);
    }
  }
  type();
}

// LOVE COUNTER
function startLoveCounter() {
  const startDate = new Date('2024-01-01T00:00:00');
  function update() {
    const now = new Date();
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) { const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0); days += prevMonth.getDate(); months--; }
    if (months < 0) { months += 12; years--; }
    if (years < 0) years = 0;
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
  }
  update();
  setInterval(update, 1000);
}

// GALLERY / LIGHTBOX
function initGallery() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  const polaroids = document.querySelectorAll('.polaroid');
  let currentIdx = 0;
  const srcs = Array.from(polaroids).map(p => p.dataset.src);
  const alts = Array.from(polaroids).map(p => p.dataset.alt);
  function open(idx) { currentIdx = idx; lightboxImg.src = srcs[idx]; lightboxCaption.textContent = alts[idx]; lightbox.classList.add('active'); document.body.style.overflow = 'hidden'; }
  function close() { lightbox.classList.remove('active'); document.body.style.overflow = 'auto'; }
  function next() { open((currentIdx + 1) % srcs.length); }
  function prev() { open((currentIdx - 1 + srcs.length) % srcs.length); }
  polaroids.forEach((p, i) => p.addEventListener('click', () => open(i)));
  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prev(); });
  nextBtn.addEventListener('click', (e) => { e.stopPropagation(); next(); });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
}

// ENVELOPE / LETTER
const envelope = document.querySelector('.envelope');
const letterContent = document.querySelector('.letter-content');
if (envelope) {
  envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');
    setTimeout(() => letterContent.classList.toggle('open'), 400);
  });
}

// GIFT BOX
function initGift() {
  const giftBox = document.getElementById('gift-box');
  const giftSurprise = document.querySelector('.gift-surprise');
  if (!giftBox || !giftSurprise) return;
  giftBox.addEventListener('click', () => {
    giftBox.classList.add('open');
    setTimeout(() => {
      giftSurprise.classList.remove('hidden');
      giftBox.style.display = 'none';
      launchConfetti();
      launchFireworks(30);
      spawnHeartsBurst();
    }, 800);
  });
}

// MUSIC PLAYER
function initMusic() {
  const audio = document.getElementById('bg-music');
  const toggle = document.getElementById('music-toggle');
  const playIcon = toggle.querySelector('.icon-play');
  const pauseIcon = toggle.querySelector('.icon-pause');
  const volumeSlider = document.getElementById('volume-slider');
  const volumeIcon = document.getElementById('volume-icon');
  audio.volume = volumeSlider.value / 100;
  toggle.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => {});
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'block';
    } else {
      audio.pause();
      playIcon.style.display = 'block';
      pauseIcon.style.display = 'none';
    }
  });
  volumeSlider.addEventListener('input', () => {
    const v = volumeSlider.value;
    audio.volume = v / 100;
    volumeIcon.textContent = v == 0 ? '🔇' : v < 40 ? '🔉' : '🔊';
  });
}

// FIREWORKS
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas.getContext('2d');
let fwParticles = [];
function resizeFw() { fwCanvas.width = window.innerWidth; fwCanvas.height = window.innerHeight; }
resizeFw();
window.addEventListener('resize', resizeFw);

function launchFireworks(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const x = Math.random() * fwCanvas.width * 0.6 + fwCanvas.width * 0.2;
      const y = Math.random() * fwCanvas.height * 0.5 + fwCanvas.height * 0.1;
      const colors = ['#ff6b9d','#ff4081','#ffd700','#ff9ec4','#d63384','#ff80ab','#fff','#ffc1e3'];
      for (let j = 0; j < 60; j++) {
        const angle = (Math.PI * 2 / 60) * j;
        const speed = 1 + Math.random() * 3;
        fwParticles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, decay: 0.01 + Math.random() * 0.02, color: colors[Math.floor(Math.random() * colors.length)], size: 1.5 + Math.random() * 2 });
      }
    }, i * 300);
  }
}
setInterval(() => launchFireworks(1), 8000);

function drawFireworks() {
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  fwParticles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= p.decay;
    if (p.life <= 0) { fwParticles.splice(i, 1); return; }
    fwCtx.globalAlpha = p.life;
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fill();
  });
  fwCtx.globalAlpha = 1;
  requestAnimationFrame(drawFireworks);
}
drawFireworks();

// CONFETTI
const cCanvas = document.getElementById('confetti-canvas');
const cCtx = cCanvas.getContext('2d');
let confetti = [];
function resizeC() { cCanvas.width = window.innerWidth; cCanvas.height = window.innerHeight; }
resizeC();
window.addEventListener('resize', resizeC);

function launchConfetti() {
  for (let i = 0; i < 150; i++) {
    confetti.push({ x: Math.random() * cCanvas.width, y: -20 - Math.random() * 300, w: 6 + Math.random() * 6, h: 10 + Math.random() * 8, color: ['#ff6b9d','#ffd700','#ff4081','#d63384','#fff','#ffc1e3','#ff9ec4'][Math.floor(Math.random()*7)], vy: 1 + Math.random() * 3, vx: Math.random() * 2 - 1, rot: Math.random() * 360, rotV: Math.random() * 6 - 3 });
  }
}

function drawConfetti() {
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  confetti.forEach((c, i) => {
    c.y += c.vy; c.x += c.vx; c.rot += c.rotV;
    if (c.y > cCanvas.height + 20) { confetti.splice(i, 1); return; }
    cCtx.save();
    cCtx.translate(c.x, c.y);
    cCtx.rotate((c.rot * Math.PI) / 180);
    cCtx.fillStyle = c.color;
    cCtx.globalAlpha = 0.9;
    cCtx.fillRect(-c.w/2, -c.h/2, c.w, c.h);
    cCtx.restore();
  });
  cCtx.globalAlpha = 1;
  requestAnimationFrame(drawConfetti);
}
drawConfetti();

function spawnHeartsBurst() {
  for (let i = 0; i < 25; i++) {
    setTimeout(spawnHeart, i * 80);
  }
}

// SCROLL OBSERVER
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});
document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));

})();

