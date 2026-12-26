/* Data konten Portofolio Pixel — disalin dari portofolio_minimalist/js/data.js */
const IMG = "assets/images/";

const PROFILE = {
  name: "Oktova Yoga Praditia Samosir",
  shortName: "Oktova Samosir",
  role: {
    id: "Data Analyst & Fullstack Developer",
    en: "Data Analyst & Fullstack Developer",
  },
  year: "2026",
  // Foto potret utama berlatar transparan (PNG)
  portrait: IMG + "oktovaaaaa_formal.png",
  cv: "https://drive.google.com/drive/folders/1-AQ9YRWeU6x5Xaz00gDFYZzPXlIpuB2w?usp=sharing",
  location: {
    id: "Balige, Toba, Sumatera Utara",
    en: "Balige, Toba, North Sumatra",
  },
  campus: {
    id: "Institut Teknologi Del — D3 Teknologi Informasi",
    en: "Institut Teknologi Del — Diploma in Information Technology",
  },
  status: {
    id: "Terbuka untuk magang & kolaborasi",
    en: "Open to internship & collaboration",
  },
  bio: {
    id: [
      "Halo, saya <strong>Oktova Yoga Praditia Samosir</strong>, mahasiswa Teknologi Informasi di <strong>Institut Teknologi Del</strong>, Toba. Sebagai seorang <strong>Fullstack Software Engineer</strong> dan <strong>Data Analyst</strong>, saya berfokus pada pembangunan aplikasi web dan lintas platform yang berkinerja tinggi serta perancangan sistem berbasis data.",
      "Fokus teknis saya mencakup pengembangan frontend dan backend end-to-end, pengelolaan basis data, analisis dan visualisasi data, serta integrasi kecerdasan buatan (applied AI). Didukung pemahaman rekayasa perangkat lunak yang kuat, saya berorientasi pada penciptaan solusi digital yang andal, efisien, dan dapat diskalakan.",
    ],
    en: [
      "Hi, I'm <strong>Oktova Yoga Praditia Samosir</strong>, an Information Technology student at <strong>Institut Teknologi Del</strong>, Toba. As a <strong>Fullstack Software Engineer</strong> and <strong>Data Analyst</strong>, I focus on building high-performance web and cross-platform applications as well as data-driven systems.",
      "My technical focus spans end-to-end frontend and backend development, database engineering, data analysis and visualization, and applied AI integration. Backed by solid software engineering fundamentals, I am focused on delivering reliable, efficient, and scalable digital solutions.",
    ],
  },
  email: "oktovaaaaa@gmail.com",
  phone: "+62 881-0808-11110",
  whatsapp: "https://wa.me/62881080811110",
  githubUser: "oktovaaaaa",
  socials: {
    github: "https://github.com/oktovaaaaa",
    linkedin: "https://www.linkedin.com/in/oktovaaaaa",
    instagram: "https://instagram.com/oktovaaaaa",
    web: "https://oktovaaaaa.id",
  },
};

