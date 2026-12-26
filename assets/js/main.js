/**
 * REKA SAUJANA FALAH - CORPORATE PROFILE & OFFICIAL D-U-N-S DIRECTORY
 * Core Client-side Engine: Bilingual Switcher, Contact Dispatcher & UI Logic
 */

// Comprehensive i18n Translation Dictionary
const translations = {
  id: {
    // Meta & Head
    pageTitle: "PT Reka Saujana Falah | Studio Pengembangan Game & Rekayasa Perangkat Lunak",
    
    // Header & Navigation
    navHome: "Beranda",
    navAbout: "Tentang Kami",
    navServices: "Layanan & Solusi",
        navLuminaParent: "LuminaTweak Glass",
    navLuminaOverview: "Ikhtisar & Fitur",
    navLuminaDemo: "1:1 Live Simulator ↗",
    navLuminaPricing: "Harga & Lisensi",
    navLuminaPaddle: "Toko Paddle (Coming Soon) ↗",
    navLuminaEnterprise: "Enterprise Fleet",
    navRaudhahParent: "Aplikasi Raudhah",
    navRaudhahOverview: "Ikhtisar & Wakaf Digital",
    navRaudhahShowcase: "Showcase Resmi & Panduan ↗",
    navRaudhahPaddle: "Paddle Gateway (Coming Soon) ↗",
    navRaudhahEditions: "Perbandingan Edisi Lite vs Full",
    navRaudhahDownload: "Unduh ($0 / Hadiah Sukarela)",
    navCompanyParent: "Perusahaan & Legal",
    navPaddleMoR: "Verifikasi Paddle MoR ↗",
    paddleCalloutTitle: "Integrasi Merchant of Record Paddle.com — Sedang Dalam Proses Verifikasi",
    paddleCalloutDesc: "PT Reka Saujana Falah sedang menyelesaikan proses verifikasi merchant resmi dengan Paddle.com untuk melayani transaksi multi-mata uang global. Spesifikasi harga ($39 Plus, $59 Pro, $99 Power Pack) dan kepatuhan hukum telah diverifikasi dan siap diaktifkan.",
    paddleStatusPill: "Paddle MoR (Dalam Proses Verifikasi)",
    btnPaddlePortal: "Buka Portal Paddle (Coming Soon) ↗",
    btnRaudhahPaddleCS: "Paddle Gateway (Coming Soon) ↗",
    badgePaddleCS: "Paddle.com MoR (Coming Soon / In Review)",
    rGalleryTag: "TANGKAPAN LAYAR RESMI DARI APLIKASI",
    rGalleryTitle: "Jelajahi Antarmuka Nyata Aplikasi Raudhah",
    rScr1Title: "1. Al-Qur'an Perkata & Tajwid Warna",
    rScr1Desc: "Surah Al-Kahf dengan akar tata bahasa I'rab, warna tajwid fonetik & auto-scroll pintar.",
    rScr2Title: "2. 62.169 Hadits (Kutubut Tis'ah)",
    rScr2Desc: "Shahih Bukhari, Muslim, Abu Daud dengan derajat keshahihan & pemisahan kata.",
    rScr3Title: "3. Simulator Manasik Haji & Umrah 3D",
    rScr3Desc: "Pelacakan satelit interaktif Mataf Ka'bah, Mina, Arafah dengan checklist rukun & doa.",
    rScr4Title: "4. Kalkulator Waris Otomatis (Faraidh)",
    rScr4Desc: "Kalkulasi tirkah, pengurusan jenazah, pelunasan hutang & bagian ashabul furudh.",
    rScr5Title: "5. Audio Murottal & Muraja'ah",
    rScr5Desc: "15 Qari ternama dunia (Misyari Rasyid) dengan pengulangan ayat fleksibel (1-30x).",
    rScr6Title: "6. Sifat Shalat & Dzikir Hisnul Muslim",
    rScr6Desc: "Tuntunan shalat Sunnah dari Takbir hingga Salam, plus dzikir pagi petang dengan tasbih digital.",
    btnRaudhahLemon: "macOS DMG & PC ($0 / Hadiah)",
    btnRaudhahPlayStore: "Dapatkan di Google Play Store ↗",
    navProducts: "Produk Flagship",
    navRaudhah: "Aplikasi Raudhah",
    navRaudhahShowcase: "Showcase Raudhah",
    navRaudhahPlayStore: "Google Play Store (Android) ↗",
    navRaudhahMacPc: "macOS DMG & PC ($0 / Hadiah) ↗",
    navJadwalParent: "Jadwal Sholat, Puasa, & Kiblat",
    navJadwalOverview: "Ringkasan & Fitur",
    navJadwalPlayStore: "Google Play Store (Android) ↗",
    navJadwalPrivacy: "Kebijakan Privasi (Play Console) ↗",
    navJadwalTerms: "Syarat & Ketentuan ↗",
    jadwalTag: "100% GRATIS & BEBAS IKLAN • ANDROID 7.0+ • RIBUAN KOTA",
    jadwalTitlePrefix: "Jadwal Sholat, Puasa, & Kiblat —",
    jadwalTitleGradient: "Adzan, Kompas Kiblat, Puasa Sunnah & Widget",
    jadwalDesc: "Jadwal Sholat, Puasa, & Kiblat adalah pendamping ibadah harian lengkap yang ringkas, akurat, bebas iklan, dan bekerja 100% secara offline insyaAllah di ribuan kota di seluruh dunia.",
    jadwalCardTitle: "Jadwal Sholat, Puasa, & Kiblat",
    jadwalPlatformMeta: "Android 7.0+",
    jadwalCardBody: "Tanpa iklan, tanpa akun, dan tanpa pelacakan data pribadi. Koordinat GPS hanya diproses langsung di perangkat Anda.",
    jadwalFeatureImg: "assets/images/jadwal-sholat-feature.jpg",
    jadwalFeatureAlt: "Banner Fitur Jadwal Sholat, Puasa, & Kiblat",
    btnJadwalPlayStore: "Dapatkan di Google Play Store ↗",
    btnJadwalPrivacy: "Kebijakan Privasi (Play Console) ↗",
    btnJadwalTerms: "Syarat & Ketentuan ↗",
    jFeat1Title: "Hisab Astronomis (Ribuan Kota Dunia)",
    jFeat1Desc: "Sinkronisasi server Aladhan dengan cadangan mesin hisab astronomi lokal yang mendukung 22 metode hisab global, koreksi lintang tinggi (High-Latitude) otomatis, deteksi GPS, dan pencarian ribuan kota tanpa kuota internet.",
    jFeat2Title: "Kompas Kiblat",
    jFeat2Desc: "Lingkaran kompas menyala hijau zamrud saat insyaAllah menghadap kiblat, dilengkapi fusi sensor kemiringan dan koreksi utara sejati (True North).",
    jFeat3Title: "Adzan & Iqomah",
    jFeat3Desc: "Pengingat adzan dan iqomah singkat dengan hitung mundur yang dapat disesuaikan per waktu sholat, serta mode senyap masjid otomatis.",
    jFeat4Title: "Widget Layar Beranda & 15 Bahasa",
    jFeat4Desc: "Pilihan widget Full (dengan kompas kiblat mini & hitung mundur detik), Simple, maupun Mosque Desk dengan 5 tema warna, widget Puasa & Jam Matahari, serta dukungan 15 bahasa termasuk Arab, Urdu, dan Persia (RTL).",
    jFeat5Title: "Pengingat Jadwal Puasa Sunnah",
    jFeat5Desc: "Pengingat & tracker untuk puasa Ayyamul Bidh, Senin & Kamis, puasa Syawal (6 hari), puasa Dawud, serta Dzulhijjah & Arafah lengkap dengan doa berbuka puasa.",
    jScrHeading: "Tampilan Antarmuka Aplikasi",
    jScr1Title: "1. Jadwal Sholat & Sunnah",
    jScr1Desc: "Hitung mundur sholat berikutnya, pelacak sholat harian, waktu sunnah lengkap (Imsak, Syuruq, Dhuha, Tahajjud), dan doa sesudah adzan.",
    jScr2Title: "2. Kompas Kiblat 2D & AR",
    jScr2Desc: "Indikator sejajar Ka'bah dengan getaran lembut, tips kalibrasi sensor, dan jadwal Rashdul Qiblah global.",
    jScr3Title: "3. Alarm Adzan & Iqomah",
    jScr3Desc: "Pilihan suara pengingat, hitung mundur iqomah kustom per waktu sholat, serta mode senyap masjid otomatis.",
    jScr4Title: "4. Kustomisasi Widget & Hijriah",
    jScr4Desc: "Pilih 5 tema warna widget, atur waktu sholat yang tampil, serta penyesuaian tanggal Hijriah/Isbat.",
    jScr5Title: "5. Widget Layar Beranda Multi-Kota",
    jScr5Desc: "Widget meja masjid dengan jam kota dunia tambahan dan widget ringkas elegan di layar beranda.",
    jScr6Title: "6. Puasa Sunnah & Doa Berbuka",
    jScr6Desc: "Pengingat puasa Ayyamul Bidh, Senin & Kamis, tracker puasa Syawal 6/6, puasa Dawud, Dzulhijjah & Arafah, serta doa berbuka puasa.",
    jScr7Title: "7. Widget Puasa & Jam Matahari",
    jScr7Desc: "Widget layar beranda pengingat puasa sunnah, kurva jam matahari (Solar Arc) real-time, dan widget hitung mundur sholat lengkap.",
    raudhahTag: "WAKAF DIGITAL • 100% GRATIS & BEBAS IKLAN • TANPA LANGGANAN",
    raudhahTitlePrefix: "Raudhah —",
    raudhahTitleGradient: "Islamic Worship & Sacred Knowledge Companion",
    raudhahDesc: "Aplikasi pendamping ibadah dan penuntut ilmu syar'i 100% bebas iklan dan offline. Memuat Al-Qur'an 30 Juz perkata & tajwid warna, 62.169 Hadits 9 Imam, Sifat Shalat Nabi, Dzikir Hisnul Muslim, Simulator Manasik Haji 3D, dan Kalkulator Waris Faraidh. Tersedia resmi di Google Play Store untuk Android, serta berkas macOS (DMG) dan Windows PC di Lemon Squeezy.",
    raudhahCardTitle: "Persembahan Wakaf Digital untuk Kaum Muslimin & Penuntut Ilmu",
    raudhahCardBody: "Raudhah dirancang tanpa iklan, tanpa langganan, dan berarsitektur offline-first murni. Tersedia resmi di <strong>Google Play Store</strong> untuk pemasangan instan di Android, serta berkas <strong>macOS (.dmg)</strong> dan <strong>Windows PC (.exe/.zip)</strong> di Lemon Squeezy ($0 / Hadiah Sukarela). Pilihan <strong>Edisi Lite (~40 MB)</strong> hemat memori dan <strong>Edisi Full Offline (~193 MB)</strong> komplit dengan 62.169 Hadits dan Tafsir lengkap.",
    raudhahCardGiftNotice: "<strong>Catatan Apresiasi & Hadiah:</strong><br>Aplikasi ini 100% GRATIS (unduh langsung di Google Play Store atau ketik 0 pada harga checkout Lemon Squeezy). Jika ingin memberikan hadiah tanda terima kasih atas karya teknologi ini, Anda dapat menyertakan nominal sukarela melalui Lemon Squeezy atau menu apresiasi di dalam aplikasi (murni sebagai hadiah / apresiasi, bukan infak).",
    btnRaudhahShowcase: "Buka Halaman Showcase Raudhah →",
    rFeat1Title: "Tafsir Perkata & Tajwid Warna",
    rFeat1Desc: "114 Surah lengkap perkata dengan I'rab tata bahasa, tajwid fonetik warna, auto-scroll pintar tanpa lompat, dan tafsir terpercaya (Ibnu Katsir, As-Sa'di, Muyassar).",
    rFeat2Title: "62.169 Hadits 9 Imam Besar",
    rFeat2Desc: "Database offline lengkap Shahih Bukhari, Muslim, Abu Daud, Tirmidzi, Nasa'i, Ibnu Majah, Ahmad, Malik, dan Darimi dengan pencarian kata kunci instan.",
    rFeat3Title: "Simulator Rute Manasik 3D Dinamis",
    rFeat3Desc: "Pelacakan rute satelit interaktif 3D meliputi Masjidil Haram (Mataf Ka'bah), Mina, Arafah, dan Muzdalifah dengan checklist rukun serta doa ma'tsur.",
    rFeat4Title: "Kalkulator Waris Otomatis",
    rFeat4Desc: "Kalkulasi matematis pembagian tirkah (harta pusaka) sesuai 4 mazhab fiqih, deduksi hutang dan wasiat, serta pembagian transparan untuk Ashabul Furudh.",
    navPricing: "Harga & Lisensi",
    navEnterprise: "Enterprise",
    navTerms: "Ketentuan",
    navPrivacy: "Privasi",
    navRefund: "Kebijakan Refund",
    navPrinciples: "Prinsip Kerja",
    navVerification: "Verifikasi Entitas",
    navContact: "Kontak",
    btnHeaderCta: "Hubungi Kami",

    // Hero Section
    heroBadge: "Entitas Terdaftar Resmi • Berdiri 2026 • Jawa Barat, ID",
    heroTitlePrefix: "Membangun Pengalaman Interaktif &",
    heroTitleGradient: "Peluang Perangkat Lunak",
    heroTitleSuffix: "Masa Depan",
    heroSubtitle: "PT Reka Saujana Falah berfokus pada pengembangan pemrograman komputer/mobile terpadu yang efisien dan berdaya guna, serta rekayasa perangkat lunak gim serta pendukung gim.",
    heroCtaPrimary: "Hubungi & Kerjasama",
    heroCtaSecondary: "Pelajari Kapabilitas",

    // Hero Metrics (Gambar 2 removed)
    metric1Val: "2026",
    metric1Lbl: "Tahun Berdiri",
    metric2Val: "2 LINI",
    metric2Lbl: "Klasifikasi KBLI",
    metric4Val: "MULTI-PLATFORM",
    metric4Lbl: "Ekosistem Solusi",

    // About Section
    aboutTag: "PROFIL KORPORASI",
    aboutTitle: "Dedikasi Teknis & Fondasi Rekayasa Perangkat Lunak",
    aboutDesc: "Ikhtisar resmi perusahaan untuk kepatuhan regulasi, pendaftaran direktori global (D-U-N-S), dan kemitraan strategis.",
    aboutLead: "PT Reka Saujana Falah adalah entitas teknologi independen yang didirikan pada tahun 2026 di Jawa Barat, Indonesia.",
    aboutBody: "Kami mengintegrasikan visi perancangan arsitektur perangkat lunak yang pragmatis dengan kekuatan kecerdasan buatan (AI) sebagai akselerator pengembangan. Fokus utama kami mencakup siklus hidup pembuatan aplikasi modern serta implementasi solusi digital kustom untuk menunjang kebutuhan industri, tanpa klaim berlebihan dan berpijak sepenuhnya pada eksekusi terukur.",
    
    pillar1Title: "Sinergi AI & Logika Sistem",
    pillar1Desc: "Mengarahkan dan mengoptimalkan teknologi AI untuk menyusun struktur aplikasi yang efisien, fungsional, dan memiliki arsitektur yang mudah dipelihara.",
    pillar2Title: "Desain Berdaya Guna",
    pillar2Desc: "Mengutamakan penyelesaian masalah melalui efisiensi performa aplikasi dan pengalaman pengguna yang responsif.",

    // D-U-N-S Compliance Card
    verifyCardBadge: "D-U-N-S® COMPLIANCE READY",
    verifyItem1Lbl: "Nama Legal Entitas",
    verifyItem1Val: "PT Reka Saujana Falah",
    verifyItem2Lbl: "Tahun Pendirian",
    verifyItem2Val: "2026",
    verifyItem3Lbl: "Klasifikasi Baku Lapangan Usaha (KBLI)",
    verifyItem3Val: "62014 & 62019",
    verifyItem4Lbl: "Domisili",
    verifyItem4Val: "West Java, Indonesia",
    verifyItem5Lbl: "Kanal Komunikasi Resmi",
    verifyItem5Val: "Email & WhatsApp Terverifikasi",
    verifyFooterText: "Data entitas resmi disiapkan untuk audit kelayakan D-U-N-S Dun & Bradstreet.",

    // Services Section (Gambar 3 Update)
    servicesTag: "PRODUK & KAPABILITAS",
    servicesTitle: "Fokus Solusi & Pengembangan Aplikasi Digital",
    servicesDesc: "Pendekatan praktis dan efisien dalam membangun aplikasi fungsional yang didukung oleh pemanfaatan teknologi Kecerdasan Buatan (AI).",
    
    service1Title: "Pengembangan Aplikasi dengan Asistensi AI",
    service1Desc: "Merancang dan membangun aplikasi fungsional dengan memaksimalkan peran AI sebagai alat bantu utama. Kami menyederhanakan proses teknis dari penyusunan logika dasar hingga menjadi produk digital yang siap digunakan.",
    s1Cap1: "Penyusunan konsep dan prototipe aplikasi yang berfokus pada kebutuhan praktis.",
    s1Cap2: "Pemanfaatan AI untuk mempercepat pembuatan kerangka dan fungsi dasar aplikasi (tanpa koding manual yang rumit).",
    s1Cap3: "Optimalisasi alur kerja digital yang lebih cepat, efisien, dan tepat sasaran.",

    service2Title: "Solusi Digital & Aplikasi Utilitas",
    service2Desc: "Menghadirkan aplikasi kustom sederhana yang tepat sasaran untuk membantu pengelolaan data, mengotomatisasi tugas-tugas rutin, atau melengkapi kebutuhan operasional sehari-hari Anda.",
    s2Cap1: "Pembuatan aplikasi web atau desktop berorientasi pada utilitas (kegunaan praktis pengguna).",
    s2Cap2: "Otomasi pengelolaan data dan tugas-tugas operasional berulang.",
    s2Cap3: "Penyesuaian (kustomisasi) sistem dasar yang mudah dioperasikan dan dipelihara.",

    // Commercial Product: LuminaTweak Glass (Lemon Squeezy Official Channel - Paddle Pending/Hidden)
    prodTag: "PRODUK KOMERSIAL RESMI • DIJUAL DI LEMON SQUEEZY",
    prodTitlePrefix: "LuminaTweak Glass Edition —",
    prodTitleGradient: "Ultimate macOS Deep Customizer",
    prodDesc: "Aplikasi kustomisasi sistem macOS tercanggih dengan antarmuka Liquid Frosted Glassmorphism, 2.300+ tweak terkurasi di 11 kategori sistem, simulator interaktif 1:1 real-time, dan lisensi resmi jual putus di Lemon Squeezy.",
    badgeSip: "100% SIP-Safe (defaults write)",
    badgeTweaks: "2.300+ Tweak • 382+ Domain",
    badgeBattery: "Near-Zero Battery Shield",
    badgeSim: "1:1 Live Interactive Simulator",
    badgeLangs: "12 Bahasa Antarmuka & RTL",
    badgePaddle: "Lisensi Jual Putus Paddle",
    badgeLemon: "Lisensi Jual Putus Lemon Squeezy",
    badgeRevert: "1-Click Revert to Default",
    tabSimulator: "Simulator 1:1 & Tweak Engine",
    tabCategories: "11 Kategori & 2.300+ Tweak",
    tabBattery: "Near-Zero Baterai & Power",
    tabPricing: "Lisensi & Aktivasi Lemon Squeezy",
    tabArabic: "12 Bahasa & Arabic RTL",
    capSimulator: "Tampilan 1:1 Live Interactive Simulator macOS: pratinjau animasi Dock, transparansi, drop shadows, dan file tersembunyi secara instan sebelum dieksekusi ke sistem Mac Anda.",
    capCategories: "Matriks lengkap 11 kategori sistem (Dock, Finder, Windowing, Safari, Keyboard, Screenshots, Hardware, Terminal, Xcode Lab, Battery, Security) dengan filter pencarian instan.",
    capBattery: "Fitur proteksi perangkat keras: Deep Sleep Near-Zero Mode untuk menghentikan kebocoran baterai saat Mac dimatikan/tidur, dan Lid-Open AutoBoot Killer untuk mencegah Mac menyala otomatis saat layar dibuka.",
    capPricing: "Modal aktivasi resmi LuminaTweak Glass PRO dengan validasi lisensi Lemon Squeezy, verifikasi mesin otomatis, dan 3 tier lisensi seumur hidup: Plus ($39), Pro 3-Macs ($59), dan Power Pack ($99).",
    capArabic: "Dukungan penuh 12 bahasa global dengan tata letak native Right-to-Left (RTL) untuk Bahasa Arab (العربية) serta beralih instan ke English, Indonesia, Jepang, Jerman, Spanyol, Prancis, Mandarin, Korea, Portugis, Italia, dan Rusia.",
    prodFeat1Title: "2.300+ Tweak & Near-Zero Battery Shield",
    prodFeat1Desc: "Akses ribuan optimasi performa macOS (Dock, Finder, Liquid Windowing, Safari, Keyboard, Xcode Lab) plus fitur proteksi daya mutakhir: Near-Zero Deep Sleep Mode dan Lid-Open AutoBoot Killer.",
    prodFeat2Title: "Simulator Interaktif 1:1 Real-Time",
    prodFeat2Desc: "Eksplorasi tanpa resiko. Uji autohide delay Dock, efek minimasi Genie/Scale/Suck, kecepatan key repeat, dan tampilan Finder dotfiles langsung pada simulasi virtual sebelum diterapkan.",
    prodFeat3Title: "Universal Registry & Plist Inspector (382+ Domain)",
    prodFeat3Desc: "Eksplorasi dan kelola database pengaturan sistem internal macOS secara transparan. Mendukung pencarian instan domain preferensi, nilai parameter, dan injeksi aman.",
    prodFeat4Title: "100% SIP-Safe & 1-Click Revert",
    prodFeat4Desc: "Sepenuhnya mengandalkan API bawaan Apple (defaults write & killall). Bebas intervensi kernel/SIP, dan dilengkapi tombol pemulihan ke setelan bawaan pabrik kapan saja.",
    prodSpecsTitle: "Spesifikasi Teknis & Dukungan Multi-Bahasa",
    prodSpecLangTitle: "12 Pilihan Bahasa Antarmuka (Termasuk RTL)",
    prodSpecLangDesc: "Antarmuka aplikasi dapat langsung diganti secara instan: English, Bahasa Indonesia, العربية (Arabic RTL), 日本語, Deutsch, Español, Français, 简体中文, 한국어, Português, Italiano, dan Русский.",
    prodSpecCompTitle: "Kompatibilitas Sistem Operasi",
    prodSpecCompDesc: "macOS 15 Sequoia • macOS 14 Sonoma • macOS 13 Ventura • macOS 12 Monterey.",
    prodSpecArchTitle: "Arsitektur Prosesor",
    prodSpecArchDesc: "Apple Silicon Native (M1, M2, M3, M4 series) & Intel Core Macs (64-bit).",
    prodSpecDistTitle: "Format Distribusi Resmi",
    prodSpecDistDesc: "Berkas Installer macOS .dmg Resmi (47 MB - UDZO APFS) dengan drag-and-drop ke Applications & panduan instalasi.",
    storeStatusText: "Panduan Pencarian & Akses Toko",
    storeHeading: "Tersedia Resmi via Lemon Squeezy (MoR Global)",
    storeSearchHint: "LuminaTweak Glass Edition didistribusikan secara global melalui Lemon Squeezy sebagai Merchant of Record (MoR) resmi. Anda dapat melihat pilihan lisensi dan memesan akses awal prioritas melalui toko kami.",
    searchKeywordsLabel: "Kata Kunci Pencarian Toko:",
    btnCopySearch: "Salin Kata Kunci",
    btnSearchPaddle: "Cari di Paddle",
    btnSearchLemon: "Beli di Lemon Squeezy",
    btnEarlyAccess: "Konsultasi Akses Awal",
    pricingTag: "HARGA & LISENSI RESMI",
    pricingTitle: "Pilihan Lisensi Jual Putus Lemon Squeezy",
    pricingDesc: "Tanpa biaya langganan bulanan. Beli sekali, akses seumur hidup, dan kunci lisensi instan dikirim ke email pembeli oleh Lemon Squeezy.",
    tier1Discount: "HEMAT $10 — LAUNCH SPECIAL",
    tier1Title: "Plus Edition",
    tier1Sub: "1 Lisensi Perangkat Mac",
    tier1Orig: "$49",
    tier1Save: "Hemat $10 — Penawaran Peluncuran",
    tier1Desc: "Cocok untuk solo developer, desainer grafis, dan pelajar.",
    tier1Feat1: "Akses Penuh 2.300+ Tweak macOS",
    tier1Feat2: "1:1 Live Interactive Simulator",
    tier1Feat3: "Dukungan 12 Bahasa Global & RTL",
    tier1Feat4: "Aktivasi 1 Perangkat Mac",
    tier1BtnPaddle: "Paddle ($39) • Coming Soon ↗",
    tier1Btn: "Beli di Lemon Squeezy ($39)",
    tier2Discount: "HEMAT $20 — PALING POPULER",
    tier2Title: "Pro Edition",
    tier2Badge: "PALING POPULER",
    tier2Sub: "3 Lisensi Perangkat Mac",
    tier2Orig: "$79",
    tier2Save: "Hemat $20 — Pilihan Favorit Pengguna",
    tier2Desc: "Pilihan paling populer untuk kombinasi MacBook, Mac mini, hingga workstation Studio.",
    tier2Feat1: "Semua Fitur Plus Edition Lengkap",
    tier2Feat2: "Aktivasi 3 Perangkat Mac Sekaligus",
    tier2Feat3: "Near-Zero Battery Shield & Lid-Wake Killer",
    tier2Feat4: "Ekspor Skrip Shell .sh Otomatis & Revert",
    tier2BtnPaddle: "Paddle ($59) • Coming Soon ↗",
    tier2Btn: "Beli di Lemon Squeezy ($59)",
    tier3Discount: "HEMAT $50 — VALUE DEVELOPER",
    tier3Title: "Power Pack",
    tier3Sub: "Hingga 5 Perangkat Mac",
    tier3Orig: "$149",
    tier3Save: "Hemat $50 — Nilai Terbaik Multi-Mac",
    tier3Desc: "Bagi power user, multi-Mac setups, workstation studio, atau home lab.",
    tier3Feat1: "Semua Fitur Pro & Domain Inspector",
    tier3Feat2: "Aktivasi Hingga 5 Perangkat Mac",
    tier3Feat3: "Fitur Ekspor Skrip Automasi Kustom",
    tier3Feat4: "Validasi Lisensi Offline & Migrasi Mesin",
    tier3BtnPaddle: "Paddle ($99) • Coming Soon ↗",
    tier3Btn: "Beli di Lemon Squeezy ($99)",
    guar1: "Garansi 30 Hari Uang Kembali",
    guar2: "Pengiriman Kunci Instan via Email",
    guar3: "Bebas Pindah Lisensi ke Mac Baru",
    guar4: "Pembayaran Aman Global via Lemon Squeezy (MoR)",
    faqTag: "PERTANYAAN UMUM",
    faqTitle: "Tanya Jawab Seputar LuminaTweak Glass",
    faq1Q: "Mengapa LuminaTweak tidak tersedia di Mac App Store?",
    faq1A: "Apple secara ketat melarang aplikasi Mac App Store untuk menjalankan perintah defaults write atau memodifikasi file konfigurasi plist sistem demi kebijakan sandbox. Mendistribusikan aplikasi secara langsung via berkas DMG adalah satu-satunya metode resmi untuk memberikan Anda kendali penuh atas optimasi performa macOS.",
    faq2Q: "Bagaimana cara membuka aplikasi pada instalasi pertama kali?",
    faq2A: "Karena didistribusikan di luar App Store, macOS akan memunculkan dialog Gatekeeper standar pada peluncuran pertama. Cukup Klik Kanan (atau Control + Klik) ikon LuminaTweak Glass di folder Applications, lalu pilih 'Open' (Buka). Anda hanya perlu melakukannya satu kali!",
    faq3Q: "Apakah aplikasi ini aman dan tidak akan merusak macOS saya?",
    faq3A: "Sangat aman. LuminaTweak Glass 100% mematuhi arsitektur keamanan macOS (SIP-Safe). Kami hanya menggunakan API resmi Apple (defaults write dan killall), tanpa pernah memodifikasi kernel extensions (kext) atau partisi terproteksi. Selain itu, setiap tweak dilengkapi tombol 1-Click 'Kembalikan ke Setelan Bawaan Pabrik'.",
    faq4Q: "Bisakah saya memindahkan lisensi jika membeli laptop Mac baru?",
    faq4A: "Ya, tentu saja! Anda dapat dengan mudah menonaktifkan lisensi pada Mac lama dan mengaktifkannya di Mac baru langsung melalui menu lisensi di dalam aplikasi sesuai kuota lisensi yang Anda beli.",
    ctaLemonHeader: "DISTRIBUSI RESMI GLOBAL • LEMON SQUEEZY MERCHANT OF RECORD",
    ctaProdTitle: "Siap Mengoptimalkan Pengalaman macOS Anda?",
    ctaProdDesc: "Dapatkan LuminaTweak Glass Edition via Lemon Squeezy mulai $39 (Launch Special) atau uji coba simulator interaktif live kami.",
    ctaBuyPaddle: "Cari di Paddle ($39 - $99)",
    ctaBuyLemon: "Beli di Lemon Squeezy ($39 - $99)",
    ctaContactSales: "Konsultasi / Kemitraan Lisensi",

    // Principles Section
    principlesTag: "STANDAR KERJA",
    principlesTitle: "Prinsip Operasional Kami",
    principlesDesc: "Menjaga kualitas teknis dan reliabilitas sistem dalam setiap inisiatif pengembangan.",
    prin1Title: "Efisiensi & Skalabilitas",
    prin1Desc: "Memilih teknologi yang tepat guna tanpa kompleksitas yang tidak dibutuhkan, memastikan sistem ringan dan mudah dikembangkan.",
    prin2Title: "Keamanan & Stabilitas",
    prin2Desc: "Menerapkan standar keamanan data mendasar, validasi input yang ketat, dan penanganan exception yang menyeluruh.",
    prin3Title: "Penyampaian Tepat Waktu",
    prin3Desc: "Manajemen siklus hidup proyek yang transparan dengan milestone yang terukur serta bebas dari ekspektasi fiktif.",

    // Contact Section
    contactTag: "KOMUNIKASI RESMI",
    contactTitle: "Hubungi & Penjajakan Kerjasama",
    contactDesc: "Semua info lebih lanjut, verifikasi entitas, maupun konsultasi proyek diarahkan langsung ke kanal resmi kami.",
    contactLead: "Kami menyambut baik diskusi seputar proyek kemitraan rekayasa perangkat lunak, maupun kebutuhan verifikasi korporasi.",
    
    chanWaLbl: "WhatsApp Resmi",
    chanMailLbl: "Email Resmi",
    chanLocLbl: "Domisili Operasional",
    chanLocVal: "Jawa Barat, Indonesia",

    btnCopy: "Salin",
    btnDirectOpen: "Buka Langsung",

    // Inquiry Helper Card
    inquiryTitle: "Kirim Pesan Penjajakan",
    inquirySubtitle: "Tuliskan kebutuhan Anda, pilih jalur pengiriman cepat via WhatsApp atau Email:",
    lblFormName: "Nama Anda / Entitas:",
    placeholderName: "Contoh: Budi Santoso (PT Mitra Digital)",
    lblFormSubject: "Subjek Diskusi:",
    placeholderSubject: "Contoh: Penjajakan Kolaborasi Game / Perangkat Lunak",
    lblFormMsg: "Pesan Singkat:",
    placeholderMsg: "Jelaskan ringkasan kebutuhan atau hal yang ingin didiskusikan...",
    btnSendWa: "Kirim via WhatsApp",
    btnSendMail: "Kirim via Email",

    // Footer
    footerBrandDesc: "PT Reka Saujana Falah — Studio rekayasa perangkat lunak berkedudukan di Jawa Barat, Indonesia. Berdiri tahun 2026.",
    footerNavTitle: "Navigasi Cepat",
    footerPoliciesTitle: "Kebijakan & Legal",
    footerTerms: "Syarat & Ketentuan Layanan",
    footerPrivacyLink: "Kebijakan Privasi",
    footerRefund: "Kebijakan Pengembalian Dana",
    footerPricingLink: "Halaman Harga Resmi",
    footerLegalTitle: "Kepatuhan & Kontak",
    footerCopyright: "© 2026 PT Reka Saujana Falah. Hak cipta dilindungi undang-undang.",
    footerPrivacy: "Kebijakan Privasi & Kepatuhan",
    toastCopied: "Teks berhasil disalin ke papan klip!"
  },

  en: {
    // Meta & Head
    pageTitle: "PT Reka Saujana Falah | Software Engineering Studio & AI-Assisted App Development",

    // Header & Navigation
    navHome: "Home",
    navAbout: "About Us",
    navServices: "Services & Solutions",
        navLuminaParent: "LuminaTweak Glass",
    navLuminaOverview: "Overview & Features",
    navLuminaDemo: "1:1 Live Simulator ↗",
    navLuminaPricing: "Pricing & Licensing",
    navLuminaPaddle: "Paddle Store (Coming Soon) ↗",
    navLuminaEnterprise: "Enterprise Fleet",
    navRaudhahParent: "Raudhah App",
    navRaudhahOverview: "Overview & Digital Waqf",
    navRaudhahShowcase: "Official Showcase & Guide ↗",
    navRaudhahPaddle: "Paddle Gateway (Coming Soon) ↗",
    navRaudhahEditions: "Lite vs Full Editions",
    navRaudhahDownload: "Download ($0 / Gift)",
    navCompanyParent: "Company & Legal",
    navPaddleMoR: "Paddle MoR Verification ↗",
    paddleCalloutTitle: "Paddle.com Merchant of Record Integration — Under Verification Review",
    paddleCalloutDesc: "PT Reka Saujana Falah is finalizing official merchant verification with Paddle.com to support global multi-currency checkout. Official price catalogs ($39 Plus, $59 Pro, $99 Power Pack) and compliance specifications are live and inspectable on our dedicated Paddle Portal.",
    paddleStatusPill: "Paddle.com MoR (Verification in Progress)",
    btnPaddlePortal: "Explore Paddle Portal (Coming Soon) ↗",
    btnRaudhahPaddleCS: "Paddle Gateway (Coming Soon) ↗",
    badgePaddleCS: "Paddle.com MoR (Coming Soon / In Review)",
    rGalleryTag: "AUTHENTIC IN-APP SCREENSHOTS",
    rGalleryTitle: "Explore Raudhah's Real User Interface",
    rScr1Title: "1. Qur'an Word-by-Word & Tajweed",
    rScr1Desc: "Surah Al-Kahf with grammatical roots, phonetic tajweed colors & smooth auto-scroll.",
    rScr2Title: "2. 62,169 Hadiths (Kutubut Tis'ah)",
    rScr2Desc: "Shahih Bukhari, Muslim, Abu Daud with authenticity classification & word breakdown.",
    rScr3Title: "3. 3D Visual Hajj & Umrah Simulator",
    rScr3Desc: "Interactive satellite tracking of Mataf Kaaba, Mina, Arafah with ritual checklists & prayers.",
    rScr4Title: "4. Automated Faraidh Inheritance",
    rScr4Desc: "Estate calculation (Tirkah), funeral expenses, debt settlement & Shariah shares.",
    rScr5Title: "5. Audio Murottal & Muraja'ah",
    rScr5Desc: "15 world-renowned reciters (Mishary Al-Afasy) with flexible ayah repetition (1-30x).",
    rScr6Title: "6. Sifat Shalat & Hisnul Muslim",
    rScr6Desc: "Prophetic prayer recitations from Takbir to Salam, plus morning/evening adhkar with digital tasbih.",
    btnRaudhahLemon: "macOS DMG & PC ($0 / Gift)",
    btnRaudhahPlayStore: "Get on Google Play Store ↗",
    navProducts: "LuminaTweak Glass",
    navRaudhah: "Raudhah App",
    navRaudhahShowcase: "Raudhah Showcase",
    navRaudhahPlayStore: "Google Play Store (Android) ↗",
    navRaudhahMacPc: "macOS DMG & PC ($0 / Gift) ↗",
    navJadwalParent: "Prayer Times, Qibla, & Fasting",
    navJadwalOverview: "Overview & Features",
    navJadwalPlayStore: "Google Play Store (Android) ↗",
    navJadwalPrivacy: "Privacy Policy (Play Console) ↗",
    navJadwalTerms: "Terms of Service ↗",
    jadwalTag: "100% FREE & AD-FREE • ANDROID 7.0+ • THOUSANDS OF CITIES",
    jadwalTitlePrefix: "Prayer Times, Qibla, & Fasting —",
    jadwalTitleGradient: "Adzan, Qibla Compass, Sunnah Fasting & Widgets",
    jadwalDesc: "Prayer Times, Qibla, & Fasting is a compact, accurate, ad-free daily worship companion that works 100% offline, inshaAllah, across thousands of cities worldwide.",
    jadwalCardTitle: "Prayer Times, Qibla, & Fasting",
    jadwalPlatformMeta: "Android 7.0+",
    jadwalCardBody: "No ads, no accounts, and no personal data tracking. GPS coordinates are processed strictly on your device.",
    jadwalFeatureImg: "assets/images/jadwal-sholat-feature-en.jpg",
    jadwalFeatureAlt: "Prayer Times, Qibla, & Fasting Feature Graphic",
    btnJadwalPlayStore: "Get on Google Play Store ↗",
    btnJadwalPrivacy: "Privacy Policy (Play Console) ↗",
    btnJadwalTerms: "Terms of Service ↗",
    jFeat1Title: "Astronomical Prayer Times",
    jFeat1Desc: "Aladhan server sync with a local astronomical calculation backup supporting 22 global methods, automatic High-Latitude adjustment for Europe and northern regions, GPS auto-detect, and offline city search.",
    jFeat2Title: "Qibla Compass",
    jFeat2Desc: "The compass ring lights up emerald green when aligned toward the Qibla, inshaAllah, with tilt-independent sensor fusion and True North correction.",
    jFeat3Title: "Adzan & Iqomah",
    jFeat3Desc: "Brief Adzan and Iqomah reminders with customizable countdowns for each prayer time, plus automatic Mosque Silent Mode.",
    jFeat4Title: "Home Widgets & 15 Languages",
    jFeat4Desc: "Full (mini Qibla compass & live seconds countdown), Simple, and Mosque Desk widgets in 5 color themes, plus Solar Arc & Sunnah Fasting widgets and 15 languages (including RTL Arabic, Urdu, and Persian).",
    jFeat5Title: "Sunnah Fasting Reminder",
    jFeat5Desc: "Track and receive reminders for Ayyamul Bidh, Monday & Thursday, Shawwal (6-day tracker), Dawud, and Dzulhijjah & Arafah fasting with Iftar supplication.",
    jScrHeading: "App Interface Preview",
    jScr1Title: "1. Prayer & Sunnah Schedule",
    jScr1Desc: "Live countdown to the next prayer, daily prayer tracker, Sunnah & extra times (Imsak, Sunrise, Dhuha, Tahajjud), and post-Adhan supplication.",
    jScr2Title: "2. 2D & AR Qibla Compass",
    jScr2Desc: "Kaaba alignment indicator with gentle haptic feedback, sensor calibration tips, and global Rashdul Qiblah dates.",
    jScr3Title: "3. Adhan & Iqamah Alerts",
    jScr3Desc: "Multiple prayer alert tones, customizable Iqamah countdown per prayer, and automatic silent mode at the mosque.",
    jScr4Title: "4. Widget Themes & Hijri Sync",
    jScr4Desc: "Choose from 5 widget themes, toggle visible prayer times, and fine-tune Hijri date / Isbat adjustment.",
    jScr5Title: "5. Multi-City Home Widgets",
    jScr5Desc: "Full-page Mosque Desk widget with world city clocks alongside a sleek compact home screen widget.",
    jScr6Title: "6. Sunnah Fasting & Iftar Dua",
    jScr6Desc: "Reminders for Ayyamul Bidh, Monday & Thursday, Shawwal 6-day tracker, Dawud fasting, Dzulhijjah & Arafah, plus the Iftar supplication.",
    jScr7Title: "7. Fasting & Solar Arc Widgets",
    jScr7Desc: "Sunnah fasting home screen widget, live solar arc / sun position curve widget, and full prayer countdown widget.",
    raudhahTag: "DIGITAL WAQF • 100% FREE & AD-FREE • NO SUBSCRIPTIONS",
    raudhahTitlePrefix: "Raudhah —",
    raudhahTitleGradient: "Islamic Worship & Sacred Knowledge Companion",
    raudhahDesc: "Comprehensive, 100% ad-free & offline Islamic companion. Featuring Holy Qur'an 30 Juz word-by-word with dynamic tajweed, 62,169 Hadiths of 9 Imams, Sifat Shalat Nabi, Hisnul Muslim adhkar, 3D Hajj simulator, and automated Faraidh inheritance engine. Available on Google Play Store for Android, as well as native macOS (DMG) and Windows PC on Lemon Squeezy.",
    raudhahCardTitle: "A Digital Waqf for Muslims & Seekers of Sacred Knowledge",
    raudhahCardBody: "Raudhah is engineered with zero ads, zero recurring subscriptions, and a pure offline-first architecture. Available directly on <strong>Google Play Store</strong> for instant Android installation, plus native <strong>macOS (.dmg)</strong> and <strong>Windows PC (.exe/.zip)</strong> on Lemon Squeezy ($0 / Voluntary Gift). Available in <strong>Lite Edition (~40 MB)</strong> for storage efficiency and <strong>Full Offline Edition (~193 MB)</strong> featuring the complete 62,169 Hadiths and classical Tafsir libraries.",
    raudhahCardGiftNotice: "<strong>Integrity & Appreciation Note:</strong><br>This application is 100% FREE (download directly on Google Play Store or enter 0 in the price field on Lemon Squeezy). If you wish to convey a gift / token of gratitude for the technological craftsmanship invested, you may voluntarily include any amount via Lemon Squeezy or through the in-app appreciation menu (purely as a gift / appreciation, not an infak or charity).",
    btnRaudhahShowcase: "Open Full Raudhah Showcase →",
    rFeat1Title: "Word-by-Word Tafsir & Color Tajweed",
    rFeat1Desc: "Complete 114 Surahs word-by-word with grammatical breakdown, phonetic color tajweed, smooth auto-scroll, and esteemed classical commentaries (Ibn Kathir, As-Sa'di, Muyassar).",
    rFeat2Title: "62,169 Hadiths of 9 Major Imams",
    rFeat2Desc: "Complete offline compendiums of Sahih al-Bukhari, Muslim, Abu Daud, Tirmidzi, Nasa'i, Ibn Majah, Ahmad, Malik, and Darimi with instant keyword search.",
    rFeat3Title: "Interactive 3D Visual Hajj Simulator",
    rFeat3Desc: "Dynamic 3D satellite tracking covering Masjidil Haram (Mataf Kaaba), Mina, Arafah, and Muzdalifah with complete ritual checklists and verified supplications.",
    rFeat4Title: "Automated Faraidh Inheritance Engine",
    rFeat4Desc: "Shariah-compliant mathematical calculation of itemized estates according to the 4 schools of jurisprudence, debt deductions, and legal shares for Ashab al-Furud.",
    navPricing: "Pricing & Licensing",
    navEnterprise: "Enterprise",
    navTerms: "Terms",
    navPrivacy: "Privacy",
    navRefund: "Refund Policy",
    navPrinciples: "Core Principles",
    navVerification: "Entity Verification",
    navContact: "Contact",
    btnHeaderCta: "Contact Us",

    // Hero Section
    heroBadge: "Officially Registered Entity • Established 2026 • West Java, ID",
    heroTitlePrefix: "Engineering Interactive Experiences &",
    heroTitleGradient: "Future-Ready Software",
    heroTitleSuffix: "Opportunities",
    heroSubtitle: "PT Reka Saujana Falah focuses on unified, efficient, and functional computer/mobile programming, as well as video game software engineering and game-supporting software.",
    heroCtaPrimary: "Contact & Inquire",
    heroCtaSecondary: "Explore Capabilities",

    // Hero Metrics (Gambar 2 removed)
    metric1Val: "2026",
    metric1Lbl: "Year Established",
    metric2Val: "2 SECTORS",
    metric2Lbl: "ISIC/KBLI Classifications",
    metric4Val: "MULTI-PLATFORM",
    metric4Lbl: "Delivery Capability",

    // About Section
    aboutTag: "CORPORATE OVERVIEW",
    aboutTitle: "Engineering Rigor & Sustainable Software Foundations",
    aboutDesc: "Official corporate summary designed for regulatory compliance, international directory accreditation (D-U-N-S), and strategic partnerships.",
    aboutLead: "PT Reka Saujana Falah is an independent digital technology enterprise established in 2026 in West Java, Indonesia.",
    aboutBody: "We integrate pragmatic software architecture disciplines with the power of Artificial Intelligence (AI) as a development accelerator. Our primary operations span the complete modern application development lifecycle and custom digital solutions for industry needs—grounded entirely in verifiable, measured execution without inflated claims.",
    
    pillar1Title: "AI Synergy & Systems Logic",
    pillar1Desc: "Directing and optimizing AI technologies to assemble efficient, functional, and easily maintainable application structures.",
    pillar2Title: "Functional Design",
    pillar2Desc: "Prioritizing pragmatic problem solving through application performance efficiency and responsive user experience.",

    // D-U-N-S Compliance Card
    verifyCardBadge: "D-U-N-S® COMPLIANCE READY",
    verifyItem1Lbl: "Legal Business Name",
    verifyItem1Val: "PT Reka Saujana Falah",
    verifyItem2Lbl: "Year of Establishment",
    verifyItem2Val: "2026",
    verifyItem3Lbl: "Standard Industry Classification (KBLI)",
    verifyItem3Val: "62014 & 62019",
    verifyItem4Lbl: "Domicile",
    verifyItem4Val: "West Java, Indonesia",
    verifyItem5Lbl: "Official Communication Channels",
    verifyItem5Val: "Verified Corporate Email & WhatsApp",
    verifyFooterText: "Corporate records structured for Dun & Bradstreet D-U-N-S validation review.",

    // Services Section (Gambar 3 Update)
    servicesTag: "CORE CAPABILITIES",
    servicesTitle: "Digital Solutions & Application Development",
    servicesDesc: "A practical and efficient approach to building functional applications powered by Artificial Intelligence (AI) technology.",
    
    service1Title: "AI-Assisted Application Development",
    service1Desc: "Designing and building functional applications by maximizing AI as a core development tool. We streamline technical processes from foundational logic structuring into production-ready digital products.",
    s1Cap1: "Practical concept formulation and rapid application prototyping focused on real needs.",
    s1Cap2: "Utilizing AI to accelerate scaffolding and core app functions without tedious manual coding.",
    s1Cap3: "Optimizing digital workflows to be faster, efficient, and precisely targeted.",

    service2Title: "Digital Solutions & Utility Applications",
    service2Desc: "Delivering targeted custom applications to streamline data management, automate routine tasks, or empower everyday operational workflows.",
    s2Cap1: "Development of web or desktop applications oriented towards practical user utility.",
    s2Cap2: "Automation of data workflows and recurring operational tasks.",
    s2Cap3: "Customization of accessible foundational systems that are easy to operate and maintain.",

    // Commercial Product: LuminaTweak Glass (Lemon Squeezy Official Channel - Paddle Pending/Hidden)
    prodTag: "OFFICIAL COMMERCIAL PRODUCT • SOLD ON LEMON SQUEEZY",
    prodTitlePrefix: "LuminaTweak Glass Edition —",
    prodTitleGradient: "Ultimate macOS Deep Customizer",
    prodDesc: "The next-generation macOS deep customizer featuring GPU-accelerated liquid frosted glass, 2,300+ curated system tweaks across 11 core categories, a 1:1 real-time interactive simulator, and official lifetime licensing on Lemon Squeezy.",
    badgeSip: "100% SIP-Safe (defaults write)",
    badgeTweaks: "2,300+ Tweaks • 382+ Domains",
    badgeBattery: "Near-Zero Battery Shield",
    badgeSim: "1:1 Live Interactive Simulator",
    badgeLangs: "12 UI Languages & RTL",
    badgePaddle: "Official Lifetime License on Paddle",
    badgeLemon: "Official Lifetime License on Lemon Squeezy",
    badgeRevert: "1-Click Revert to Default",
    tabSimulator: "1:1 Simulator & Tweak Engine",
    tabCategories: "11 Categories & 2,300+ Tweaks",
    tabBattery: "Near-Zero Battery & Power",
    tabPricing: "Lemon Squeezy License & Tiers",
    tabArabic: "12 Languages & Arabic RTL",
    capSimulator: "1:1 Live Interactive macOS Simulator: preview Dock animations, transparency, drop shadows, and hidden dotfiles instantly before applying to your system.",
    capCategories: "Comprehensive matrix of 11 system categories (Dock, Finder, Windowing, Safari, Keyboard, Screenshots, Hardware, Terminal, Xcode Lab, Battery, Security) with instant search filtering.",
    capBattery: "Hardware protection engine: Deep Sleep Near-Zero Mode stops overnight battery drain while shut down or asleep, and Lid-Open AutoBoot Killer prevents automatic startup upon opening MacBook lid.",
    capPricing: "Official LuminaTweak Glass PRO activation modal featuring Lemon Squeezy license verification, machine binding, and 3 lifetime tiers: Plus ($39), Pro 3-Macs ($59), and Power Pack ($99).",
    capArabic: "Complete 12-language international support with native Right-to-Left (RTL) rendering for Arabic (العربية) and instant live switching across English, Indonesian, Japanese, German, Spanish, French, Simplified Chinese, Korean, Portuguese, Italian, and Russian.",
    prodFeat1Title: "2,300+ Curated macOS Tweaks & Near-Zero Battery Shield",
    prodFeat1Desc: "Unlock thousands of hidden performance optimizations across Dock, Finder, Windowing, Safari, Keyboard, and Xcode Lab, plus next-level power protection: Deep Sleep Near-Zero Mode and Lid-Open AutoBoot Killer.",
    prodFeat2Title: "Real-Time 1:1 Interactive macOS Simulator",
    prodFeat2Desc: "Never fly blind. Test dock delay, minimize animations (Genie/Scale/Suck), key repeat latency, and Finder hidden dotfiles inside an interactive virtual Mac before touching any system file.",
    prodFeat3Title: "Universal Registry & Plist Inspector (382+ Domains)",
    prodFeat3Desc: "Safely explore and manage your Mac's internal configuration registry. Real-time indexing of 382+ registered macOS domains with zero terminal complexity.",
    prodFeat4Title: "100% SIP-Safe & 1-Click Revert to Default",
    prodFeat4Desc: "Built exclusively on native Apple defaults write and system preference APIs. Zero kernel extensions or SIP partition tampering, complete with 1-click revert to factory stock.",
    prodSpecsTitle: "Technical Specifications & Multi-Language Support",
    prodSpecLangTitle: "12 Integrated Interface Languages (Incl. RTL)",
    prodSpecLangDesc: "Switch UI language on the fly: English, Bahasa Indonesia, العربية (Arabic RTL), 日本語, Deutsch, Español, Français, 简体中文, 한국어, Português, Italiano, and Русский.",
    prodSpecCompTitle: "macOS Operating System Compatibility",
    prodSpecCompDesc: "macOS 15 Sequoia • macOS 14 Sonoma • macOS 13 Ventura • macOS 12 Monterey.",
    prodSpecArchTitle: "Hardware Architecture",
    prodSpecArchDesc: "Native Apple Silicon (M1, M2, M3, M4 series) & Intel Core 64-bit Macs.",
    prodSpecDistTitle: "Official Installer Package",
    prodSpecDistDesc: "Official macOS .dmg Installer (47 MB - UDZO APFS) with instant drag-and-drop to Applications and setup guide.",
    storeStatusText: "Store Listing & Search Guide",
    storeHeading: "Officially Available via Lemon Squeezy (Global MoR)",
    storeSearchHint: "LuminaTweak Glass Edition is distributed globally through Lemon Squeezy as our official Merchant of Record (MoR). You can easily purchase licenses securely through our Lemon Squeezy store.",
    searchKeywordsLabel: "Official Store Search Keyword:",
    btnCopySearch: "Copy Keyword",
    btnSearchPaddle: "Search on Paddle",
    btnSearchLemon: "Get on Lemon Squeezy",
    btnEarlyAccess: "Early Access Inquiry",
    pricingTag: "OFFICIAL PRICING & LICENSING",
    pricingTitle: "Simple, Honest Lifetime Pricing via Lemon Squeezy",
    pricingDesc: "Zero recurring subscriptions. Buy once, keep it forever. Instant license key delivery directly to your inbox via Lemon Squeezy.",
    tier1Discount: "SAVE $10 — LAUNCH SPECIAL",
    tier1Title: "Plus Edition",
    tier1Sub: "1 Mac Device License",
    tier1Orig: "$49",
    tier1Save: "Save $10 — Launch Special Deal",
    tier1Desc: "Perfect for solo developers, UI/UX designers, and students.",
    tier1Feat1: "Full Access to 2,300+ Curated Tweaks",
    tier1Feat2: "1:1 Live Interactive Simulator",
    tier1Feat3: "12 Global UI Languages & RTL Matrix",
    tier1Feat4: "1 Mac Device Activation",
    tier1BtnPaddle: "Paddle ($39) • In Review ↗",
    tier1Btn: "Get via Lemon Squeezy ($39)",
    tier2Discount: "SAVE $20 — MOST POPULAR",
    tier2Title: "Pro Edition",
    tier2Badge: "MOST POPULAR",
    tier2Sub: "3 Mac Devices License",
    tier2Orig: "$79",
    tier2Save: "Save $20 — Most Popular Choice",
    tier2Desc: "Most popular choice for MacBook, Mac mini, and Mac Studio multi-desk setups.",
    tier2Feat1: "Everything in Plus Edition Included",
    tier2Feat2: "Simultaneous 3 Mac Activations",
    tier2Feat3: "Near-Zero Battery Shield & Lid-Wake Killer",
    tier2Feat4: "Automated .sh Shell Script Export & Revert",
    tier2BtnPaddle: "Paddle ($59) • In Review ↗",
    tier2Btn: "Get via Lemon Squeezy ($59)",
    tier3Discount: "SAVE $50 — BEST DEVELOPER VALUE",
    tier3Title: "Power Pack",
    tier3Sub: "Up to 5 Mac Devices License",
    tier3Orig: "$149",
    tier3Save: "Save $50 — Best Value for Multi-Mac",
    tier3Desc: "For power users, home labs, small design studios, and multi-Mac setups.",
    tier3Feat1: "All Pro Tweaks & Domain Plist Inspector",
    tier3Feat2: "Up to 5 Mac Devices Activations",
    tier3Feat3: "Full Custom Automation Script Engine",
    tier3Feat4: "Offline License Validation & Machine Migration",
    tier3BtnPaddle: "Paddle ($99) • In Review ↗",
    tier3Btn: "Get via Lemon Squeezy ($99)",
    guar1: "30-Day Money-Back Guarantee",
    guar2: "Instant Delivery to Your Inbox",
    guar3: "Transferable License to New Mac",
    guar4: "Secure Global Checkout via Lemon Squeezy (MoR)",
    faqTag: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Frequently Asked Questions About LuminaTweak Glass",
    faq1Q: "Why isn't LuminaTweak on the Mac App Store?",
    faq1A: "Apple strictly forbids App Store applications from executing defaults write or modifying system plists due to sandbox restrictions. Distributing directly via DMG is the only way to grant you full control over macOS's hidden engine.",
    faq2Q: "How do I open the app on first launch?",
    faq2A: "Because LuminaTweak is distributed outside the App Store, macOS will display a standard Gatekeeper prompt on the first launch. Simply Right-Click (or Control + Click) LuminaTweak Glass in your Applications folder and choose Open. You only need to do this once!",
    faq3Q: "Can I break my Mac with this app?",
    faq3A: "No. LuminaTweak Glass only uses official Apple defaults, killall, and system preferences APIs. It never touches system kernel extensions (kexts) or protected SIP partitions. Every single tweak includes a 1-click 'Revert to Default' button.",
    faq4Q: "Can I transfer my license to a new Mac?",
    faq4A: "Yes! You can easily deactivate your license on your old Mac and activate it on your new machine directly within the app according to your license quota.",
    ctaLemonHeader: "OFFICIAL GLOBAL DISTRIBUTION • LEMON SQUEEZY MERCHANT OF RECORD",
    ctaProdTitle: "Ready to Supercharge Your Mac Experience?",
    ctaProdDesc: "Get LuminaTweak Glass Edition via Lemon Squeezy starting at $39 (Launch Special) or test drive our live web simulator.",
    ctaBuyPaddle: "Search on Paddle ($39 - $99)",
    ctaBuyLemon: "Get on Lemon Squeezy ($39 - $99)",
    ctaContactSales: "Enterprise Licensing Inquiry",

    // Principles Section
    principlesTag: "STANDARDS",
    principlesTitle: "Our Operational Principles",
    principlesDesc: "Ensuring uncompromising technical quality, system durability, and realistic delivery benchmarks.",
    prin1Title: "Efficiency & Scalability",
    prin1Desc: "Selecting the right tool for the job without unnecessary architectural bloat, ensuring lean and maintainable runtimes.",
    prin2Title: "Robustness & Security",
    prin2Desc: "Applying sound defensive programming practices, strict data validation, and resilient error recovery.",
    prin3Title: "Pragmatic Delivery",
    prin3Desc: "Predictable development lifecycles anchored to realistic deliverables without hype or inflated promises.",

    // Contact Section
    contactTag: "OFFICIAL CHANNELS",
    contactTitle: "Contact & Partnership Inquiries",
    contactDesc: "All business inquiries, enterprise partnerships, and corporate verification checks are routed to our direct official lines.",
    contactLead: "We welcome direct correspondence regarding software engineering partnerships and corporate verification inquiries.",
    
    chanWaLbl: "Official WhatsApp",
    chanMailLbl: "Official Email",
    chanLocLbl: "Operational Base",
    chanLocVal: "West Java, Indonesia",

    btnCopy: "Copy",
    btnDirectOpen: "Direct Open",

    // Inquiry Helper Card
    inquiryTitle: "Send a Direct Inquiry",
    inquirySubtitle: "Draft your inquiry below and dispatch directly via WhatsApp or Email:",
    lblFormName: "Your Name / Organization:",
    placeholderName: "e.g. Alex Johnson (Global Tech Ltd)",
    lblFormSubject: "Inquiry Topic:",
    placeholderSubject: "e.g. Software Partnership / Digital Inquiry",
    lblFormMsg: "Inquiry Details:",
    placeholderMsg: "Describe your project requirements or the nature of your inquiry...",
    btnSendWa: "Dispatch via WhatsApp",
    btnSendMail: "Dispatch via Email",

    // Footer
    footerBrandDesc: "PT Reka Saujana Falah — Software engineering studio based in West Java, Indonesia. Founded in 2026.",
    footerNavTitle: "Quick Navigation",
    footerPoliciesTitle: "Legal & Policies",
    footerTerms: "Terms of Service",
    footerPrivacyLink: "Privacy Policy",
    footerRefund: "Refund Policy",
    footerPricingLink: "Official Pricing Page",
    footerLegalTitle: "Compliance & Inquiries",
    footerCopyright: "© 2026 PT Reka Saujana Falah. All rights reserved.",
    footerPrivacy: "Corporate Compliance & D-U-N-S Ready",
    toastCopied: "Copied to clipboard successfully!"
  }
};

