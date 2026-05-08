document.addEventListener('DOMContentLoaded', function () {

  /* ── NAVIGATION ── */
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:98;opacity:0;pointer-events:none;transition:opacity 0.4s';
  document.body.appendChild(overlay);

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      overlay.style.opacity = open ? '1' : '0';
      overlay.style.pointerEvents = open ? 'auto' : 'none';
    });
    overlay.addEventListener('click', () => {
      navLinks.classList.remove('open');
      overlay.style.opacity = '0';
      overlay.style.pointerEvents = 'none';
    });
  }

  // Active link highlight
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ── SCROLL ANIMATIONS ── */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-up, .fade-in').forEach(el => io.observe(el));

  /* ── COUNTER ── */
  const counterIo = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); counterIo.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach(el => counterIo.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const dur = 2200;
    const start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.floor(ease * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = prefix + target + suffix;
    })(start);
  }

  /* ── TESTIMONIALS SLIDER ── */
  const track = document.querySelector('.testimonials-track');
  const dots  = document.querySelectorAll('.testimonials-dot');
  let cur = 0, timer;

  function goTo(i) {
    cur = i;
    if (track) track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === cur));
  }

  function next() { goTo((cur + 1) % dots.length); }

  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); restart(); }));

  function restart() { clearInterval(timer); timer = setInterval(next, 5500); }
  if (track && dots.length) { goTo(0); restart(); }

  /* ── MARQUEE CLONE ── */
  const mq = document.querySelector('.marquee-track');
  if (mq) mq.innerHTML += mq.innerHTML;

  /* ── CONTACT FORM ── */
  const form = document.querySelector('.contact-form-element');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const success = document.querySelector('.form-success');
      const orig = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = orig;
        btn.disabled = false;
        form.reset();
        if (success) { success.style.display = 'block'; setTimeout(() => success.style.display = 'none', 4000); }
      }, 1600);
    });
  }

  /* ── SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
  });

  /* ── PARALLAX HERO ── */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      heroBg.style.transform = `translateY(${window.scrollY * 0.35}px)`;
    }, { passive: true });
  }

});