const SKILLS = [
  {
    group: { id: "Data & AI", en: "Data & AI" },
    items: ["Python", "Pandas", "SQL", "Scikit-Learn", "PyTorch", "TensorFlow", "Power BI", "Excel", "Jupyter"],
  },
  {
    group: { id: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Vue", "Tailwind CSS", "HTML5 / CSS3", "Three.js"],
  },
  {
    group: { id: "Backend & Mobile", en: "Backend & Mobile" },
    items: ["Node.js", "Express.js", "PHP / Laravel", "Go API", "Flutter", "Swift / iOS", "REST API"],
  },
  {
    group: { id: "Database & Cloud", en: "Database & Cloud" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle AI DB", "Firebase", "AWS", "Git / GitHub", "Figma"],
  },
];

const EXPERIENCES = [
  {
    role: {
      id: "Data Analyst Intern — Divisi Manajemen Risiko",
      en: "Data Analyst Intern — Risk Management Division",
    },
    org: "PT Bank Pembangunan Daerah Sumatera Utara (Bank Sumut)",
    period: { id: "Jul 2026 – Agu 2026", en: "Jul 2026 – Aug 2026" },
    desc: {
      id: "Menganalisis data risiko likuiditas, risiko kredit, dan risiko siber; membersihkan serta mengklasifikasi data rahasia berskala besar dan menyusun templat pelaporan risiko terstandarisasi.",
      en: "Analyzed liquidity, credit, and cyber risk datasets; processed large-scale confidential data under privacy governance and designed standardized risk reporting templates.",
    },
    img: IMG + "experience/internshipbanksumut.jpeg",
  },
  {
    role: {
      id: "Divisi Digital Development & Ketua Penyelenggara GEMASTIK XIX 2026",
      en: "Digital Development Division & Chair of GEMASTIK XIX 2026",
    },
    org: {
      id: "Departemen Ilmu Pengetahuan dan Teknologi (DIPTEK) — BEM IT Del",
      en: "Department of Science & Technology (DIPTEK) — BEM IT Del",
    },
    period: { id: "Feb 2026 – Sekarang", en: "Feb 2026 – Present" },
    desc: {
      id: "Memimpin penyelenggaraan GEMASTIK XIX 2026 tingkat kampus, menyelenggarakan kompetisi internal, serta mengembangkan Website BEM IT Del dan platform web perlombaan.",
      en: "Leading GEMASTIK XIX 2026 institutional execution, organizing campus competitions, and engineering the BEM IT Del portal and competition web platforms.",
    },
    img: IMG + "experience/diptek.jpeg",
  },
  {
    role: {
      id: "Student Leadership Program TA 2025/2026",
      en: "Student Leadership Program AY 2025/2026",
    },
    org: "Institut Teknologi Del",
    period: { id: "Agu 2025 – Agu 2026", en: "Aug 2025 – Aug 2026" },
    desc: {
      id: "Menjadi penghubung antara pihak keasramaan dan sekitar 200 mahasiswa dalam koordinasi kegiatan dan kebutuhan operasional asrama.",
      en: "Served as liaison between dormitory administration and ~200 students to coordinate residential activities and operational needs.",
    },
    img: IMG + "experience/students_leadership.jpeg",
  },
  {
    role: {
      id: "Juara 2 Nasional — Website Pelestarian Aksara Batak",
      en: "2nd Place National Winner — Batak Script Heritage Website",
    },
    org: "Pandi domain.id",
    period: { id: "Jul 2025 – Agu 2025", en: "Jul 2025 – Aug 2025" },
    desc: {
      id: "Merancang dan membangun platform digital edukasi pelestarian aksara, sejarah, dan budaya Batak yang meraih Juara 2 tingkat nasional.",
      en: "Designed and built an interactive digital heritage platform preserving Batak script and culture, winning 2nd Place nationwide.",
    },
    img: IMG + "experience/PemenangLombaWebsiteAksaraBatak.jpg",
  },
  {
    role: {
      id: "Software Engineer Trainee — Grade Calculator App (Gator)",
      en: "Software Engineer Trainee — Grade Calculator App (Gator)",
    },
    org: "Apple Developer Academy — Foundation Program",
    period: { id: "Jun 2025 – Jul 2025", en: "Jun 2025 – Jul 2025" },
    desc: {
      id: "Membangun aplikasi iOS Gator menggunakan pendekatan Challenge Based Learning untuk proyeksi nilai minimum UAS mahasiswa.",
      en: "Built Gator, an iOS academic grade projection app using Challenge Based Learning to compute target final exam scores.",
    },
    img: IMG + "experience/AppleDeveloperFoundation.jpg",
  },
  {
    role: {
      id: "Asisten Riset Dosen — Game TOBA (Aplikasi Edukasi Bermuatan Lokal)",
      en: "Lecturer Research Assistant — TOBA Local Cultural Educational Game",
    },
    org: "Institut Teknologi Del",
    period: { id: "Mar 2025 – Jun 2026", en: "Mar 2025 – Jun 2026" },
    desc: {
      id: "Mendukung riset dosen dalam perancangan dan pengembangan aplikasi game edukasi budaya Batak bermuatan lokal.",
      en: "Assisted faculty research in designing and developing an educational game grounded in local Batak cultural heritage.",
    },
    img: IMG + "experience/AplikasiEdukasiBermuatanLokal.jpg",
  },
];

const P = IMG + "projects/";
const PROJECTS = [
  {
    title: { id: "Pangsa Pasar Astra", en: "Astra Market Share" },
    sub: "Indonesian Car Market Share Analysis",
    cat: "data",
    tags: ["Power BI", "PostgreSQL", "Python"],
    desc: {
      id: "Analisis penjualan mobil 2021–2026 dari 34 PDF bulanan Astra dengan Python, PostgreSQL, dan Power BI. Pada Januari–November 2026 penjualan Astra naik 11,6%, tetapi pangsanya turun ke 48,6% karena pasar tumbuh 19,2%.",
      en: "An analysis of 2021–2026 car sales from 34 monthly Astra PDFs using Python, PostgreSQL, and Power BI. In January–November 2026 Astra's sales rose 11.6%, but its market share fell to 48.6% because the market grew 19.2%.",
    },
    images: [P + "PangsaAstra/pangsa_astra_cover.webp", P + "PangsaAstra/pangsa_astra_tujuan.webp", P + "PangsaAstra/pangsa_astra_proses.webp", P + "PangsaAstra/pangsa_astra_dashboard.webp", P + "PangsaAstra/pangsa_astra_temuan.webp"],
    view: "https://www.project-data-okto.web.id/astra",
    code: "https://github.com/oktovaaaaa/Glides",
  },
  {
    title: { id: "Harga Pangan", en: "Food Prices" },
    sub: "Indonesian Food Price Analysis",
    cat: "data",
    tags: ["Power BI", "PostgreSQL", "Python"],
    desc: {
      id: "Analisis 131 ribu data harga 8 bahan pokok di 34 provinsi (2020–2026) dengan PostgreSQL dan Power BI. Minyak goreng naik 73% sejak 2020, dan hanya daging sapi yang konsisten naik menjelang Lebaran.",
      en: "An analysis of 131 thousand price records for 8 staple foods across 34 provinces (2020–2026) using PostgreSQL and Power BI. Cooking oil is up 73% since 2020, and only beef consistently rises before Eid.",
    },
    images: [P + "HargaPangan/harga_pangan_cover.webp", P + "HargaPangan/harga_pangan_tujuan.webp", P + "HargaPangan/harga_pangan_proses.webp", P + "HargaPangan/harga_pangan_temuan.webp"],
    view: "https://www.project-data-okto.web.id/pangan",
    code: "https://github.com/oktovaaaaa/Glides",
  },
  {
    title: "Face Anti-Spoofing",
    sub: "ConvNeXt, ViT, and Hybrid",
    cat: "data",
    tags: ["Deep Learning", "PyTorch", "Flutter"],
    desc: {
      id: "Tugas akhir untuk membedakan wajah asli dari foto atau layar. Dari 135 model (15 arsitektur) yang dilatih dengan 561 ribu citra CelebA-Spoof, ViT-Base saja menjadi yang terbaik dengan 89 salah dari 56.565 citra uji, dan hybrid ConvNeXt + ViT beda tipis dengan 91 salah.",
      en: "A final project that tells real faces from photos or screens. Of 135 models (15 architectures) trained on 561 thousand CelebA-Spoof images, ViT-Base alone came first with 89 of 56,565 test images misclassified, and the ConvNeXt + ViT hybrid was right behind with 91.",
    },
    images: [P + "FaceAntiSpoofing/face_anti_spoofing_cover.webp", P + "FaceAntiSpoofing/face_anti_spoofing_tujuan.webp", P + "FaceAntiSpoofing/face_anti_spoofing_proses.webp", P + "FaceAntiSpoofing/face_anti_spoofing_aplikasi.webp", P + "FaceAntiSpoofing/face_anti_spoofing_model.webp", P + "FaceAntiSpoofing/face_anti_spoofing_temuan.webp"],
    code: "https://github.com/oktovaaaaa/TA-TI-Kel-04",
  },
  {
    title: "Fake News Detection",
    sub: "IndoBERT + BiLSTM",
    cat: "data",
    tags: ["NLP", "PyTorch", "FastAPI"],
    desc: {
      id: "Proyek mata kuliah yang menilai apakah teks berbahasa Indonesia cenderung hoaks atau valid. IndoBERT + BiLSTM yang dilatih dengan 49 ribu teks benar pada 97% data uji, tetapi hanya 63% pada 506 klaim baru dari situs cek fakta, karena yang dinilai gaya tulisannya, bukan faktanya.",
      en: "A course project that reads Indonesian text and says whether it leans hoax or valid. IndoBERT + BiLSTM, trained on 49 thousand texts, got 97% of the test set right but only 63% of 506 new claims from fact-check sites, because it reads writing style rather than facts.",
    },
    images: [P + "FakeNewsDetection/fake_news_detection_cover.webp", P + "FakeNewsDetection/fake_news_detection_tujuan.webp", P + "FakeNewsDetection/fake_news_detection_proses.webp", P + "FakeNewsDetection/fake_news_detection_aplikasi.webp", P + "FakeNewsDetection/fake_news_detection_temuan.webp"],
    code: "https://github.com/oktovaaaaa/Deepfake-Detection",
  },
  {
    title: "Aranter",
    sub: "Automated Stock Screener & AI Bot",
    cat: "data",
    tags: ["IDX Stock", "AI Agent", "Automation"],
    desc: {
      id: "Platform screener dan analitik saham Indonesia (IDX) berbasis otomasi data menggunakan indikator RallyGood, SMC, dan DonAlt EMA dengan notifikasi WhatsApp real-time serta AI Agent Office 3D.",
      en: "An automated Indonesian stock (IDX) screener and analytics dashboard integrating RallyGood, SMC, and DonAlt EMA indicators with real-time WhatsApp alerts and a 3D AI Agent Office.",
    },
    images: [P + "aranter.webp", P + "aranter2.webp"],
    view: "https://aranter.web.id",
  },
  {
    title: { id: "Prediksi Saham", en: "Stock Prediction" },
    sub: "IDX Bluechip Stock Prediction",
    cat: "data",
    tags: ["Machine Learning", "Time-Series", "Ensemble"],
    desc: {
      id: "Prediksi harga 10 saham bluechip IDX sampai 30 hari bursa dengan 7 model (LSTM, GRU, CNN-LSTM, ARIMA, Prophet, Exponential Smoothing, Linear Regression) dan Ensemble. Untuk 30 hari, Exponential Smoothing paling akurat di 8 dari 10 saham.",
      en: "Price prediction for 10 IDX bluechip stocks up to 30 trading days ahead using 7 models (LSTM, GRU, CNN-LSTM, ARIMA, Prophet, Exponential Smoothing, Linear Regression) and an Ensemble. At 30 days, Exponential Smoothing is the most accurate on 8 of 10 stocks.",
    },
    images: [P + "PrediksiSaham/prediksi_saham_cover.webp", P + "PrediksiSaham/prediksi_saham_tujuan.webp", P + "PrediksiSaham/prediksi_saham_proses.webp", P + "PrediksiSaham/prediksi_saham_dashboard.webp", P + "PrediksiSaham/prediksi_saham_temuan.webp"],
    view: "https://www.project-data-okto.web.id/saham",
    code: "https://github.com/oktovaaaaa/Glides",
  },
  {
    title: "Videnti",
    sub: "Face Recognition Attendance Suite",
    cat: "data",
    tags: ["Face Recognition", "Geo-Fencing", "Web & Mobile"],
    desc: {
      id: "Sistem presensi lintas platform (Mobile & Web Dashboard) menggabungkan verifikasi wajah dan radius GPS untuk pelacakan kehadiran instan serta analitik produktivitas.",
      en: "A cross-platform attendance system combining facial verification and GPS geo-fencing for instant check-ins, punctuality monitoring, and productivity analytics.",
    },
    images: [P + "videnti.webp"],
    view: "https://www.videnti.web.id",
    code: "https://github.com/oktovaaaaa/Videnti-Website.git",
  },
  {
    title: "BEM IT Del",
    sub: "Student Information Portal",
    cat: "web",
    tags: ["Campus Portal", "Web App"],
    desc: {
      id: "Portal informasi mahasiswa terpusat Institut Teknologi Del (BEM, MPM, departemen, himpunan, klub) untuk lebih dari 2.000 mahasiswa.",
      en: "Centralized student information portal for Institut Teknologi Del connecting BEM, MPM, departments, associations, and clubs for 2,000+ students.",
    },
    images: [P + "BemITDel.webp"],
    view: "https://bem.del.ac.id/",
    code: "https://github.com/Divisi-Digital-Developmen-IT-DEL/Website-BEM-IT-DEL.git",
  },
  {
    title: "Gator",
    sub: "Grade Calculator Application",
    cat: "web",
    tags: ["iOS", "Swift", "Academic"],
    desc: {
      id: "Aplikasi kalkulator nilai akademik cerdas untuk mahasiswa IT Del yang menghitung akumulasi nilai (tugas, kuis, praktikum, UTS) dan memproyeksikan nilai minimum UAS untuk mencapai target grade secara presisi.",
      en: "A smart academic grade calculator for IT Del students computing cumulative coursework scores and projecting the minimum final exam score needed to achieve target letter grades with precision.",
    },
    images: [P + "GatorApp.webp", P + "GatorApp2.webp", P + "GatorApp3.webp", P + "GatorApp4.webp"],
    view: "https://youtu.be/XID7fk2aRPI?si=H1fgnzBlpzVUjn-U",
    code: "https://github.com/oktovaaaaa/Gator",
  },
  {
    title: "SajiTepat",
    sub: "Smart Food Production Planning",
    cat: "data",
    tags: ["Flutter", "Vue & Go", "SDG 12", "AI Scan"],
    desc: {
      id: "Aplikasi perencanaan produksi makanan lintas platform (Android Flutter & Web Vue + Go API) untuk menekan food waste (SDG 12) dengan rekomendasi porsi historis, Smart Ledger Scan AI, dan analitik produksi.",
      en: "Cross-platform smart food production planner (Flutter Android & Vue Web + Go API) reducing food waste (SDG 12) via historical portion forecasting, AI Smart Ledger Scan, and waste analytics.",
    },
    images: [
      P + "SajiTepat/sajitepat_cover.webp",
      P + "SajiTepat/sajitepat_desktop_mobile.webp",
      P + "SajiTepat/sajitepat_mobile_ai.webp",
    ],
    view: "https://sajitepat.web.id",
    code: "https://github.com/bryansiagian/saji-tepat",
  },
  {
    title: "Legenda di Pulau Samosir",
    sub: "3D Narrative Cultural Adventure",
    cat: "game",
    tags: ["Three.js", "3D Game", "Web Audio"],
    desc: {
      id: "Game petualangan naratif 3D berbasis web (Three.js & Web Audio API) mengangkat cerita rakyat Batak Toba, Sigale-gale, dan Huta Siallagan dalam 5 babak sinematik & mode free roam.",
      en: "Web-based 3D narrative adventure built with Three.js and procedural Web Audio API bringing Batak folklore, Sigale-gale, and Huta Siallagan to life across 5 chapters and free-roam exploration.",
    },
    images: [
      P + "Legenda_Samosir/legenda_samosir_cover.webp",
      P + "Legenda_Samosir/legenda_samosir_scenes.webp",
    ],
    view: "https://www.legenda-samosir.web.id/",
    code: "https://github.com/oktovaaaaa/Samosir-3D",
  },
  {
    title: "Flotil",
    sub: "AI-Powered Dynamic Island & Productivity App",
    cat: "data",
    tags: ["AI Agent", "Chatbot", "Notes & Recording", "Desktop App"],
    desc: {
      id: "Aplikasi produktivitas desktop berbasis AI bergaya Dynamic Island dengan Notes & Recording (catatan & rekam suara), AI Agent & Chatbot interaktif (Tanya AI), kontrol musik & lirik real-time, Pomodoro timer, kalender & to-do list, liquid file shelf, serta pemantau sistem.",
      en: "AI-powered desktop productivity app with floating Dynamic Island UI featuring Notes & Voice Recording, interactive AI Agent & Chatbot, live music & lyrics controls, Pomodoro timer, calendar & tasks, liquid file shelf, and system vitals monitor.",
    },
    images: [P + "FLOTIL/Flotil.webp"],
    view: "https://flotil.web.id",
    code: "https://github.com/oktovaaaaa/Flotil-App",
  },
  {
    title: "Lentara Nusantara",
    sub: "AI Cultural Explorer",
    cat: "game",
    tags: ["AI", "Cultural Explorer", "3D Game"],
    desc: {
      id: "Situs web berbasis AI yang menyajikan rekomendasi budaya, eksplorasi kuliner dan destinasi suku Indonesia, dilengkapi storyline interaktif dan game 3D.",
      en: "AI-powered Indonesian heritage explorer offering cultural recommendations, culinary and regional destination discovery, interactive storylines, and 3D gameplay.",
    },
    images: [P + "LentaraNusantara.webp"],
    view: "https://lentara.id",
    code: "https://github.com/oktovaaaaa/Web-3-Lentara-Nusantara-",
  },
  {
    title: "Katar",
    sub: "Kasir Pintar — Point of Sale",
    cat: "web",
    tags: ["POS", "Web & Mobile", "Analytics"],
    desc: {
      id: "Sistem Point of Sale (POS) multi-platform web & mobile untuk bisnis F&B dan ritel dengan kasir pemesanan real-time, katalog menu, manajemen pelanggan, dan dashboard laporan keuangan.",
      en: "Multi-platform Point of Sale system (Web Dashboard & Mobile App) for F&B and retail with real-time order processing, catalog management, customer tracking, and financial analytics.",
    },
    images: [
      P + "Katar/katar_cover.webp",
      P + "Katar/katar_mobile_pos.webp",
      P + "Katar/katar_desktop.webp",
      P + "Katar/katar_mobile_reports.webp",
    ],
    code: "https://github.com/oktovaaaaa/Front-End-Kasir-Pintar-App",
  },
  {
    title: "Docenti",
    sub: "All-in-One PDF & Document Suite",
    cat: "web",
    tags: ["PDF Tools", "Client-Side"],
    desc: {
      id: "Platform PDF & dokumen client-side untuk konversi PDF ke Word (.docx), gabung & pisah berkas, kompresi, atur halaman visual, watermark, e-Sign, serta enkripsi sandi.",
      en: "All-in-one client-side PDF & document suite offering PDF-to-Word conversion, merge/split, compression, visual page organizer, watermarking, digital e-Signatures, and encryption.",
    },
    images: [P + "Docenti/docenti_cover.webp", P + "Docenti/docenti_features.webp"],
    view: "https://www.docenti.web.id/",
  },
  {
    // Kartu multi-situs: gambar bergantian = Portofolio 1..4, satu tombol per situs
    title: { id: "Portofolio Saya", en: "My Portfolios" },
    sub: { id: "4 versi website portofolio", en: "4 portfolio website versions" },
    cat: "web",
    tags: ["Next.js", "HTML/CSS/JS", "Pixel Art", "Bilingual"],
    desc: {
      id: "Empat versi website portofolio pribadi dengan konsep berbeda: Portofolio 1 (Next.js interaktif & animatif), Portofolio 2 (ringkas multi-halaman), Portofolio 3 (pixel art dengan maskot Okto), dan Portofolio 4 (editorial modern).",
      en: "Four versions of my personal portfolio, each with its own concept: Portfolio 1 (interactive, animated Next.js), Portfolio 2 (compact multi-page), Portfolio 3 (pixel art with the Okto mascot), and Portfolio 4 (modern editorial).",
    },
    images: [1, 2, 3, 4].map((n) => P + `portfolios/portofolio-${n}.webp`),
    sites: [
      "https://www.oktovaaaaa.id",
      "https://www.oktova-samosir.my.id",
      "https://www.oktova-samosir.web.id",
      "https://www.oktova-samosir.biz.id",
    ],
    currentSite: 2, // situs ini = Portofolio 3
  },
  {
    title: "RacikHarga",
    sub: "Food Cost Calculator & Price Alerts",
    cat: "web",
    tags: ["Next.js", "PostgreSQL", "Gemini AI"],
    desc: {
      id: "Web untuk warung dan UMKM kuliner yang menghitung modal per porsi dari harga pangan di provinsi pengguna dan memberi peringatan saat untung menipis. Resep dibaca AI dari foto, suara, atau ketikan, lalu dihitung dengan data harga WFP di 34 provinsi sejak 2020.",
      en: "A web app for food stalls and small culinary businesses that calculates the cost per serving from food prices in the user's province and warns when profit gets thin. AI reads recipes from photos, voice, or text, then costs are calculated with WFP price data for 34 provinces since 2020.",
    },
    images: [P + "RacikHarga/racikharga_cover.webp", P + "RacikHarga/racikharga_resep.webp", P + "RacikHarga/racikharga_modal.webp", P + "RacikHarga/racikharga_peta.webp"],
    view: "https://racikharga.vercel.app",
    code: "https://github.com/oktovaaaaa/RacikHarga",
  },
  {
    title: "Aksara Batak",
    sub: "2nd Place National Cultural Platform",
    cat: "web",
    tags: ["2nd Winner", "Education", "Culture"],
    desc: {
      id: "Platform edukasi kebudayaan Batak pemenang Juara 2 nasional dengan panduan interaktif aksara Batak, sejarah suku, katalog pakaian adat & ulos, serta panduan wisata Danau Toba.",
      en: "2nd Place national award-winning cultural education platform featuring interactive Batak script guides, ancestry history, ulos galleries, and Lake Toba travel & culinary guides.",
    },
    images: [P + "WebsiteAksaraBatak.webp"],
    view: "https://piforrr.id",
    code: "https://github.com/oktovaaaaa/Website-Aksara-Batak",
  },
  {
    title: "Game Toba",
    sub: "Trivia & Cultural Exploration",
    cat: "game",
    tags: ["Mobile Game", "Multiplayer", "UI/UX"],
    desc: {
      id: "Game edukasi mobile budaya Batak dengan mode Trivia Budaya & Jelajah Danau Toba, dilengkapi multiplayer real-time, kode tim, dan papan peringkat pemain.",
      en: "Mobile Batak cultural education game with Trivia and Lake Toba Exploration modes, real-time multiplayer lobbies, team codes, and competitive leaderboards.",
    },
    images: [
      P + "Game_Toba/trivia_budaya.webp",
      P + "Game_Toba/jelajah_budaya.webp",
      P + "Game_Toba/all_ui.webp",
    ],
    view: "https://www.figma.com/design/xmBQGZDHy6PoAkjez0b5uj/Game-Toba?node-id=0-1&p=f&t=qA1J2eUlUIacljll-0",
  },
  {
    title: "Compare Data Science",
    sub: "Graduation Delay Risk Prediction",
    cat: "data",
    tags: ["Python", "Machine Learning", "EDA"],
    desc: {
      id: "Model machine learning prediktif dan visualisasi data dengan Python untuk menganalisis indikator akademik serta mendeteksi risiko keterlambatan kelulusan mahasiswa tahun pertama.",
      en: "Predictive machine learning and data visualization project in Python identifying academic risk indicators of delayed graduation among first-year students.",
    },
    images: [P + "compare1.webp", P + "compare2.webp", P + "compare3.webp"],
    code: "https://github.com/oktovaaaaa/Compare-Data-Science",
  },
  {
    title: "Delcafe",
    sub: "Campus Food Ordering Web",
    cat: "web",
    tags: ["Laravel", "CRUD", "E-Commerce"],
    desc: {
      id: "Sistem pemesanan makanan online Delcafe dengan 10 operasi CRUD, katalog menu, keranjang pesanan, kasir transaksi, dan laporan penjualan berbasis web.",
      en: "Online food ordering platform for Delcafe implementing 10 CRUD modules including menu catalog, cart checkout, order management, and sales reports.",
    },
    images: [P + "delcafe1.webp", P + "del2.webp", P + "del3.webp", P + "del4.webp"],
    view: "http://delcafe.web.id/",
    code: "https://github.com/oktovaaaaa/PA1_Kelompok11",
  },
  {
    title: "Team Piforrr",
    sub: "Community Showcase Portal",
    cat: "web",
    tags: ["Community", "Showcase"],
    desc: {
      id: "Website profil dan portal komunitas resmi Team Piforrr yang menampilkan karya tim, dokumentasi kegiatan, dan kolaborasi mahasiswa.",
      en: "Official showcase and community portal for Team Piforrr highlighting collective projects, event galleries, and student collaboration.",
    },
    images: [P + "piforrr.webp"],
    view: "https://piforrr.vercel.app/",
    code: "https://github.com/oktovaaaaa/Piforrr.git",
  },
  {
    title: "SMA N 2 Balige",
    sub: "School Information System",
    cat: "web",
    tags: ["Laravel", "School Portal"],
    desc: {
      id: "Sistem informasi sekolah berbasis Laravel dengan 5 operasi CRUD untuk berita akademik, pengumuman, data siswa & guru, serta galeri kegiatan.",
      en: "Laravel-based school information system with 5 CRUD modules managing news, announcements, student/teacher directories, and activity galleries.",
    },
    images: [P + "smandu.webp"],
    code: "https://github.com/oktovaaaaa/Projek-Website-SMA-Negri-2-Balige.git",
  },
  {
    title: "Rejeki Plastik",
    sub: "Real-Time E-Commerce",
    cat: "web",
    tags: ["E-Commerce", "WhatsApp Checkout"],
    desc: {
      id: "Platform e-commerce pemesanan produk plastik grosir & eceran secara real-time lengkap dengan kalkulasi instan dan integrasi WhatsApp checkout.",
      en: "Real-time wholesale and retail plastic goods e-commerce platform with instant pricing calculations and WhatsApp checkout integration.",
    },
    images: [P + "rp1.webp"],
    view: "https://rejekiplastik.vercel.app/",
    code: "https://github.com/oktovaaaaa/Website-Rejeki-Plastik.git",
  },
];

const C = IMG + "certificate/";
const CERTIFICATES = [
  // ── HALAMAN 1 (Sertifikat Paling Bergengsi: AWS, Apple, Pandi, Alibaba, Oracle, freeCodeCamp) ──
  { issuer: "Amazon Web Services", cat: "aws", img: C + "AWS/AWS Certified Developer - Associate certificate_page-0001.webp", name: "AWS Certified Developer — Associate", date: "Des 2026 – Des 2029" },
  { issuer: "Amazon Web Services", cat: "aws", also: ["data"], img: C + "AWS/AWS Certified Data Engineer - Associate certificate_page-0001.webp", name: "AWS Certified Data Engineer — Associate", date: "Nov 2026 – Nov 2029" },
  { issuer: "Apple Developer Academy", cat: "award", img: C + "certificate_36.webp", name: "iOS Developer Foundation", date: "Jun – Jul 2025" },
  { issuer: "Pandi Domain.id", cat: "award", img: C + "certificate_40.webp", name: "Website Aksara Batak — Juara 2 Nasional", date: "27 Agu 2025" },
  { issuer: "Alibaba Cloud", cat: "cloud", also: ["data"], img: C + "Alibaba/alibaba_generative_ai_Okto.webp", name: "Alibaba Certified Developer — Generative AI", date: "2025 – 2027" },
  { issuer: "Oracle", cat: "oracle", also: ["data"], img: C + "Oracle/Oracle AI Database Certified Foundations Associate.webp", name: "Oracle AI Database Certified Foundations Associate", date: "29 Sep 2026" },
  { issuer: "freeCodeCamp", cat: "data", img: C + "FreeCodeCamp/Relational Database_FreeCodeCamp.webp", name: "Relational Database Developer Certification", date: "19 Des 2026" },
  { issuer: "Amazon Web Services", cat: "aws", img: C + "AWS/Certified Cloud Practitioner.webp", name: "AWS Certified Cloud Practitioner", date: "Nov 2026 – Nov 2029" },
  { issuer: "Amazon Web Services", cat: "aws", also: ["data"], img: C + "AWS/Certified AI Practitioner.webp", name: "AWS Certified AI Practitioner", date: "Nov 2026 – Nov 2029" },

  // ── HALAMAN 2 (IT Del, Oracle, Cisco, Udemy, freeCodeCamp, Microsoft) ──
  { issuer: "Institut Teknologi Del", cat: "award", img: C + "IT_Del/certificate_43.webp", name: "Asisten Penelitian Dosen", date: "Mar – Nov 2025" },
  { issuer: "Institut Teknologi Del", cat: "award", img: C + "IT_Del/Student_Leadership.webp", name: "Student Leadership Program 2025/2026", date: "2025/2026" },
  { issuer: "Oracle", cat: "oracle", also: ["data"], img: C + "Oracle/Agentic AI Certified Foundations Associate.webp", name: "Agentic AI Certified Foundations Associate", date: "02 Nov 2026" },
  { issuer: "Oracle", cat: "oracle", also: ["data"], img: C + "Oracle/Oracle Cloud Infrastructure Certified AI Foundations Associate.webp", name: "OCI Certified AI Foundations Associate", date: "02 Nov 2026" },
  { issuer: "Oracle", cat: "oracle", also: ["data"], img: C + "Oracle/Oracle Fusion AI Agent Studio Certified Foundations Associate - Rel 1.webp", name: "Oracle Fusion AI Agent Studio Certified Foundations Associate", date: "04 Nov 2026" },
  { issuer: "Oracle", cat: "oracle", img: C + "Oracle/Oracle Data Center Operations Certified Foundations Associate.webp", name: "Oracle Data Center Operations Certified Foundations Associate", date: "29 Sep 2026" },
  { issuer: "CISCO Networking Academy", cat: "data", img: C + "Cisco/certificate_1.webp", name: "Data Analytics Essentials", date: "Apr 2025 – Apr 2030" },
  { issuer: "Udemy", cat: "data", img: C + "Udemy Data Analyst.webp", name: "Data Analyst Skillpath: Zero to Hero in Excel, SQL & Python", date: "03 Des 2026" },
  { issuer: "freeCodeCamp", cat: "data", img: C + "FreeCodeCamp/certificate_9.webp", name: "Scientific Computing with Python", date: "04 Apr 2025" },

  // ── HALAMAN 3 & 4 ──
  { issuer: "Microsoft", cat: "data", img: C + "Microsoft/certificate_41.webp", name: "Self-Paced Microsoft Azure AI Fundamentals", date: "27 Agu 2025" },
  { issuer: "Microsoft", cat: "data", img: C + "Microsoft/certificate_42.webp", name: "Self-Paced Azure AI Basic Fundamentals", date: "27 Agu 2025" },
  { issuer: "Universitas Negeri Jakarta", cat: "data", img: C + "certificate_37.webp", name: "Hackathon Compare Data Science", date: "28 Jun 2025" },
  { issuer: "Universitas Ciputra", cat: "award", img: C + "certificate_33.webp", name: "Hackfest Hackathon Build to Billions 2025", date: "26 Apr 2025" },
  { issuer: "Indonesia Stock Exchange (IDX)", cat: "award", img: C + "certificate_11.webp", name: "Sekolah Pasar Modal", date: "31 Jul 2024" },
  { issuer: "CISCO Networking Academy", cat: "data", img: C + "Cisco/certificate_5.webp", name: "Introduction to Data Science", date: "Apr 2025 – Apr 2030" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_12.webp", name: "Developed Applications", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_3.webp", name: "Disaster-Proof Your Business Mastering Recovery Strategies", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_13.webp", name: "Resource Orchestration Service Fundamentals", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_14.webp", name: "Resource Deployment and Network Management", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_15.webp", name: "Resource Deployment & Network Management on Alibaba Cloud", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_16.webp", name: "Resource Access Management Fundamentals", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_17.webp", name: "Planning for Disaster Recovery on Alibaba Cloud", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_19.webp", name: "Automate and Scale Power of IaC", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_20.webp", name: "Introduction to IaC and DevOps Practices", date: "Apr 2025 – Apr 2027" },
  { issuer: "Alibaba Cloud", cat: "cloud", img: C + "Alibaba/certificate_18.webp", name: "Observability on Alibaba Cloud", date: "Apr 2025 – Apr 2027" },
];

const EDUCATION = [
  {
    school: "Institut Teknologi Del",
    period: { id: "2024 – Sekarang", en: "2024 – Present" },
    desc: {
      id: "D3 Teknologi Informasi · Laguboti, Toba, Sumatera Utara",
      en: "D3 Information Technology · Laguboti, Toba, North Sumatra",
    },
    img: IMG + "educat/IT DEL.jpg",
  },
  {
    school: "SMA Negeri 2 Balige",
    period: { id: "2021 – 2024", en: "2021 – 2024" },
    desc: {
      id: "SMA · Jurusan IPA · Balige, Sumatera Utara",
      en: "High School · Science (IPA) · Balige, North Sumatra",
    },
    img: IMG + "educat/SMAN 2 Balige.jpg",
  },
];