// Global App State
let currentLang = localStorage.getItem('rsf_lang') || 'en';

// Initialize DOM Events
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initHeaderScroll();
  initMobileMenu();
  initCopyButtons();
  initInquiryDispatcher();
  initShowcaseTabs();
  initImageLightbox();
});

/**
 * Initialize Language Engine
 */
function initLanguage() {
  setLanguage(currentLang);

  // Bind Switcher Buttons
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const selected = e.target.getAttribute('data-lang');
      if (selected && selected !== currentLang) {
        setLanguage(selected);
      }
    });
  });
}

/**
 * Apply selected language to all data-i18n elements
 */
function setLanguage(lang) {
  if (!translations[lang]) lang = 'en';
  currentLang = lang;
  localStorage.setItem('rsf_lang', lang);
  document.documentElement.lang = lang;

  const dict = translations[lang];

  // Update Page Title
  if (dict.pageTitle) {
    document.title = dict.pageTitle;
  }

  // Update all text nodes
  const translatableElements = document.querySelectorAll('[data-i18n]');
  translatableElements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // Update input placeholders
  const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
  placeholderElements.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // Update localized image sources
  const srcElements = document.querySelectorAll('[data-i18n-src]');
  srcElements.forEach(el => {
    const key = el.getAttribute('data-i18n-src');
    if (dict[key]) {
      el.setAttribute('src', dict[key]);
    }
  });

  // Update localized image alt text
  const altElements = document.querySelectorAll('[data-i18n-alt]');
  altElements.forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (dict[key]) {
      el.setAttribute('alt', dict[key]);
    }
  });

  // Update active state of buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

