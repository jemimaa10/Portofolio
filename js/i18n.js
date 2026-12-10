// ===== Ganti bahasa English / Indonesia =====
// Teks English ditulis langsung di index.html. Elemen yang punya atribut data-i18n="key"
// diganti dengan teks dari ID_TEXT di bawah saat bahasa Indonesia dipilih.
// Teks project versi Indonesia ada di js/projects.js (field `id`), label tombol di js/notebook.js (UI_TEXT).

const ID_TEXT = {
  'nav.about': 'Tentang',
  'nav.projects': 'Project',

  'about.title': 'Tentang Saya',
  'about.role': 'Peran',
  'about.roleText': 'Mahasiswa Ilmu Komputer semester 5, peminatan Software Engineering @BINUS University Alam Sutera',
  'about.enthusiast': 'Suka mengembangkan aplikasi mobile dan web!',
  'about.interest': 'Minat',
  'about.sub': 'Mahasiswa Ilmu Komputer di BINUS, membangun aplikasi web dan mobile.',
  'about.links': 'Tautan:',
  'about.organization': 'Organisasi',
  'about.others': 'Lainnya',

  'nav.back': 'Kembali',
  'nav.organization': 'Organisasi',
  'nav.others': 'Lainnya',
  'exp.organization': 'Organisasi',
  'exp.others': 'Lainnya',
  'exp.certificates': 'Sertifikat',
  'exp.empty': 'Segera diisi.',
  'org.csc.date': '2024 – Sekarang',
  'org.csc.desc': 'Mengikuti sesi belajar komunitas tentang keamanan jaringan, keamanan web, ethical hacking, dan dasar-dasar keamanan sistem.',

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
