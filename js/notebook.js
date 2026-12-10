// ===== Buku catatan: tab, inventory project, panel detail, popup galeri =====
// Data project ada di js/projects.js. Teks Indonesia di field `id` dipakai saat bahasa ID aktif (js/i18n.js).

const PROJECT_ORDER = ['proj-6', 'proj-7', 'proj-1', 'proj-2', 'proj-3', 'proj-4', 'proj-5', 'proj-8'];
const GRID = 4; // inventory 4 x 4

const UI_TEXT = {
  en: { open: 'Open:', gallery: 'Gallery', visit: 'Site', live: 'live' },
  id: { open: 'Buka:', gallery: 'Galeri', visit: 'Situs', live: 'live' }
};

function isIndonesian() {
  return document.documentElement.lang === 'id';
}

function ui(key) {
  return UI_TEXT[isIndonesian() ? 'id' : 'en'][key];
}

// teks project sesuai bahasa; buang awalan "Project 01 · " dari kategori
function localized(project) {
  const local = (isIndonesian() && project.id) || {};
  return {
    category: (local.category || project.category).replace(/^Project \d+ · /, ''),
    summary: local.summary || project.summary,
    description: local.description || project.description
  };
}

// ---- Tab di atas buku: scroll isi halaman ke section ----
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
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scroller.scrollTo({ top: sections[i].offsetTop, behavior: smooth ? 'smooth' : 'auto' });
      setActive(i);
    });
  });

  // tab aktif mengikuti posisi scroll
  function update() {
    const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
    let index = 0;
    sections.forEach((section, i) => {
      if (section.offsetTop - scroller.clientHeight / 2 <= scroller.scrollTop) index = i;
    });
    setActive(atBottom ? sections.length - 1 : index);
  }
  scroller.addEventListener('scroll', update, { passive: true });
  update();
})();

// ---- Garis grid inventory, dibuat sedikit miring supaya terlihat digambar tangan ----
(function drawInventoryLines() {
  const svg = document.getElementById('inventory-lines');
  const size = 400;
  const step = size / GRID;
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280 - 0.5;
  };

  let paths = '';
  for (let i = 0; i <= GRID; i++) {
    const p = i * step;
    // garis vertikal & horizontal, sedikit lewat dari ujung grid
    const lines = [
      [p + rand() * 4, -10 + rand() * 6, p + rand() * 5, size + 10 + rand() * 6],
      [-10 + rand() * 6, p + rand() * 4, size + 10 + rand() * 6, p + rand() * 5]
    ];
    lines.forEach(([x1, y1, x2, y2]) => {
      const mx = (x1 + x2) / 2 + rand() * 4;
      const my = (y1 + y2) / 2 + rand() * 4;
      paths += `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" stroke-width="3.2"/>`;
      // goresan kedua yang tipis, biar seperti dua kali digores
      paths += `<path d="M${x1 + 1.5} ${y1 + 3} Q${mx + 1.2} ${my - 1} ${x2 - 1} ${y2 - 3}" stroke-width="1.2" opacity="0.7"/>`;
    });
  }
  svg.innerHTML = `<g fill="none" stroke="#2b2420" stroke-linecap="round">${paths}</g>`;
})();

