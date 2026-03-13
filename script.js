/* ── NAV SCROLL ── */
const nav = document.getElementById('navbar');
const links = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 40);
  let cur = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (scrollY >= s.offsetTop - 80) cur = s.id;
  });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
});

/* ── REVEAL ON SCROLL ── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('vis'), (e.target.dataset.d || 0) * 1);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.dataset.d = (i % 10) * 55;
  revealObs.observe(el);
});

/* ── TIMELINE REVEAL ── */
const tlObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      const idx = [...document.querySelectorAll('.tl-item')].indexOf(e.target);
      setTimeout(() => e.target.classList.add('vis'), idx * 70);
      tlObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.tl-item').forEach(el => tlObs.observe(el));

/* ── COUNTERS ── */
function countUp(el, target, suffix) {
  let v = 0, step = target / 50;
  const t = setInterval(() => {
    v += step;
    if (v >= target) { v = target; clearInterval(t); }
    el.textContent = Math.round(v) + (suffix || '');
  }, 20);
}

const cntObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const raw = el.dataset.target;
      if (raw) countUp(el, parseFloat(raw), el.dataset.suf || '');
      cntObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => cntObs.observe(el));

/* ── MATERIAL CARDS TOGGLE ── */
function toggleMat(card) {
  const isOpen = card.classList.contains('open');
  document.querySelectorAll('.mat-card.open').forEach(c => c.classList.remove('open'));
  if (!isOpen) card.classList.add('open');
}

/* ── CHAIN STEP HOVER ── */
document.querySelectorAll('.ch-step').forEach(s => {
  s.addEventListener('mouseenter', () => s.style.transform = 'scaleX(1.01)');
  s.addEventListener('mouseleave', () => s.style.transform = '');
});
