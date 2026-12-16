// ===== Data project (dipakai js/notebook.js) =====
// summary = teks singkat di panel detail, description = teks lengkap di popup galeri.
// site = link situs live (kalau ada), thumb = gambar kecil (default: gambar pertama).
// platforms = 'web' dan/atau 'mobile' (dipakai filter di atas daftar project).
// Field `id` = versi Bahasa Indonesia.

const projectDetails = {
  'proj-1': {
    title: 'Game Session Manager',
    platforms: ['web'],
    summary: "Managing game sessions in one place.",
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Mengelola sesi game dalam satu tempat.",
      category: "Project 01 · Aplikasi Web",
      description: "Aplikasi web untuk mengelola sesi game dalam satu tempat, dibangun bersama sebagai project tim kampus."
    },
    category: 'Project 01 · Web Application',
    description: 'A web app for managing game sessions in one place, built collaboratively as a campus team project.',
    github: 'https://github.com/Jessssswill/PlayHub-SoftwareArchitecture',
    images: [
      'images/project1-1.png',
      'images/project1-2.png',
      'images/project1-3.png',
      'images/project1-4.png',
      'images/project1-5.png'
    ]
  },
  'proj-2': {
    title: 'LetsMeet',
    platforms: ['web'],
    summary: "Matching events with sponsors using AI.",
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Mencocokkan event dengan sponsor menggunakan AI.",
      category: "Project 02 · Platform Sponsorship Event Berbasis AI",
      description: "Platform berbasis AI yang menghubungkan penyelenggara event dengan sponsor, dibangun bersama sebagai project tim kampus."
    },
    category: 'Project 02 · AI Powered Event Sponsorship Platform',
    description: 'An AI powered platform that connects event organizers with sponsors, built collaboratively as a campus team project.',
    github: 'https://github.com/jeremzhg/LetsMeet',
    images: [
      'images/project2-1.png',
      'images/project2-2.png',
      'images/project2-3.png',
      'images/project2-4.png',
      'images/project2-5.png'
    ]
  },
  'proj-3': {
    title: 'mediaVault',
    platforms: ['mobile'],
    summary: "Monitoring media across multiple platforms in one app.",
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Memantau media dari berbagai platform dalam satu aplikasi.",
      category: "Project 03 · Aplikasi Monitoring Media Lintas Platform",
      description: "Aplikasi untuk memantau media dari berbagai platform dalam satu tempat, dibangun bersama sebagai project tim kampus."
    },
    category: 'Project 03 · Cross Platform Media Monitoring App',
    description: 'An application for monitoring media across multiple platforms in one place, built collaboratively as a campus team project.',
    github: 'https://github.com/Agerbav/mediaVault',
    images: [
      'images/project3-1.png',
      'images/project3-2.png',
      'images/project3-3.png',
      'images/project3-4.png',
      'images/project3-5.png'
    ]
  },
  'proj-4': {
    title: 'AUTO18',
    platforms: ['web'],
    summary: "Buying, selling, and trading in used cars, plus a showroom panel with POS and sales reports.",
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Jual beli dan tukar tambah mobil bekas, plus panel showroom dengan POS dan laporan penjualan.",
      category: "Project 04 · Aplikasi Web Showroom Mobil Bekas",
      description: "Aplikasi web untuk showroom mobil bekas yang mencakup dua sisi bisnis. Pembeli bisa menjelajahi marketplace mobil dengan filter detail, laporan inspeksi, simulasi kredit, dan booking test drive. Penjual mendapat estimasi harga instan dan formulir jual atau tukar tambah 3 langkah. Di baliknya ada panel showroom untuk stok mobil, proses penjualan (tunai, transfer, atau kredit dengan tukar tambah), POS aksesoris dan servis dengan struk thermal, serta dashboard dengan laporan penjualan dan ekspor CSV. Dibangun dengan React 18, Vite, Tailwind CSS, dan Motion. Semua data disimpan di localStorage, jadi aplikasi berjalan tanpa backend."
    },
    category: 'Project 04 · Used Car Showroom Web App',
    github: 'https://github.com/jemimaa10/Jual-beli-mobil',
    description: 'A web app for a used car showroom that covers both sides of the business. Buyers browse a car marketplace with detailed filters, inspection reports, a credit simulator, and test drive booking. Sellers get an instant price estimate and a 3 step sell or trade in form. Behind it is a showroom panel for car stock, sales processing (cash, transfer, or credit with trade in), an accessories and service POS with thermal receipts, and a dashboard with sales reports and CSV export. Built with React 18, Vite, Tailwind CSS, and Motion. All data is saved in localStorage, so it runs without a back end.',
    images: [
      'images/project4-1.png',
      'images/project4-2.png',
      'images/project4-3.png',
      'images/project4-4.png',
      'images/project4-5.png'
    ]
  },
  'proj-5': {
    title: 'Honkai Star Retail',
    platforms: ['mobile'],
    summary: "Buying in game items with a cart, credit wallet, and inventory, plus an admin panel for products.",
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Membeli item in game dengan keranjang, dompet kredit, dan inventaris, plus panel admin untuk produk.",
      category: "Project 05 · Aplikasi Marketplace Mobile",
      description: "Aplikasi marketplace bertema Honkai: Star Rail untuk item in game seperti Light Cone, Relic, material, dan mata uang. Pengguna masuk dengan email atau Google, menjelajahi market, menambahkan item ke keranjang, lalu checkout memakai dompet kredit di dalam aplikasi yang bisa di top up; item yang dibeli masuk ke inventaris. Admin punya panel terpisah untuk menambah, mengubah, dan menghapus produk serta mengelola stok. Dibangun dengan front end Flutter (Provider) dan REST API Node.js + Express.js di atas MySQL, dengan autentikasi JWT, hashing password bcrypt, Google OAuth, dan akses berbasis role untuk admin dan pengguna."
    },
    category: 'Project 05 · Mobile Marketplace App',
    github: 'https://github.com/jemimaa10/HonkaiStarRetail',
    description: 'A Honkai: Star Rail themed marketplace app for in game items such as Light Cones, Relics, materials, and currency. Users sign in with email or Google, browse the market, add items to a cart, and check out with an in app credit wallet that can be topped up; purchased items go to their inventory. Admins get a separate panel to add, edit, and delete products and manage stock. Built with a Flutter front end (Provider) and a Node.js + Express.js REST API on MySQL, with JWT authentication, bcrypt password hashing, Google OAuth, and role based access for admins and users.',
    images: [
      'images/project5-1.png',
      'images/project5-2.png',
      'images/project5-3.png',
      'images/project5-4.png',
      'images/project5-5.png'
    ]
  },
  'proj-6': {
    title: 'Prima Jaya Teknik',
    platforms: ['web'],
    summary: "A bilingual product catalog with search and a contact page for an industrial gasket distributor.",
    site: 'https://www.primajayateknik.com/',
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Katalog produk dwibahasa dengan pencarian dan halaman kontak untuk distributor gasket industri.",
      category: "Project 06 · Website Perusahaan & Katalog Produk",
      description: "Website perusahaan hasil freelance untuk Prima Jaya Teknik, distributor produk packing dan gasket industri di Jakarta. Website ini punya katalog produk dwibahasa (Indonesia dan Inggris) dengan lebih dari 130 halaman produk yang dikelompokkan ke Gasket dan Gland Packing, pencarian produk, halaman tentang, dan halaman kontak dengan tautan WhatsApp, telepon, dan email. Backend dibangun dengan ASP.NET Core (.NET 10) dan SQLite: pesan dari formulir kontak disimpan dan diteruskan lewat email melalui SMTP, klik kontak dan kunjungan halaman dicatat sebagai lead, dan endpoint kontak serta lead diberi rate limit.\n\n📌 Catatan: Saya membangun seluruh website dari nol, termasuk desain, front end, dan backend. Deployment dan hosting ditangani oleh klien."
    },
    category: 'Project 06 · Company Website & Product Catalog',
    github: 'https://github.com/jemimaa10/PrimaJayaTeknik',
    description: 'A freelance company website for Prima Jaya Teknik, a distributor of industrial packing and gasket products in Jakarta. It has a bilingual (Indonesian and English) product catalog with more than 130 product pages grouped into Gasket and Gland Packing, product search, an about page, and a contact page with WhatsApp, phone, and email links. The back end is built with ASP.NET Core (.NET 10) and SQLite: contact form messages are stored and forwarded by email over SMTP, contact clicks and page views are recorded as leads, and the contact and lead endpoints are rate limited.\n\n📌 Note: I built the entire website from scratch, including the design, front end, and back end. Deployment and hosting were handled by the client.',
    images: [
      'images/project6-1.png',
      'images/project6-2.png',
      'images/project6-3.png',
      'images/project6-4.png',
      'images/project6-5.png'
    ]
  },
  'proj-7': {
    title: 'IPtasK',
    platforms: ['web', 'mobile'],
    summary: "Splitting group tasks with AI and verifying each member's proof of work through peer review.",
    site: 'https://iptask.vercel.app/',
    thumb: 'images/project7-1.png',
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Membagi tugas kelompok dengan AI dan memverifikasi bukti kerja setiap anggota lewat peer review.",
      category: "Project 07 · Perencana Belajar Kelompok & Habit Tracker",
      description: "Perencana belajar kelompok dan habit tracker di mana setiap tugas butuh bukti. Ketua kelompok memberikan misi dengan deadline, yang bisa berulang harian atau mingguan untuk kebiasaan, atau membiarkan Gemini AI membagi pekerjaan secara adil dengan deadline bertahap. Anggota mengunggah bukti kerja mereka, lalu anggota lain meninjaunya dengan menekan Checked atau Revision; sebuah misi baru terverifikasi setelah semua anggota mengeceknya. Pengguna mendapat pengingat sebelum deadline, dan kalau ada yang melewatkan deadline atau lupa meninjau, IPtasK Bot otomatis memposting pengakuan di feed grup, lengkap dengan caption roasting yang ditulis AI. Setiap grup juga punya chat real time dan daftar anggota. Dibangun dengan Node.js, Express, Socket.IO, dan SQLite (node:sqlite), dengan single page app JavaScript murni dan Gemini API."
    },
    category: 'Project 07 · Group Study Planner & Habit Tracker',
    github: 'https://github.com/jemimaa10/IPtasK',
    description: 'A group study planner and habit tracker where every task needs proof. The group leader assigns missions with deadlines, which can repeat daily or weekly for habits, or lets Gemini AI split the job fairly with staggered deadlines. Members upload proof of their work, and the other members review it by pressing Checked or Revision; a mission is only verified once everyone has checked it. Users get reminders before deadlines, and if someone misses a deadline or forgets to review, the IPtasK Bot automatically posts a confession in the group feed, with an AI written roast caption. Each group also has a real time chat and a member list. Built with Node.js, Express, Socket.IO, and SQLite (node:sqlite), with a vanilla JavaScript single page app and the Gemini API.',
    images: [
      'images/project7-6.png',
      'images/project7-1.png',
      'images/project7-2.png',
      'images/project7-3.png',
      'images/project7-4.png',
      'images/project7-5.png'
    ]
  },
  'proj-8': {
    title: 'SmartPantry',
    platforms: ['mobile'],
    summary: "Scan ingredients with your camera, let AI identify them, then get recipes ranked by what you already have.",
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Scan bahan makanan dengan kamera, biarkan AI mengenalinya, lalu dapatkan resep yang diurutkan berdasarkan bahan yang sudah ada.",
      category: "Project 08 · Aplikasi Resep & Pantry Berbasis AI",
      description: "SmartPantry mengubah isi dapur menjadi mesin resep pintar. Arahkan kamera ke bahan makanan dan AI langsung mengenalinya, lalu menambahkannya ke pantry lengkap dengan kategori dan tanggal kedaluwarsa, atau bahan bisa ditambahkan secara manual. Aplikasi kemudian merekomendasikan resep yang bisa langsung dimasak, diurutkan berdasarkan kecocokan dengan bahan yang sudah ada, dengan persentase kecocokan di setiap kartu. Membuka resep akan menampilkan detail lengkap, pencari bahan pengganti untuk bahan yang kurang, dan panduan memasak interaktif langkah demi langkah dengan timer di setiap langkah. Dibangun sebagai aplikasi Android dengan Kotlin."
    },
    category: 'Project 08 · AI Powered Recipe & Pantry App',
    github: 'https://github.com/jemimaa10/SmartPantry',
    description: 'SmartPantry turns your pantry into a smart recipe engine. Point your camera at your ingredients and the AI identifies them instantly, adding them to your pantry with categories and expiry dates, or you can add them manually. The app then recommends recipes you can cook right now, ranked by how well they match what you already have, with a match percentage on each card. Opening a recipe shows the full details, a smart substitution finder for missing ingredients, and an interactive step by step cooking guide with a timer for each step. Built as an Android app in Kotlin.',
    images: [
      'images/project8-1.png',
      'images/project8-2.png',
      'images/project8-3.png',
      'images/project8-4.png',
      'images/project8-5.png'
    ]
  },
  'proj-9': {
    title: 'TicTacToe',
    platforms: ['web'],
    summary: "An unbeatable tic tac toe game.",
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Game tic tac toe yang tidak bisa dikalahkan.",
      category: "Project 09 · Game Web",
      description: "Game tic tac toe berbasis web dengan mode 2 pemain dan lawan komputer. Level Hard menggunakan algoritma minimax sehingga AI tidak pernah kalah. Dibangun dengan React, TypeScript, dan Tailwind CSS, dengan logika game yang dipisah dari UI dan diuji menggunakan Vitest. Dibuat sebagai tugas seleksi magang."
    },
    category: 'Project 09 · Web Game',
    description: 'A web based tic tac toe game with a local two player mode and a mode against the computer. On Hard, the computer plays with the minimax algorithm, so it never loses. Built with React, TypeScript, and Tailwind CSS. The game logic is kept separate from the UI and tested with Vitest. Made as an internship assessment.',
    github: 'https://github.com/jemimaa10/tic-tac-toe',
    site: 'https://tictactoe-jeremy.vercel.app/',
    images: [
      'images/project9-1.png',
      'images/project9-2.png',
      'images/project9-3.png',
      'images/project9-4.png'
    ]
  },
  'proj-10': {
    title: 'SlideQuest',
    platforms: ['web'],
    summary: "Turning lecture slides into a browser game, with questions written by AI.",
    site: 'https://slidequest.up.railway.app/',
    thumb: 'images/project10-2.png',
    // versi Indonesia (dipakai saat bahasa ID aktif, lihat js/i18n.js)
    id: {
      summary: "Mengubah slide kuliah menjadi game di browser, dengan soal yang dibuat AI.",
      category: "Project 10 · Game Belajar Berbasis Web",
      description: "Website tempat mahasiswa mengunggah slide kuliah (.pptx), lalu Gemini AI membuat istilah, urutan langkah, kelompok, dan soal pilihan ganda dari isi slide. Pengguna bisa mengecek dan memperbaiki hasilnya sebelum bermain. Game ini berupa petualangan 2D di gedung kampus tiga lantai: pemain menjelajahi ruangan, naik eskalator antar lantai, dan menyelesaikan mini game di setiap komputer (mencocokkan istilah, mengurutkan langkah, memilah kartu ke kelompoknya, dan kuis). Setelah semua komputer selesai, Exam Hall terbuka untuk boss fight, lalu hasilnya tersimpan di riwayat pengguna lengkap dengan daftar slide yang perlu dipelajari lagi. Website dibangun dengan Laravel 12, login dengan akun atau Google, dan game dibuat dengan Godot 4 lalu diekspor ke web. Semuanya berjalan di Railway dengan Docker."
    },
    category: 'Project 10 · Web Based Learning Game',
    description: 'A website where students upload their lecture slides (.pptx) and Gemini AI turns them into terms, ordered steps, groups, and multiple choice questions, which they can check and fix before playing. The game is a 2D adventure in a campus building with three floors: players explore the rooms, ride escalators between floors, and clear a mini game at each computer (matching terms, ordering steps, sorting cards into groups, and quizzes). Once every computer is done, the Exam Hall opens for a boss fight, and the result is saved to the user\'s history with a list of slides to review. The website is built with Laravel 12 and lets users sign in with an account or with Google. The game is made in Godot 4 and exported to the web. Deployed on Railway with Docker.',
    github: 'https://github.com/jemimaa10/SlideQuest',
    images: [
      'images/project10-1.png',
      'images/project10-2.png',
      'images/project10-3.png',
      'images/project10-4.png',
      'images/project10-5.png'
    ]
  }
};
