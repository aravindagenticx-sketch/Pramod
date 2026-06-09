/* app.js — Pramod Muraleedharan Portfolio */

gsap.registerPlugin(ScrollTrigger);

/* ===== CUSTOM CURSOR ===== */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

window.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  gsap.to(cursor, { x: mx, y: my, duration: 0.08, ease: 'none' });
});

(function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.transform = `translate(${fx - 18}px, ${fy - 18}px)`;
  requestAnimationFrame(animateFollower);
})();

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== HERO INTRO ANIMATION ===== */
const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
tl.from('.hero-eyebrow',   { opacity: 0, y: 20, duration: .6, delay: .2 })
  .from('.hero-title .line', { opacity: 0, y: 60, duration: .8, stagger: .15 }, '-=.3')
  .from('.hero-subtitle',  { opacity: 0, y: 20, duration: .6 }, '-=.3')
  .from('.hero-actions',   { opacity: 0, y: 20, duration: .5 }, '-=.2')
  .from('.hero-stats .stat, .hero-stats .stat-divider', { opacity: 0, y: 20, stagger: .1, duration: .5 }, '-=.2')
  .from('.hero-photo-wrap',{ opacity: 0, scale: .85, duration: .9, ease: 'back.out(1.5)' }, '-=.7');

/* ===== COUNTER ANIMATION ===== */
document.querySelectorAll('.stat-num').forEach(el => {
  const target = parseInt(el.dataset.target, 10);
  gsap.to(el, {
    scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    duration: 2, ease: 'power2.out',
    snap: { textContent: 1 },
    textContent: target,
    onUpdate() { el.textContent = Math.round(el.textContent); }
  });
});

/* ===== SCROLL REVEAL ===== */
document.querySelectorAll('[data-anim]').forEach(el => {
  ScrollTrigger.create({
    trigger: el, start: 'top 88%', once: true,
    onEnter() {
      el.classList.add('animated');
    }
  });
});

/* ===== SKILL BAR ANIMATION ===== */
document.querySelectorAll('.bar-fill').forEach(bar => {
  ScrollTrigger.create({
    trigger: bar, start: 'top 90%', once: true,
    onEnter() {
      bar.style.width = bar.dataset.w + '%';
    }
  });
});

/* ===== PARALLAX ON BLOBS ===== */
window.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - .5) * 30;
  const y = (e.clientY / window.innerHeight - .5) * 30;
  gsap.to('.blob-1', { x: x * .8, y: y * .8, duration: 2, ease: 'power1.out' });
  gsap.to('.blob-2', { x: -x * .5, y: -y * .5, duration: 2, ease: 'power1.out' });
  gsap.to('.blob-3', { x: x * 1.2, y: y * .6, duration: 2, ease: 'power1.out' });
});

/* ===== MAGNETIC HOVER (buttons & nav links) ===== */
document.querySelectorAll('.btn, .nav-links a, .badge-pill').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) * .25;
    const dy = (e.clientY - cy) * .25;
    gsap.to(el, { x: dx, y: dy, duration: .25, ease: 'power2.out' });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(el, { x: 0, y: 0, duration: .5, ease: 'elastic.out(1,.4)' });
  });
});

/* ===== PHOTO PARALLAX ===== */
const heroPhoto = document.getElementById('heroPhoto');
if (heroPhoto) {
  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - .5) * 14;
    const y = (e.clientY / window.innerHeight - .5) * 10;
    gsap.to(heroPhoto, { rotateY: x, rotateX: -y, duration: .6, ease: 'power1.out', transformPerspective: 800 });
  });
  window.addEventListener('mouseleave', () => {
    gsap.to(heroPhoto, { rotateY: 0, rotateX: 0, duration: .8 });
  });
}

/* ===== STAGGERED SECTION CARDS ===== */
['about-grid', 'cred-grid', 'skills-grid', 'contact-grid'].forEach(cls => {
  const container = document.querySelector('.' + cls);
  if (!container) return;
  ScrollTrigger.create({
    trigger: container, start: 'top 82%', once: true,
    onEnter() {
      gsap.from(container.children, {
        opacity: 0, y: 40, stagger: .12, duration: .7, ease: 'power3.out'
      });
    }
  });
});

/* ===== TIMELINE STAGGER ===== */
ScrollTrigger.create({
  trigger: '.timeline', start: 'top 80%', once: true,
  onEnter() {
    gsap.from('.timeline-item', {
      opacity: 0, x: -40, stagger: .18, duration: .7, ease: 'power3.out'
    });
  }
});

/* ===== HAMBURGER (mobile nav) ===== */
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  const cta = document.querySelector('.nav-cta');
  if (links.style.display === 'flex') {
    links.style.display = 'none';
    if (cta) cta.style.display = 'none';
  } else {
    links.style.display = 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '70px';
    links.style.left = '0'; links.style.right = '0';
    links.style.background = 'rgba(5,8,18,.97)';
    links.style.padding = '20px';
    links.style.gap = '16px';
    links.style.borderBottom = '1px solid rgba(255,255,255,.08)';
    if (cta) { cta.style.display = 'inline-block'; }
  }
});

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.createElement('div');
progressBar.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#ff6b35,#f7c59f);z-index:9999;width:0;transition:width .1s';
document.body.appendChild(progressBar);
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = pct + '%';
});

/* ===== ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--accent)' : '';
  });
});