/**
 * Sticky Header Scroll State
 */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  const scrollHandler = () => {
    if (window.scrollY > 25) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', scrollHandler, { passive: true });
  scrollHandler();
}

/**
 * Mobile Navigation Menu
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
    const isExpanded = drawer.classList.contains('open');
    toggleBtn.setAttribute('aria-expanded', isExpanded);
  });

  // Close on nav link click
  drawer.querySelectorAll('.nav-item-link').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  });
}

/**
 * Copy to Clipboard with Toast Notification
 */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('[data-copy-target]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetText = btn.getAttribute('data-copy-target');
      if (targetText) {
        navigator.clipboard.writeText(targetText).then(() => {
          showToast(translations[currentLang].toastCopied);
        }).catch(() => {
          // Fallback
          const ta = document.createElement('textarea');
          ta.value = targetText;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showToast(translations[currentLang].toastCopied);
        });
      }
    });
  });
}

/**
 * Toast Feedback Popup
 */
function showToast(msg) {
  let toast = document.querySelector('.toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>✓</span> <span>${msg}</span>`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/**
 * Interactive Contact Dispatcher (WhatsApp & Email Direct Generator)
 */
function initInquiryDispatcher() {
  const nameInput = document.getElementById('inquiryName');
  const subjectInput = document.getElementById('inquirySubject');
  const msgInput = document.getElementById('inquiryMessage');
  const btnWa = document.getElementById('btnDispatchWa');
  const btnEmail = document.getElementById('btnDispatchEmail');

  const officialEmail = "admin@rekasaujanafalah.com";
  const mirrorEmails = [
    "golongankuwayuhan@gmail.com",
    "buatlainlainsaja@gmail.com",
    "buatopenaisaja@gmail.com"
  ];
  const officialPhoneClean = "6289601014132"; // +62 896-0101-4132

  if (btnWa) {
    btnWa.addEventListener('click', (e) => {
      e.preventDefault();
      const sender = nameInput ? nameInput.value.trim() : "";
      const subject = subjectInput ? subjectInput.value.trim() : "";
      const body = msgInput ? msgInput.value.trim() : "";

      let text = `Halo PT Reka Saujana Falah,\n\n`;
      if (sender) text += `Nama / Entitas: ${sender}\n`;
      if (subject) text += `Topik: ${subject}\n\n`;
      if (body) {
        text += `Pesan:\n${body}\n\n`;
      } else {
        text += `Saya ingin mengajukan pertanyaan / penjajakan kerjasama.\n\n`;
      }
      text += `Terima kasih.`;

      const encoded = encodeURIComponent(text);
      const waUrl = `https://wa.me/${officialPhoneClean}?text=${encoded}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (btnEmail) {
    btnEmail.addEventListener('click', (e) => {
      e.preventDefault();
      const sender = nameInput ? nameInput.value.trim() : "";
      const subject = subjectInput && subjectInput.value.trim() ? subjectInput.value.trim() : "Penjajakan Kerjasama / Inquiry - PT Reka Saujana Falah";
      const body = msgInput ? msgInput.value.trim() : "";

      let emailBody = `Halo Tim PT Reka Saujana Falah,\n\n`;
      if (sender) emailBody += `Pengirim: ${sender}\n\n`;
      if (body) {
        emailBody += `Pesan:\n${body}\n\n`;
      } else {
        emailBody += `Saya tertarik untuk melakukan penjajakan kerjasama dengan PT Reka Saujana Falah.\n\n`;
      }
      emailBody += `Salam,\n${sender || "Rekan Bisnis"}`;

      const bccParam = mirrorEmails.length > 0 ? `&bcc=${encodeURIComponent(mirrorEmails.join(','))}` : "";
      const mailtoUrl = `mailto:${officialEmail}?subject=${encodeURIComponent(subject)}${bccParam}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;
    });
  }
}

/**
 * Interactive Showcase Tabs (LuminaTweak Glass Screenshots)
 */
function initShowcaseTabs() {
  const tabs = document.querySelectorAll('.gallery-tab');
  const slides = document.querySelectorAll('.gallery-slide');
  if (!tabs.length || !slides.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab-target');
      if (!target) return;

      // Update Tab Buttons
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Update Slides
      slides.forEach(slide => {
        slide.classList.remove('active');
      });
      const targetSlide = document.getElementById(`slide-${target}`);
      if (targetSlide) {
        targetSlide.classList.add('active');
      }
    });
  });
}

/**
 * Image Lightbox Modal for Hi-Res Screenshots
 */
function initImageLightbox() {
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxCloseBtn');
  const backdrop = lightbox ? lightbox.querySelector('.lightbox-backdrop') : null;
  const triggers = document.querySelectorAll('[data-lightbox-src]');

  if (!lightbox || !lightboxImg) return;

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox-src');
      const img = trigger.querySelector('img');
      const alt = img ? img.getAttribute('alt') : 'Screenshot';
      const captionEl = trigger.closest('.gallery-slide') ? trigger.closest('.gallery-slide').querySelector('.slide-caption p') : null;
      
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      if (lightboxCaption) {
        lightboxCaption.textContent = captionEl ? captionEl.textContent.trim() : alt;
      }
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}

