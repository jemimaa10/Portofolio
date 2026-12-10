// ===== Ganti bahasa English / Indonesia =====
// Teks English ditulis langsung di index.html. Elemen yang punya atribut data-i18n="key"
// diganti dengan teks dari ID_TEXT di bawah saat bahasa Indonesia dipilih.
// Deskripsi popup project versi Indonesia ada di js/projects.js, field `id`.

const ID_TEXT = {
  'nav.about': 'Tentang',
  'nav.projects': 'Project',

  'hero.sub': 'Calon software engineer. Ilmu Komputer di BINUS.',

  'about.title': 'Tentang Saya',
  'about.para': `
            Saya mahasiswa Ilmu Komputer yang berfokus pada software engineering, full stack web, mobile development,
            dan web development. Berpengalaman membangun aplikasi dengan React, Next.js, NestJS, Express.js, dan
            Flutter, termasuk REST API, fitur real time, dan integrasi AI. Saat ini sedang mencari kesempatan magang
            sebagai software engineer.
          `,

  'projects.title': 'Project',
  'projects.deployed': 'Sudah Rilis',
  'projects.indev': 'Dalam Pengembangan',
  'projects.more': 'Lihat semua di GitHub',
  'proj.gallery': 'Galeri',
  'proj.visit': 'Kunjungi situs',

  'proj6.cat': 'Website Perusahaan &amp; Katalog Produk',
  'proj6.desc': 'Katalog produk dwibahasa dengan pencarian dan halaman kontak untuk distributor gasket industri.',
  'proj7.cat': 'Perencana Belajar Kelompok &amp; Habit Tracker',
  'proj7.desc': 'Membagi tugas kelompok dengan AI dan memverifikasi bukti kerja setiap anggota lewat peer review.',
  'proj1.cat': 'Aplikasi Web',
  'proj1.desc': 'Mengelola sesi game dalam satu tempat.',
  'proj2.cat': 'Platform Sponsorship Event Berbasis AI',
  'proj2.desc': 'Mencocokkan event dengan sponsor menggunakan AI.',
  'proj3.cat': 'Aplikasi Monitoring Media Lintas Platform',
  'proj3.desc': 'Memantau media dari berbagai platform dalam satu aplikasi.',
  'proj4.cat': 'Aplikasi Web Showroom Mobil Bekas',
  'proj4.desc': 'Jual beli dan tukar tambah mobil bekas, plus panel showroom dengan POS dan laporan penjualan.',
  'proj5.cat': 'Aplikasi Marketplace Mobile',
  'proj5.desc': 'Membeli item in game dengan keranjang, dompet kredit, dan inventaris, plus panel admin untuk produk.',
  'proj8.cat': 'Aplikasi Resep &amp; Pantry Berbasis AI',
  'proj8.desc': 'Scan bahan makanan dengan kamera, biarkan AI mengenalinya, lalu dapatkan rekomendasi resep yang diurutkan berdasarkan bahan yang sudah ada.',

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

  // Popup project yang sedang terbuka ikut ganti bahasa
  if (typeof window.refreshOpenModal === 'function') window.refreshOpenModal();
}

applyLang(getLang());
document.querySelectorAll('.lang-toggle').forEach(button => {
  button.addEventListener('click', () => applyLang(getLang() === 'id' ? 'en' : 'id'));
});
