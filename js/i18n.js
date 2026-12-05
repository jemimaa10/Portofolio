// ===== Ganti bahasa English / Indonesia =====
// Teks English tetap ditulis langsung di index.html. Elemen yang punya atribut data-i18n="key"
// diganti dengan teks dari ID_TEXT di bawah saat bahasa Indonesia dipilih.
// Deskripsi popup project versi Indonesia ada di projectDetails (js/portfolio.js), field `id`.

const CLICK_PREVIEW_ID = 'Klik preview untuk membuka galeri project.';

const ID_TEXT = {
  'nav.about': 'Tentang',
  'nav.work': 'Karya',
  'nav.contact': 'Kontak',

  'landing.hello': 'Halo! Saya',
  'landing.a': 'Seorang',

  'about.title': 'Tentang Saya',
  'about.para': `
          Saya mahasiswa Ilmu Komputer yang berfokus pada software engineering, full stack web, mobile development,
          dan web development. Berpengalaman membangun aplikasi dengan React, Next.js, NestJS, Express.js, dan
          Flutter, termasuk REST API, fitur real time, dan integrasi AI. Saat ini sedang mencari kesempatan magang
          sebagai software engineer.
        `,

  'what.title': 'B<span class="hat">IDANG</span><br />S<span class="do">AYA</span>',
  'what1.title': 'Rekayasa Perangkat Lunak',
  'what1.sub': 'Sistem yang rapi dan mudah dirawat',
  'what1.desc': 'Merancang dan membangun aplikasi yang andal dengan arsitektur yang jelas, kode bertipe, pengujian otomatis, dan version control sejak hari pertama.',
  'what2.sub': 'Aplikasi web end to end',
  'what2.desc': 'REST API, autentikasi, database, fitur real time, dan integrasi AI, terhubung ke front end yang responsif.',
  'what3.title': 'Pengembangan Mobile',
  'what3.sub': 'Aplikasi lintas platform',
  'what3.desc': 'Aplikasi Android dan iOS dari satu codebase Flutter, terhubung ke Firebase dan backend REST.',
  'what4.title': 'Pengembangan Web',
  'what4.sub': 'Antarmuka yang cepat dan responsif',
  'what4.desc': 'Website dan dashboard modern yang mudah diakses, dari desain Figma sampai front end dan kode server yang siap produksi.',

  'career.title': 'Karier <span>&amp;</span><br />pengalaman',
  'career1.role': 'Mahasiswa S1 Ilmu Komputer',
  'career1.desc': 'Berfokus pada software engineering, sistem backend, pengembangan web dan mobile, serta arsitektur perangkat lunak. Perkiraan lulus tahun 2028.',
  'career2.place': '1 website klien · Prima Jaya Teknik',
  'career2.desc': 'Mendesain dan membangun website perusahaan dwibahasa beserta katalog produk untuk distributor gasket industri, dengan pencarian produk, formulir kontak, dan backend ASP.NET Core.',
  'career3.role': 'Operator Toko Online',
  'career3.place': 'Toko online · 2025 sampai sekarang',
  'career3.desc': 'Menjalankan operasional harian toko online: mengelola listing dan harga produk, memproses pesanan, memantau stok, serta menangani pertanyaan pelanggan dan layanan purna jual.',
  'career4.role': 'Anggota Tim Project Kampus',
  'career4.year': 'KINI',
  'career4.desc': 'Membangun platform sponsorship event berbasis AI (LetsMeet), platform game multiplayer (PlayHub), aplikasi monitoring media lintas platform (MediaVault), dan perencana belajar kelompok (IPtasK) bersama tim.',

  'work.title': 'Karya <span>Saya</span>',
  'work.deployed': 'Sudah Rilis <span class="live-dot"></span>',
  'work.indev': 'Dalam Pengembangan',
  'work.tools': 'Tools dan fitur',
  'work.visit': 'Kunjungi Situs <i class="fas fa-arrow-up-right-from-square"></i>',
  'proj6.cat': 'Website Perusahaan &amp; Katalog Produk',
  'proj6.desc': `Katalog produk dwibahasa dengan pencarian dan halaman kontak untuk distributor gasket industri. ${CLICK_PREVIEW_ID}`,
  'proj7.cat': 'Perencana Belajar Kelompok &amp; Habit Tracker',
  'proj7.desc': `Membagi tugas kelompok dengan AI dan memverifikasi bukti kerja setiap anggota lewat peer review. ${CLICK_PREVIEW_ID}`,
  'proj1.cat': 'Aplikasi Web',
  'proj1.desc': `Mengelola sesi game dalam satu tempat. ${CLICK_PREVIEW_ID}`,
  'proj2.cat': 'Platform Sponsorship Event Berbasis AI',
  'proj2.desc': `Mencocokkan event dengan sponsor menggunakan AI. ${CLICK_PREVIEW_ID}`,
  'proj3.cat': 'Aplikasi Monitoring Media Lintas Platform',
  'proj3.desc': `Memantau media dari berbagai platform dalam satu aplikasi. ${CLICK_PREVIEW_ID}`,
  'proj4.cat': 'Aplikasi Web Showroom Mobil Bekas',
  'proj4.desc': `Jual beli dan tukar tambah mobil bekas, plus panel showroom dengan POS dan laporan penjualan. ${CLICK_PREVIEW_ID}`,
  'proj5.cat': 'Aplikasi Marketplace Mobile',
  'proj5.desc': `Membeli item in game dengan keranjang, dompet kredit, dan inventaris, plus panel admin untuk produk. ${CLICK_PREVIEW_ID}`,
  'proj8.cat': 'Aplikasi Resep &amp; Pantry Berbasis AI',
  'proj8.desc': `Scan bahan makanan dengan kamera, biarkan AI mengenalinya, lalu dapatkan rekomendasi resep yang diurutkan berdasarkan bahan yang sudah ada. Dilengkapi panduan memasak langkah demi langkah dengan timer di setiap langkah. ${CLICK_PREVIEW_ID}`,
  'work.more': 'Mau lihat lebih banyak?',
  'work.moreDesc': 'Lihat semua repository saya di GitHub.',
  'work.seeAll': 'Lihat Semua Karya <i class="fas fa-arrow-right"></i>',

  'contact.title': 'Kontak',
  'contact.education': 'Pendidikan',
  'contact.educationDesc': 'Mahasiswa S1 Ilmu Komputer<br />Bina Nusantara University (2024 sampai 2028)',
  'contact.location': 'Lokasi',
  'contact.social': 'Sosial',
  'contact.credit': 'Didesain dan Dikembangkan <br />oleh <span>Jeremy Felix</span>',
  'contact.hire': 'Rekrut Saya <i class="fas fa-arrow-right"></i>',

  'modal.gallery': 'Galeri Project',
  'modal.github': 'Lihat di GitHub'
};

const EN_EXTRA = {
  'modal.github': 'View on GitHub'
};

// Teks English asli tiap elemen, diambil dari HTML sebelum diganti
const originalText = new Map();

function getLang() {
  return document.documentElement.lang === 'id' ? 'id' : 'en';
}

// Teks untuk elemen yang dibuat lewat JS (mis. tombol GitHub di popup)
function t(key) {
  return (getLang() === 'id' ? ID_TEXT[key] : EN_EXTRA[key]) || EN_EXTRA[key] || key;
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
  if (typeof refreshOpenModal === 'function') refreshOpenModal();
}

applyLang(getLang());
document.querySelectorAll('.lang-toggle').forEach(button => {
  button.addEventListener('click', () => applyLang(getLang() === 'id' ? 'en' : 'id'));
});
