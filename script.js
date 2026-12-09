'use strict';

/* تفعيل حركات الظهور فقط عند عمل JS (لو فشل السكربت يبقى المحتوى ظاهراً) */
document.body.classList.add('js-anim');

/* رابط تيك توك الرسمي بدون متتبعات */
const TIKTOK_PROFILE_URL = 'https://www.tiktok.com/@abo2omer';
document.querySelectorAll('[data-tiktok]').forEach((link) => {
  link.href = TIKTOK_PROFILE_URL;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

/* ─────────────────────────────────────────────
   1. PAGE LOADER (سريع + شبكة أمان CSS في styles.css)
───────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 400);
});

/* ─────────────────────────────────────────────
   2. CUSTOM CURSOR (desktop only)
───────────────────────────────────────────── */
if (window.innerWidth > 1024) {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (dot && ring) {
    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    });
    /* Smooth ring follow */
    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();
    /* Magnetic grow on hover */
    const hoverTargets = document.querySelectorAll('a, button, .gallery-item, .service-card, .why-card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });
  }
}

/* ─────────────────────────────────────────────
   3. STICKY HEADER
───────────────────────────────────────────── */
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* Active nav link highlight */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}, { passive: true });

/* ─────────────────────────────────────────────
   4. HERO PARALLAX
───────────────────────────────────────────── */
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.4;
    heroBg.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
}

/* ─────────────────────────────────────────────
   5. FLOATING PARTICLES
───────────────────────────────────────────── */
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 12;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top:  ${Math.random() * 100}%;
      width:  ${4 + Math.random() * 6}px;
      height: ${4 + Math.random() * 6}px;
      animation-duration:  ${6 + Math.random() * 10}s;
      animation-delay:    -${Math.random() * 10}s;
      opacity: ${0.2 + Math.random() * 0.5};
    `;
    container.appendChild(p);
  }
})();

/* ─────────────────────────────────────────────
   6. SCROLL REVEAL (IntersectionObserver + بديل آمن)
───────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

/* ─────────────────────────────────────────────
   7. MOBILE NAV TOGGLE
───────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
if (hamburger && mobileNav) hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
function closeMobileNav() {
  if (!mobileNav || !hamburger) return;
  mobileNav.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
window.closeMobileNav = closeMobileNav;

/* Close on Escape */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileNav();
    closeLightbox();
  }
});

/* ─────────────────────────────────────────────
   8. LIGHTBOX
───────────────────────────────────────────── */
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(figureEl) {
  if (!lightbox || !lightboxImg) return;
  const img = figureEl.querySelector('img');
  if (!img) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (lightboxClose) lightboxClose.focus();
}
function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
window.openLightbox  = openLightbox;
window.closeLightbox = closeLightbox;

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* Keyboard trigger for gallery items */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(item);
    }
  });
});

/* ─────────────────────────────────────────────
   9. SMOOTH SCROLL FOR ANCHOR LINKS
───────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ─────────────────────────────────────────────
   10. SCROLL INDICATOR (نقر + لوحة مفاتيح)
───────────────────────────────────────────── */
const scrollIndicator = document.getElementById('scrollIndicator');
if (scrollIndicator) {
  const goDown = () => {
    const about = document.getElementById('about');
    if (about) about.scrollIntoView({ behavior: 'smooth' });
  };
  scrollIndicator.addEventListener('click', goDown);
  scrollIndicator.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goDown();
    }
  });
}

/* ─────────────────────────────────────────────
   11. سنة الحقوق تلقائياً
───────────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();