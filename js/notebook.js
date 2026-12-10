// ===== Tab di atas buku: scroll isi halaman ke section =====
(function () {
  const scroller = document.getElementById('scroller');
  const tabs = [...document.querySelectorAll('.tabs a[href^="#"]')];
  const sections = tabs.map(tab => document.querySelector(tab.getAttribute('href')));

  function setActive(index) {
    tabs.forEach((tab, i) => {
      tab.classList.toggle('is-active', i === index);
      if (i === index) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', event => {
      event.preventDefault();
      // section pertama = paling atas halaman (judul ikut terlihat)
      const top = i === 0 ? 0 : sections[i].offsetTop - 16;
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scroller.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
      setActive(i);
    });
  });

  // tab aktif mengikuti posisi scroll
  function update() {
    const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
    let index = 0;
    sections.forEach((section, i) => {
      if (section.offsetTop - scroller.clientHeight / 3 <= scroller.scrollTop) index = i;
    });
    setActive(atBottom ? sections.length - 1 : index);
  }
  scroller.addEventListener('scroll', update, { passive: true });
  update();
})();

// ===== Popup galeri project =====
// Data project ada di js/projects.js. Teks Indonesia di field `id` dipakai saat bahasa ID aktif (js/i18n.js).

(function () {
  const modal = document.getElementById('project-modal');
  const title = document.getElementById('modal-title');
  const category = document.getElementById('modal-category');
  const desc = document.getElementById('modal-desc');
  const github = document.getElementById('modal-github');
  const gallery = document.getElementById('modal-gallery');
  const closeButton = document.getElementById('modal-close');

  let current = null;
  let previousFocus = null;

  function isIndonesian() {
    return document.documentElement.lang === 'id';
  }

  function fill(project) {
    const local = (isIndonesian() && project.id) || {};
    title.textContent = project.title;
    // buang awalan "Project 01 · " supaya nomor tidak bentrok dengan nomor di kartu
    category.textContent = (local.category || project.category).replace(/^Project \d+ · /, '');
    desc.textContent = local.description || project.description;

    github.hidden = !project.github;
    if (project.github) github.href = project.github;

    gallery.replaceChildren(...project.images.map((src, i) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${project.title} screenshot ${i + 1}`;
      img.loading = 'lazy';
      return img;
    }));
  }

  function open(id) {
    const project = projectDetails[id];
    if (!project) return;
    current = project;
    previousFocus = document.activeElement;
    fill(project);
    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  }

  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    current = null;
    document.body.style.overflow = '';
    if (previousFocus) previousFocus.focus();
  }

  // Dipanggil js/i18n.js saat bahasa diganti
  window.refreshOpenModal = () => {
    if (current && !modal.hidden) fill(current);
  };

  document.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => open(button.dataset.project));
  });
  closeButton.addEventListener('click', close);
  modal.addEventListener('click', event => {
    if (event.target === modal) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
})();
