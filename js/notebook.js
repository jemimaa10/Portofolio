// ===== Buku catatan: tab, daftar project, popup galeri =====
// Data project ada di js/projects.js. Teks Indonesia di field `id` dipakai saat bahasa ID aktif (js/i18n.js).

const PROJECT_ORDER = ['proj-6', 'proj-7', 'proj-1', 'proj-2', 'proj-3', 'proj-4', 'proj-5', 'proj-8'];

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

// ---- Daftar project ----
(function () {
  const lists = {
    deployed: document.getElementById('list-deployed'),
    indev: document.getElementById('list-indev')
  };

  function actionButton(label, icon, attrs) {
    const el = document.createElement(attrs.href ? 'a' : 'button');
    el.className = 'action';
    Object.assign(el, attrs);
    if (!attrs.href) el.type = 'button';
    el.innerHTML = `<span class="action-label"><i class="${icon}" aria-hidden="true"></i>${label}</span>`;
    return el;
  }

  function render() {
    lists.deployed.replaceChildren();
    lists.indev.replaceChildren();

    PROJECT_ORDER.forEach((id, i) => {
      const project = projectDetails[id];
      if (!project) return;
      const t = localized(project);

      const item = document.createElement('article');
      item.className = 'project';

      const art = document.createElement('button');
      art.type = 'button';
      art.className = 'project-art';
      art.setAttribute('aria-label', `${ui('gallery')}: ${project.title}`);
      art.innerHTML = `<img src="${project.thumb || project.images[0]}" alt="" loading="lazy" />`;
      art.addEventListener('click', () => openGallery(id));

      const body = document.createElement('div');
      body.className = 'project-body';
      body.innerHTML = `
        <span class="project-num">${String(i + 1).padStart(2, '0')}</span>
        <h3 class="project-title"></h3>
        <p class="project-cat"></p>
        <p class="project-text"></p>`;
      body.querySelector('.project-title').textContent = project.title;
      if (project.site) {
        body.querySelector('.project-title').insertAdjacentHTML('beforeend', ` <span class="live">${ui('live')}</span>`);
      }
      body.querySelector('.project-cat').textContent = t.category;
      body.querySelector('.project-text').textContent = t.summary;

      const actions = document.createElement('p');
      actions.className = 'detail-actions';
      actions.appendChild(Object.assign(document.createElement('span'), { textContent: ui('open') }));
      const gallery = actionButton(ui('gallery'), 'fas fa-images', {});
      gallery.addEventListener('click', () => openGallery(id));
      actions.appendChild(gallery);
      if (project.site) {
        actions.appendChild(actionButton(ui('visit'), 'fas fa-arrow-up-right-from-square', { href: project.site, target: '_blank', rel: 'noopener' }));
      }
      if (project.github) {
        actions.appendChild(actionButton('GitHub', 'fab fa-github', { href: project.github, target: '_blank', rel: 'noopener' }));
      }
      body.appendChild(actions);

      item.append(art, body);
      (project.site ? lists.deployed : lists.indev).appendChild(item);
    });
  }

  window.renderProjects = render;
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
  if (window.renderProjects) window.renderProjects();
  if (modalState.current) fillGallery(modalState.current);
};

// ---- Buku sedikit miring mengikuti mouse (efek 3D), hanya di perangkat dengan mouse ----
(function () {
  const book = document.querySelector('.book');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const MAX_X = 3;   // derajat, miring atas-bawah
  const MAX_Y = 4;   // derajat, miring kiri-kanan
  let frame = 0;

  window.addEventListener('pointermove', event => {
    if (!fine.matches || reduce.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      book.style.setProperty('--rx', `${(-y * MAX_X).toFixed(2)}deg`);
      book.style.setProperty('--ry', `${(x * MAX_Y).toFixed(2)}deg`);
    });
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => {
    book.style.setProperty('--rx', '0deg');
    book.style.setProperty('--ry', '0deg');
  });
})();