// ---- Inventory + panel detail ----
(function () {
  const inventory = document.getElementById('inventory');
  const art = document.getElementById('detail-art');
  const artImg = document.getElementById('detail-img');
  const title = document.getElementById('detail-title');
  const cat = document.getElementById('detail-cat');
  const text = document.getElementById('detail-text');
  const actions = document.getElementById('detail-actions');
  const narrow = window.matchMedia('(max-width: 720px)');
  const canHover = window.matchMedia('(hover: hover)');

  let selectedId = PROJECT_ORDER[0];
  const cells = new Map();

  for (let i = 0; i < GRID * GRID; i++) {
    const id = PROJECT_ORDER[i];
    const project = id && projectDetails[id];
    if (!project) {
      inventory.appendChild(Object.assign(document.createElement('div'), { className: 'cell' }));
      continue;
    }

    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cell';
    cell.setAttribute('aria-label', project.title);

    const img = document.createElement('img');
    img.src = project.thumb || project.images[0];
    img.alt = '';
    img.loading = 'lazy';
    img.style.transform = `rotate(${(i % 3 - 1) * 2}deg)`;
    cell.appendChild(img);

    const num = document.createElement('span');
    num.className = 'cell-num';
    num.textContent = String(i + 1).padStart(2, '0');
    cell.appendChild(num);

    if (project.site) {
      const tag = document.createElement('span');
      tag.className = 'cell-tag';
      tag.dataset.ui = 'live';
      cell.appendChild(tag);
    }

    cell.addEventListener('click', () => {
      select(id);
      // di HP panel detail ada di atas grid, scroll ke sana
      if (narrow.matches) art.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    cell.addEventListener('mouseenter', () => { if (canHover.matches) select(id); });
    cell.addEventListener('focus', () => select(id));

    cells.set(id, cell);
    inventory.appendChild(cell);
  }

  function actionButton(label, icon, attrs) {
    const el = document.createElement(attrs.href ? 'a' : 'button');
    el.className = 'action';
    Object.assign(el, attrs);
    if (!attrs.href) el.type = 'button';
    el.innerHTML = `<span class="action-label"><i class="${icon}" aria-hidden="true"></i>${label}</span>`;
    return el;
  }

  function render() {
    const project = projectDetails[selectedId];
    const t = localized(project);

    cells.forEach((cell, id) => {
      cell.classList.toggle('is-selected', id === selectedId);
      cell.setAttribute('aria-pressed', String(id === selectedId));
    });
    inventory.querySelectorAll('[data-ui]').forEach(el => { el.textContent = ui(el.dataset.ui); });

    artImg.src = project.thumb || project.images[0];
    artImg.alt = project.title;
    art.setAttribute('aria-label', `${ui('gallery')}: ${project.title}`);
    title.textContent = project.title;
    cat.textContent = t.category;
    text.textContent = t.summary;

    actions.replaceChildren(Object.assign(document.createElement('span'), { textContent: ui('open') }));
    const gallery = actionButton(ui('gallery'), 'fas fa-images', {});
    gallery.addEventListener('click', () => openGallery(selectedId));
    actions.appendChild(gallery);
    if (project.site) {
      actions.appendChild(actionButton(ui('visit'), 'fas fa-arrow-up-right-from-square', { href: project.site, target: '_blank', rel: 'noopener' }));
    }
    if (project.github) {
      actions.appendChild(actionButton('GitHub', 'fab fa-github', { href: project.github, target: '_blank', rel: 'noopener' }));
    }
  }

  function select(id) {
    if (id === selectedId && title.textContent) return;
    selectedId = id;
    render();
  }

  art.addEventListener('click', () => openGallery(selectedId));

  window.renderProjectDetail = render;
  render();
})();

// ---- Popup galeri ----
const modalState = { current: null, previousFocus: null };

function openGallery(id) {
  const project = projectDetails[id];
  if (!project) return;
  modalState.current = project;
  modalState.previousFocus = document.activeElement;
  fillGallery(project);
  const modal = document.getElementById('project-modal');
  modal.hidden = false;
  modal.scrollTop = 0;
  document.getElementById('modal-close').focus();
}

function fillGallery(project) {
  const t = localized(project);
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-category').textContent = t.category;
  document.getElementById('modal-desc').textContent = t.description;

  const github = document.getElementById('modal-github');
  github.hidden = !project.github;
  if (project.github) github.href = project.github;

  document.getElementById('modal-gallery').replaceChildren(...project.images.map((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${project.title} screenshot ${i + 1}`;
    img.loading = 'lazy';
    return img;
  }));
}

function closeGallery() {
  const modal = document.getElementById('project-modal');
  if (modal.hidden) return;
  modal.hidden = true;
  modalState.current = null;
  if (modalState.previousFocus) modalState.previousFocus.focus();
}

(function () {
  const modal = document.getElementById('project-modal');
  document.getElementById('modal-close').addEventListener('click', closeGallery);
  modal.addEventListener('click', event => {
    if (event.target === modal) closeGallery();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeGallery();
  });
})();

// Dipanggil js/i18n.js saat bahasa diganti
window.onLangChange = () => {
  if (window.renderProjectDetail) window.renderProjectDetail();
  if (modalState.current) fillGallery(modalState.current);
};
