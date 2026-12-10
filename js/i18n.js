// ===== Ganti bahasa English / Indonesia =====
// Teks English ditulis langsung di index.html. Elemen yang punya atribut data-i18n="key"
// diganti dengan teks dari ID_TEXT di bawah saat bahasa Indonesia dipilih.
// Teks project versi Indonesia ada di js/projects.js (field `id`), label tombol di js/notebook.js (UI_TEXT).

const ID_TEXT = {
  'nav.about': 'Tentang',
  'nav.projects': 'Project',

  'about.title': 'Tentang Saya',
  'about.para': `
              Saya mahasiswa Ilmu Komputer yang berfokus pada software engineering, full stack web, mobile development,
              dan web development. Berpengalaman membangun aplikasi dengan React, Next.js, NestJS, Express.js, dan
              Flutter, termasuk REST API, fitur real time, dan integrasi AI. Saat ini sedang mencari kesempatan magang
              sebagai software engineer.
            `,
  'about.sub': 'Mahasiswa Ilmu Komputer di BINUS, membangun aplikasi web dan mobile.',
  'about.links': 'Tautan:',

  'projects.title': 'Project',
  'projects.deployed': 'Sudah Rilis',
  'projects.indev': 'Dalam Pengembangan',
  'projects.more': 'Lihat semua di GitHub',
  'projects.filter.all': 'Semua',
  'projects.empty': 'Belum ada project di kategori ini.',

  'footer': 'Dibuat oleh Jeremy Felix.',

  'modal.close': 'Tutup',
  'modal.github': 'Lihat di GitHub'
};

// Teks English asli tiap elemen, diambil dari HTML sebelum diganti
const originalText = new Map();

function getLang() {
  return document.documentElement.lang === 'id' ? 'id' : 'en';
}

function applyLang(lang) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem('lang', lang);
  } catch (err) {
    // localStorage bisa diblokir (mode private), bahasa tetap ganti tanpa disimpan
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (!originalText.has(el)) originalText.set(el, el.innerHTML);
    const idText = ID_TEXT[el.dataset.i18n];
    el.innerHTML = lang === 'id' && idText !== undefined ? idText : originalText.get(el);
  });

  document.querySelectorAll('.lang-toggle').forEach(button => {
    button.setAttribute('aria-checked', String(lang === 'id'));
  });

  // Panel detail dan popup project ikut ganti bahasa (js/notebook.js)
  if (typeof window.onLangChange === 'function') window.onLangChange();
}

applyLang(getLang());
document.querySelectorAll('.lang-toggle').forEach(button => {
  button.addEventListener('click', () => applyLang(getLang() === 'id' ? 'en' : 'id'));
});
