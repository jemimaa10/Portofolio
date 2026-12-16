// ===== Buku catatan: tab, daftar project, popup galeri =====
// Data project ada di js/projects.js. Teks Indonesia di field `id` dipakai saat bahasa ID aktif (js/i18n.js).

const PROJECT_ORDER = ['proj-10', 'proj-6', 'proj-7', 'proj-9', 'proj-1', 'proj-2', 'proj-3', 'proj-4', 'proj-5', 'proj-8'];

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

// ---- Sapaan mesin ketik: huruf muncul satu per satu ----
(function () {
  const el = document.querySelector('.typer-text');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const text = el.dataset.text;
  let i = 0;
  el.textContent = '';
  function type() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(type, 110 + Math.random() * 90);
  }
  setTimeout(type, 500);
})();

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

  // datang dari link seperti experience.html#others: langsung ke bagian itu
  const target = location.hash && document.querySelector(location.hash);
  if (target && scroller.contains(target)) scroller.scrollTop = target.offsetTop;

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
  if (!lists.deployed) return; // halaman tanpa daftar project (experience.html)
  const titles = {
    deployed: document.getElementById('title-deployed'),
    indev: document.getElementById('title-indev')
  };
  const filterButtons = [...document.querySelectorAll('.filter')];
  let activeFilter = 'all';

  // 'both' = project yang ada versi web dan mobile sekaligus
  function matchesFilter(project) {
    const platforms = project.platforms || [];
    if (activeFilter === 'all') return true;
    if (activeFilter === 'both') return platforms.includes('web') && platforms.includes('mobile');
    return platforms.includes(activeFilter);
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      render();
    });
  });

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

    const visible = PROJECT_ORDER.filter(id => projectDetails[id] && matchesFilter(projectDetails[id]));

    visible.forEach((id, i) => {
      const project = projectDetails[id];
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

    // sembunyikan judul grup yang kosong setelah difilter
    Object.keys(lists).forEach(key => {
      titles[key].hidden = !lists[key].children.length;
    });
    document.getElementById('filter-empty').hidden = visible.length > 0;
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
  if (!modal) return;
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
