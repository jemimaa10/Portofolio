// ===== Interaksi halaman: loader, teks role, navbar, animasi scroll (GSAP) =====
document.documentElement.classList.add('js');

document.body.classList.add('loaded');

// ---- Teks role di landing bergantian ----
const roles = [
  ['Software', 'Engineer'],
  ['Full-Stack', 'Developer'],
  ['Mobile', 'Developer']
];
const roleEls = [document.getElementById('role-1'), document.getElementById('role-2')];
let roleIndex = 0;
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleEls.forEach((el, i) => {
      // baris kedua ganti sedikit belakangan, biar terasa berurutan
      setTimeout(() => {
        el.classList.add('swap');
        setTimeout(() => {
          el.textContent = roles[roleIndex][i];
          el.classList.remove('swap');
        }, 400);
      }, i * 150);
    });
  }, 3200);
}

// ---- Navbar: latar muncul setelah scroll ----
const nav = document.querySelector('.nav');
function updateNav() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ---- Ikon tech stack (devicon / Font Awesome) ----
document.querySelectorAll('#tech-grid li').forEach(item => {
  if (item.dataset.icon) {
    const img = document.createElement('img');
    img.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${item.dataset.icon}.svg`;
    img.alt = '';
    img.loading = 'lazy';
    item.prepend(img);
  } else if (item.dataset.fa) {
    const icon = document.createElement('i');
    icon.className = item.dataset.fa;
    icon.setAttribute('aria-hidden', 'true');
    item.prepend(icon);
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Popup project + animasi smoke (js/portfolio.js)
if (typeof initPortfolio === 'function') initPortfolio();

// ---- Animasi scroll ----
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  // HP: address bar muncul/hilang saat scroll mengubah tinggi layar, jangan hitung ulang semua trigger
  ScrollTrigger.config({ ignoreMobileResize: true });

  // My Work: scroll ke bawah = kartu project bergeser ke samping
  const track = document.querySelector('.work-flex');
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: '#work',
      start: 'top top',
      end: () => '+=' + distance(),
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true
    }
  });

  // Elemen muncul dari bawah saat masuk layar
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  gsap.from('.tech-grid li', {
    opacity: 0,
    y: 24,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.025,
    clearProps: 'transform',
    scrollTrigger: { trigger: '.tech-grid', start: 'top 85%', once: true }
  });

  // Garis timeline karier terisi mengikuti scroll
  gsap.fromTo('.career-timeline', { scaleY: 0 }, {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: { trigger: '.career-info', start: 'top 70%', end: 'bottom 60%', scrub: true }
  });

  // Link navbar aktif sesuai section yang sedang dilihat
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: self => link.classList.toggle('active', self.isActive)
    });
  });

  // Gambar selesai dimuat = tinggi halaman berubah, hitung ulang posisi trigger
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
