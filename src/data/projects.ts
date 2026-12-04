import type { LocalizedString, LocalizedStringArray } from "./profile";

export type TechIconKey =
  | "python"
  | "streamlit"
  | "numpy"
  | "pandas"
  | "php"
  | "laravel"
  | "tailwindcss"
  | "alpinejs"
  | "vite"
  | "postgresql"
  | "nodejs"
  | "express"
  | "mongodb"
  | "mongoose"
  | "jwt"
  | "typescript"
  | "react"
  | "mysql"
  | "scikitlearn"
  | "tensorflow"
  | "googlegemini"
  | "html5"
  | "javascript"
  | "css3"
  | "nextjs"
  | "flutter"
  | "dart"
  | "supabase"
  | "firebase"
  | "googlemaps"
  | "sentry"
  | "excel"
  | "qrcode"
  | "payment"
  | "algorithm"
  | "automata";

export interface TechBadge {
  key: TechIconKey;
  name: string;
  color: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  category: LocalizedString;
  filterTag: "web" | "ai-data" | "mobile-graphics";
  summary: LocalizedString;
  description: LocalizedString;
  highlights: LocalizedStringArray;
  githubUrl: string | null;
  videoSrc: string | null;
  youtubeUrl?: string | null;
  previewStartSec?: number;
  hasAudio?: boolean;
  mediaType: "video" | "interactive-dfsa";
  techStack: TechBadge[];
}

export function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export interface DfsaStateSegment {
  position: string;
  symbolExample: string;
  field: LocalizedString;
  possibleValues: string;
  meaning: LocalizedString;
}

export interface DfsaTransitionSample {
  id: string;
  scenario: LocalizedString;
  currentState: string;
  inputSymbol: string;
  inputLabel: LocalizedString;
  nextState: string;
  outcomeType: "active-dispatch" | "door-actuation" | "safety-lock" | "emergency-protocol";
  explanation: LocalizedString;
}

export const LIFT_PINTAR_DFSA_DATA = {
  workbookFileName: "LIFT PINTAR.xlsx",
  uncompressedXmlSizeMb: 159.27,
  compressedFileSizeMb: 15.41,
  singleLiftValidStates: 412,
  compositeStates: 169744,
  inputTriggersCount: 20,
  totalTransitions: 3394880,
  totalPopulatedCells: 3564649,
  activeStateChanges: 1262447,
  activePercentage: 37.19,
  invariantSelfLoops: 2132433,
  invariantPercentage: 62.81,
  floorsCount: 3,
  elevators: ["Lift A", "Lift B"],
  sheets: [
    {
      name: "FSA",
      rows: 169746,
      cols: 21,
      role: {
        en: "Full Cartesian Product transition matrix (169,744 composite states × 20 inputs = 3,394,880 transitions)",
        id: "Matriks transisi Cartesian Product penuh (169.744 state gabungan × 20 input = 3.394.880 transisi)",
      },
    },
    {
      name: "Tugas",
      rows: 413,
      cols: 14,
      role: {
        en: "412 single-elevator valid states catalog, closest-car dispatch priority rules, and engineering split",
        id: "Katalog 412 state valid kabin tunggal, aturan prioritas dispatch kabin terdekat, dan pembagian rekayasa",
      },
    },
    {
      name: "Baca Code",
      rows: 419,
      cols: 25,
      role: {
        en: "11-character state-vector specification, binary safety sensor flags, and floor-memory bitmasks",
        id: "Spesifikasi vektor state 11-karakter, bit biner sensor pengaman darurat, dan register memori lantai",
      },
    },
  ],
  stateVectorExample: "A1CIN_00000",
  stateVectorSchema: [
    {
      position: "Idx 1",
      symbolExample: "A",
      field: { en: "Cabin Identity", id: "Identitas Kabin" },
      possibleValues: "A | B",
      meaning: { en: "Identifies Elevator A or Elevator B", id: "Menentukan kabin Lift A atau Lift B" },
    },
    {
      position: "Idx 2",
      symbolExample: "1",
      field: { en: "Floor Position", id: "Posisi Lantai" },
      possibleValues: "1 | 2 | 3",
      meaning: { en: "Current physical floor of the cabin", id: "Lantai tempat kabin berada saat ini" },
    },
    {
      position: "Idx 3",
      symbolExample: "C",
      field: { en: "Door & Load Status", id: "Status Pintu & Beban" },
      possibleValues: "C | O | Z",
      meaning: {
        en: "Closed (C), Open (O), or Overload fault (Z)",
        id: "Tertutup (C), Terbuka (O), atau Overload beban berlebih (Z)",
      },
    },
    {
      position: "Idx 4",
      symbolExample: "I",
      field: { en: "Motion Direction", id: "Arah Pergerakan" },
      possibleValues: "I | U | D",
      meaning: { en: "Idle (I), Moving Up (U), or Moving Down (D)", id: "Diam/Idle (I), Naik (U), atau Turun (D)" },
    },
    {
      position: "Idx 5",
      symbolExample: "N",
      field: { en: "Door Timer", id: "Pewaktu Pintu" },
      possibleValues: "N | T",
      meaning: { en: "Non-Timeout (N) or Door Timeout triggered (T)", id: "Normal Non-Timeout (N) atau Timeout aktif (T)" },
    },
    {
      position: "Bit 1",
      symbolExample: "0",
      field: { en: "Emergency Power/Fire", id: "Sensor Darurat" },
      possibleValues: "0 | 1",
      meaning: {
        en: "1 = Backup generator engages & evacuates cabin to nearest floor",
        id: "1 = Listrik cadangan aktif & mengevakuasi kabin ke lantai terdekat",
      },
    },
    {
      position: "Bit 2",
      symbolExample: "0",
      field: { en: "Cable Disc Brake", id: "Rem Cakram Tali" },
      possibleValues: "0 | 1",
      meaning: {
        en: "1 = Cable snap detected; mechanical disc brake locks cabin to Idle",
        id: "1 = Sensor tali putus aktif; rem cakram mengunci kabin ke status Idle",
      },
    },
    {
      position: "Bit 3–5",
      symbolExample: "000",
      field: { en: "Floor Call Memory", id: "Memori Tujuan Lantai" },
      possibleValues: "000 – 111",
      meaning: {
        en: "3-bit queue register storing pending requests for Floors 1, 2, and 3",
        id: "Register biner 3-bit penyimpan antrean permintaan ke Lantai 1, 2, dan 3",
      },
    },
  ] satisfies DfsaStateSegment[],
  inputGroups: [
    {
      group: { en: "Cabin A Internal (5)", id: "Internal Kabin A (5)" },
      inputs: ["A1", "A2", "A3", "AOpen", "AClose"],
    },
    {
      group: { en: "Cabin B Internal (5)", id: "Internal Kabin B (5)" },
      inputs: ["B1", "B2", "B3", "BOpen", "BClose"],
    },
    {
      group: { en: "Hall Call Dispatch (4)", id: "Panggilan Koridor Luar (4)" },
      inputs: ["Eksternal 1 Up", "Eksternal 2 Up", "Eksternal 2 Down", "Eksternal 3 Down"],
    },
    {
      group: { en: "Safety & Fault Sensors (6)", id: "Sensor Keamanan & Timeout (6)" },
      inputs: [
        "A-Time Out",
        "A-Sensor Tali",
        "A-Emergency",
        "B-Time Out",
        "B-Sensor Tali",
        "B-Emergency",
      ],
    },
  ],
  sampleTransitions: [
    {
      id: "idle-priority-a",
      scenario: {
        en: "Dual Idle Hall Call (Priority Lift A Dispatch)",
        id: "Panggilan Luar Saat Kedua Lift Nganggur (Prioritas Lift A)",
      },
      currentState: "A1CIN_00000 - B1CIN_00000",
      inputSymbol: "Eksternal 2 Up",
      inputLabel: { en: "Floor 2 Up Hall Call", id: "Tombol Koridor Lantai 2 Naik" },
      nextState: "A1CUN_00010 - B1CIN_00000",
      outcomeType: "active-dispatch",
      explanation: {
        en: "Both cabins are idle on Floor 1; dispatcher prioritizes Lift A, sets Floor 2 memory bit (010), and transitions Lift A to Moving Up (U).",
        id: "Kedua kabin diam di Lantai 1; sistem memprioritaskan Lift A, menyalakan bit memori Lantai 2 (010), dan menggerakkan Lift A naik (U).",
      },
    },
    {
      id: "instant-door-open",
      scenario: {
        en: "Same-Floor Request (Zero-Queue Door Actuation)",
        id: "Panggilan di Lantai yang Sama (Buka Pintu Instan)",
      },
      currentState: "A1CIN_00000 - B1CIN_00001",
      inputSymbol: "A1",
      inputLabel: { en: "Cabin A Floor 1 Button", id: "Tombol Lantai 1 di Kabin A" },
      nextState: "A1OIN_00000 - B1CIN_00001",
      outcomeType: "door-actuation",
      explanation: {
        en: "Lift A is already idle and closed at Floor 1, so pressing A1 opens doors immediately (O) without polluting destination memory.",
        id: "Lift A sudah berada di Lantai 1 dalam kondisi tertutup-diam, sehingga input A1 langsung membuka pintu (O) tanpa menambah antrean memori.",
      },
    },
    {
      id: "cable-brake-lock",
      scenario: {
        en: "Cable-Snap Sensor Triggered (Disc Brake Safety Lock)",
        id: "Sensor Tali Putus Aktif (Kunci Rem Cakram Darurat)",
      },
      currentState: "A1CIN_00000 - B1CIN_01001",
      inputSymbol: "B2",
      inputLabel: { en: "Cabin B Floor 2 Request", id: "Input Lantai 2 pada Kabin B" },
      nextState: "A1CIN_00000 - B1CIN_01001",
      outcomeType: "safety-lock",
      explanation: {
        en: "Lift B has Cakram bit = 1 (01001). Mechanical safety brake overrides all movement commands, keeping the state strictly invariant.",
        id: "Lift B memiliki bit Cakram = 1 (01001). Rem pengaman mekanis menolak seluruh perintah gerak sehingga state terkunci aman (self-loop).",
      },
    },
    {
      id: "emergency-evacuation",
      scenario: {
        en: "Power Outage / Fire Sensor (Generator Evacuation)",
        id: "Sensor Listrik Padam / Kebakaran (Evakuasi Generator)",
      },
      currentState: "A1CIN_00000 - B1CIN_10000",
      inputSymbol: "Eksternal 1 Up",
      inputLabel: { en: "Hall Call During Emergency", id: "Panggilan Luar Saat Darurat" },
      nextState: "A1OIN_00000 - B1OIN_10000",
      outcomeType: "emergency-protocol",
      explanation: {
        en: "Emergency flag (10000) switches cabin to backup power and forces safe door release (O) at the nearest floor.",
        id: "Flag darurat (10000) mengaktifkan daya cadangan dan membuka pintu evakuasi (O) secara aman di lantai terdekat.",
      },
    },
  ] satisfies DfsaTransitionSample[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "switchen",
    index: "01",
    slug: "switchen",
    title: {
      en: "Switchen",
      id: "Switchen",
    },
    subtitle: {
      en: "Surplus F&B Marketplace Reducing Food Waste",
      id: "Marketplace Surplus Makanan F&B Pengurang Food Waste",
    },
    category: {
      en: "Mobile App • Cloud Ecosystem",
      id: "Aplikasi Mobile • Ekosistem Cloud",
    },
    filterTag: "mobile-graphics",
    summary: {
      en: "Tri-role Flutter & Supabase mobile marketplace connecting Bandung restaurants and cafes with consumers to rescue quality surplus food at up to 70% off.",
      id: "Aplikasi marketplace mobile tiga peran berbasis Flutter & Supabase yang mempertemukan restoran/kafe di Bandung dengan konsumen untuk menyelamatkan surplus makanan hemat hingga 70%.",
    },
    description: {
      en: "Engineered for IYREF, Switchen tackles daily F&B food waste through a cohesive three-sided ecosystem (Consumer, F&B Partner, and Admin). Built with Clean Architecture & Flutter BLoC on top of Supabase Auth OTP, PostgreSQL, and Deno Edge Functions (fair store rotation algorithm, cryptographic QR coupon generation, push notifications, and Xendit payment webhooks).",
      id: "Dikembangkan untuk kompetisi IYREF, Switchen mengatasi pemborosan makanan harian industri F&B melalui ekosistem tiga sisi (Konsumen, Mitra F&B, dan Admin). Dirancang dengan arsitektur Flutter BLoC di atas Supabase Auth OTP, PostgreSQL, serta Edge Functions (algoritma rotasi eksposur mitra, pembuatan kupon QR terenkripsi, push notification FCM, dan webhook pembayaran Xendit).",
    },
    highlights: {
      en: [
        "3 dedicated role flows: Consumer geolocation discovery & checkout, Partner stock/price management & live QR coupon scanner, and Admin store/menu moderation.",
        "Serverless Supabase Edge Functions powering automated partner rotation, Xendit payment callbacks, and cryptographic QR redemption.",
        "Real-time push alerts via Firebase Cloud Messaging (FCM), Google Maps store locator, and Sentry crash telemetry.",
      ],
      id: [
        "3 alur peran terintegrasi: pencarian toko terdekat & checkout Konsumen, manajemen stok/harga & pemindai kupon QR Mitra, serta moderasi toko/katalog Admin.",
        "Supabase Edge Functions nirserver untuk algoritma rotasi toko adil, webhook pembayaran Xendit, dan validasi kupon QR kriptografis.",
        "Notifikasi real-time melalui Firebase Cloud Messaging (FCM), pemetaan lokasi Google Maps, serta pemantauan error Sentry.",
      ],
    },
    githubUrl: "https://github.com/josephineandrea/switchen-mvp-paise.git",
    videoSrc: "/videos/projects/switchen-demo.mp4",
    youtubeUrl: null,
    previewStartSec: 320,
    hasAudio: true,
    mediaType: "video",
    techStack: [
      { key: "flutter", name: "Flutter", color: "#02569B" },
      { key: "dart", name: "Dart", color: "#0175C2" },
      { key: "supabase", name: "Supabase", color: "#3ECF8E" },
      { key: "postgresql", name: "PostgreSQL", color: "#4169E1" },
      { key: "firebase", name: "Firebase FCM", color: "#FFCA28" },
      { key: "googlemaps", name: "Google Maps", color: "#4285F4" },
      { key: "payment", name: "Xendit", color: "#0052CC" },
      { key: "sentry", name: "Sentry", color: "#362D59" },
    ],
  },
  {
    id: "lift-pintar",
    index: "02",
    slug: "lift-pintar",
    title: {
      en: "Lift Pintar (3.39M DFSA Simulation)",
      id: "Lift Pintar (Simulasi 3,39 Juta Transisi DFSA)",
    },
    subtitle: {
      en: "Dual Smart Elevator Formal Automata & Combinatorial Analysis",
      id: "Pemodelan Otomata & Simulasi Kombinatorial Lift Ganda",
    },
    category: {
      en: "Data Analysis • Formal Automata",
      id: "Analisis Data • Otomata Formal",
    },
    filterTag: "ai-data",
    summary: {
      en: "Exhaustive state-space verification evaluating 3,394,880 deterministic transitions across 169,744 Cartesian states and 20 control/safety inputs for a dual 3-floor smart elevator.",
      id: "Simulasi verifikasi ruang state menyeluruh yang mengevaluasi 3.394.880 transisi deterministik pada 169.744 state gabungan dan 20 sensor kendali/keamanan sistem lift pintar ganda 3 lantai.",
    },
    description: {
      en: "A massive-scale formal modeling and simulation study designing a deadlock-free Dual Smart Elevator controller (Lift A & Lift B). Each cabin is encoded into an 11-character state vector capturing floor position, door/overload state, travel direction, timeout status, emergency generator mode, cable-snap disc brake lock, and a 3-bit floor request register, crossed via Cartesian product (412 × 412 = 169,744 states) against 20 internal, hall-call, and fault sensor triggers.",
      id: "Studi pemodelan formal dan analisis data berskala masif untuk merancang pengendali Lift Pintar Ganda 3 Lantai (Lift A & Lift B) bebas deadlock. Setiap kabin dikodekan dalam vektor state 11-karakter yang merekam lantai, status pintu/overload, arah gerak, pewaktu, mode darurat listrik/kebakaran, rem cakram tali putus, dan memori antrean biner 3-bit, lalu digabungkan melalui Cartesian product (412 × 412 = 169.744 state) terhadap 20 pemicu tombol dan sensor.",
    },
    highlights: {
      en: [
        "Evaluated 3,394,880 deterministic trials (3,564,649 populated XML cells across 159.27 MB uncompressed state matrix).",
        "Proved 62.81% (2,132,433) safety-locked invariant self-loops under overload, cable-brake, or moving-door locks vs. 37.19% (1,262,447) active state transitions.",
        "Engineered smart hall-call dispatching: Lift A idle priority, active-vs-idle load balancing, and minimum-distance cabin routing.",
      ],
      id: [
        "Mengevaluasi total 3.394.880 percobaan transisi deterministik (3.564.649 sel XML terisi dengan ukuran matriks 159,27 MB).",
        "Membuktikan 62,81% (2.132.433) invarian penguncian keamanan (overload, rem cakram, proteksi pintu saat bergerak) dan 37,19% (1.262.447) transisi operasional aktif.",
        "Merancang algoritma dispatch panggilan koridor cerdas: prioritas Lift A saat keduanya idle, pembagian beban kerja, dan pemilihan kabin terdekat.",
      ],
    },
    githubUrl: null,
    videoSrc: null,
    youtubeUrl: null,
    mediaType: "interactive-dfsa",
    techStack: [
      { key: "excel", name: "Microsoft Excel", color: "#217346" },
      { key: "automata", name: "Deterministic FSA", color: "#0016EC" },
      { key: "python", name: "Python XML Analytics", color: "#3776AB" },
      { key: "algorithm", name: "Cartesian State Space", color: "#7C3AED" },
    ],
  },
  {
    id: "competehub",
    index: "03",
    slug: "competehub",
    title: {
      en: "CompeteHub",
      id: "CompeteHub",
    },
    subtitle: {
      en: "End-to-End Competition Platform with 9 GoF Design Patterns",
      id: "Platform Manajemen Kompetisi Berbasis 9 Design Pattern",
    },
    category: {
      en: "Full-Stack Web • Software Architecture",
      id: "Web Full-Stack • Arsitektur Perangkat Lunak",
    },
    filterTag: "web",
    summary: {
      en: "Enterprise-grade Laravel competition management platform orchestrating Committees, Judges, and Participants with a real-time Command Center and 9 GoF Design Patterns.",
      id: "Platform manajemen kompetisi terpadu berbasis Laravel yang mengoordinasikan Panitia, Juri, dan Peserta lengkap dengan Competition Command Center serta 9 Design Pattern.",
    },
    description: {
      en: "Built to streamline academic and tech competitions from registration to winner announcement. CompeteHub implements 9 Gang of Four (GoF) Design Patterns (Factory, Strategy, Observer, Proxy, Iterator, Facade, Chain of Responsibility, Command, and State) powering dynamic form builders, pre-submission readiness checks, one-click bulk approvals with audit logging, automated tournament brackets, judge scoring queues, live leaderboards, and PDF certificates.",
      id: "Dirancang untuk mengelola siklus kompetisi secara menyeluruh mulai dari publikasi hingga pengumuman pemenang. CompeteHub menerapkan 9 Design Pattern (Factory, Strategy, Observer, Proxy, Iterator, Facade, Chain of Responsibility, Command, dan State) yang menggerakkan pembuat form dinamis, validasi pra-registrasi otomatis, persetujuan massal satu-klik ber-audit log, generator bracket pertandingan, antrean penilaian juri, leaderboard real-time, serta sertifikat PDF.",
    },
    highlights: {
      en: [
        "Implemented 9 GoF Design Patterns cleanly separated across Domain Core, Services, Proxies, Observers, and State Resolvers.",
        "Competition Command Center surfacing workflow bottlenecks, readiness scores, pending payments/documents, and one-click bulk review actions.",
        "Dynamic form template analyzer, team join-code management, automated round brackets, judge scoring rubrics, and DomPDF certificates.",
      ],
      id: [
        "Menerapkan 9 Design Pattern secara modular pada layer Core, Services, Proxy, Observer, dan Registration State Resolver.",
        "Competition Command Center untuk memantau bottleneck operasional, readiness score, verifikasi pembayaran/dokumen, dan aksi review satu-klik.",
        "Dilengkapi penganalisis kualitas form dinamis, manajemen tim dengan kode undangan, bracket otomatis, rubrik juri, dan sertifikat PDF.",
      ],
    },
    githubUrl: "https://github.com/motoric-o/CompeteHub.git",
    videoSrc: "/videos/projects/competehub-demo.mp4",
    youtubeUrl: null,
    mediaType: "video",
    techStack: [
      { key: "laravel", name: "Laravel", color: "#FF2D20" },
      { key: "php", name: "PHP 8.3+", color: "#777BB4" },
      { key: "postgresql", name: "PostgreSQL", color: "#4169E1" },
      { key: "tailwindcss", name: "Tailwind CSS", color: "#06B6D4" },
      { key: "alpinejs", name: "Alpine.js", color: "#8BC0D0" },
      { key: "vite", name: "Vite", color: "#646CFF" },
    ],
  },
  {
    id: "fake-job-detector",
    index: "04",
    slug: "fake-job-detector",
    title: {
      en: "JobShield AI: Fake Job Detector",
      id: "JobShield AI: Detektor Lowongan Palsu",
    },
    subtitle: {
      en: "NLP, BiLSTM & Gemini Explainable AI Scam Detector",
      id: "Detektor Penipuan Loker Berbasis NLP, BiLSTM & Gemini AI",
    },
    category: {
      en: "Machine Learning • NLP & GenAI",
      id: "Machine Learning • NLP & GenAI",
    },
    filterTag: "ai-data",
    summary: {
      en: "Bilingual AI recruitment-scam detector combining TF-IDF Logistic Regression, Bidirectional LSTM trained on ~180k records, URL scraping, and Google Gemini Explainable AI.",
      id: "Sistem AI pendeteksi lowongan kerja palsu dwibahasa yang memadukan Logistic Regression TF-IDF, BiLSTM (~180 ribu data), web scraping URL, dan Explainable AI Google Gemini.",
    },
    description: {
      en: "JobShield AI protects students and job seekers from recruitment fraud, travel-reimbursement traps, and remote-work phishing. It pairs an ensemble of classical NLP (TF-IDF + Logistic Regression) and Deep Learning (Keras Bidirectional LSTM trained on a unified ~180,000-posting corpus) with Indonesian salary-anomaly heuristics, automatic EN ↔ ID translation, BeautifulSoup URL extraction, and critical reasoning via Google Gemini.",
      id: "JobShield AI melindungi mahasiswa dan pencari kerja dari penipuan lowongan palsu, modus talangan tiket travel, serta phishing kerja remote. Sistem menggabungkan model Ensemble NLP klasik (TF-IDF + Logistic Regression) dan Deep Learning (Bidirectional LSTM pada dataset terpadu ~180.000 lowongan) dengan deteksi anomali gaji Indonesia, translasi otomatis EN ↔ ID, ekstraksi URL BeautifulSoup, serta penalaran kritis Google Gemini.",
    },
    highlights: {
      en: [
        "Hybrid Ensemble pipeline uniting TF-IDF Logistic Regression and TensorFlow/Keras BiLSTM across 4 selectable dataset tiers (up to ~180k unified postings).",
        "Explainable AI breakdown pinpointing 7 scam modus operandi categories (upfront admin fees, travel reimbursement scams, MLM/downline traps, unrealistic UMR multiples).",
        "Supports direct job-post text analysis, live URL scraping via BeautifulSoup4, and cross-lingual EN ↔ ID auto-translation.",
      ],
      id: [
        "Pipeline Ensemble hibrida yang menyatukan Logistic Regression TF-IDF dan TensorFlow BiLSTM pada dataset terpadu ~180.000 data lowongan.",
        "Explainable AI transparan yang mengurai 7 kategori modus penipuan (biaya admin di muka, modus travel reimbursement, skema MLM, hingga gaji tak wajar).",
        "Mendukung analisis teks langsung, ekstraksi tautan URL lowongan dengan BeautifulSoup4, serta penerjemahan otomatis lintas bahasa.",
      ],
    },
    githubUrl: "https://github.com/VHose/DetectFakeJobs.git",
    videoSrc: "/videos/projects/fake-job-detector-demo.mp4",
    youtubeUrl: null,
    mediaType: "video",
    techStack: [
      { key: "python", name: "Python", color: "#3776AB" },
      { key: "scikitlearn", name: "Scikit-learn", color: "#F7931E" },
      { key: "tensorflow", name: "TensorFlow BiLSTM", color: "#FF6F00" },
      { key: "googlegemini", name: "Google Gemini AI", color: "#4285F4" },
      { key: "streamlit", name: "Streamlit", color: "#FF4B4B" },
      { key: "pandas", name: "Pandas", color: "#150458" },
      { key: "numpy", name: "NumPy", color: "#013243" },
    ],
  },
  {
    id: "pemesanan-tiket",
    index: "05",
    slug: "pemesanan-tiket",
    title: {
      en: "TixVent: Event Ticketing Platform",
      id: "TixVent: Platform Pemesanan Tiket Acara",
    },
    subtitle: {
      en: "Full-Stack React 19 & Laravel 12 Ticketing with Smart Waiting List",
      id: "Platform Tiket React 19 & Laravel 12 dengan Waiting List Cerdas",
    },
    category: {
      en: "Full-Stack Web • FinTech Integration",
      id: "Web Full-Stack • Integrasi Pembayaran",
    },
    filterTag: "web",
    summary: {
      en: "Decoupled React 19 TypeScript SPA and Laravel 12 Sanctum API featuring event discovery, automated waiting-list queues, Xendit payments, QR e-ticket PDFs, and organizer analytics.",
      id: "Aplikasi pemesanan tiket terpisah berbasis React 19 TypeScript dan Laravel 12 Sanctum API dengan fitur antrean waiting list otomatis, pembayaran Xendit, e-tiket QR PDF, dan analitik.",
    },
    description: {
      en: "Built for multi-role event operations across Attendees, Organizers, and Administrators. Attendees browse spotlight carousels, filter events by category/type, join automated waiting lists when tickets sell out, pay seamlessly via Xendit, and download QR-coded PDF tickets. Organizers validate entry via live browser camera QR scanning and monitor revenue/review metrics with ApexCharts.",
      id: "Dirancang untuk operasional acara modern bagi Pengguna, Organizer, dan Admin. Pengguna dapat menjelajahi katalog acara interaktif, bergabung ke antrean waiting list otomatis saat tiket habis, membayar melalui Xendit, dan mengunduh e-tiket PDF ber-QR. Organizer memvalidasi kehadiran melalui pemindai kamera QR langsung serta memantau pendapatan dan ulasan menggunakan ApexCharts.",
    },
    highlights: {
      en: [
        "Decoupled SPA architecture: React 19 + TypeScript + Tailwind/Flowbite frontend communicating with a Laravel 12 Sanctum REST API.",
        "Automated waiting-list queue management when ticket quotas are exhausted, paired with Xendit checkout & payment status callbacks.",
        "Downloadable QR PDF tickets (jsPDF/DomPDF), live Organizer QR check-in scanner, and interactive ApexCharts dashboards.",
      ],
      id: [
        "Arsitektur SPA modern: frontend React 19 + TypeScript + Tailwind/Flowbite terhubung ke REST API Laravel 12 Sanctum.",
        "Sistem antrean waiting list cerdas saat kuota tiket penuh, terintegrasi dengan gerbang pembayaran Xendit.",
        "Unduhan e-tiket PDF ber-kode QR, pemindai kamera QR check-in untuk Organizer, serta dashboard grafik ApexCharts.",
      ],
    },
    githubUrl: "https://github.com/Krytop113/PWL-PemesananTiket.git",
    videoSrc: "/videos/projects/pemesanan-tiket-demo.mp4",
    youtubeUrl: null,
    mediaType: "video",
    techStack: [
      { key: "react", name: "React 19", color: "#61DAFB" },
      { key: "typescript", name: "TypeScript", color: "#3178C6" },
      { key: "laravel", name: "Laravel 12", color: "#FF2D20" },
      { key: "mysql", name: "MySQL", color: "#4479A1" },
      { key: "tailwindcss", name: "Tailwind CSS", color: "#06B6D4" },
      { key: "vite", name: "Vite", color: "#646CFF" },
      { key: "payment", name: "Xendit", color: "#0052CC" },
      { key: "qrcode", name: "QR Ticketing", color: "#111827" },
    ],
  },
  {
    id: "inventaris-lab",
    index: "06",
    slug: "inventaris-lab",
    title: {
      en: "University Lab Inventory System",
      id: "Sistem Inventaris Laboratorium",
    },
    subtitle: {
      en: "5-Role Asset, Room Floorplan Grid & Procurement Architecture",
      id: "Sistem Aset, Denah Ruangan Interaktif & Pengadaan 5 Peran",
    },
    category: {
      en: "Full-Stack Micro-Backend • NoSQL",
      id: "Full-Stack Terpisah • REST API & NoSQL",
    },
    filterTag: "web",
    summary: {
      en: "Dual-backend/frontend institutional system (Express.js 5 + MongoDB REST API & Laravel 11 UI) featuring 2D interactive lab floorplans, QR hardware tracking, and multi-tier procurement approvals.",
      id: "Sistem informasi inventaris kampus berarsitektur ganda (REST API Express.js 5 + MongoDB & UI Laravel 11) dengan denah grid ruangan interaktif, pelacakan QR per-PC, dan alur pengadaan bertingkat.",
    },
    description: {
      en: "Designed for university computer laboratories serving five institutional roles (Administrator, Admin Staff, Lab Staff, Head of Lab, and Head of Study Program). Combines a Node.js/Express 5 + Mongoose REST API with a Laravel 11 web portal to manage interactive room grid floorplans, per-PC hardware conditions, consumable stock (BHP), maintenance logs, QR code scanning, OTP password resets, and formal procurement workflows.",
      id: "Dibangun untuk kebutuhan tata kelola laboratorium komputer universitas dengan 5 peran akses (Administrator, Staf Administrasi, Staf Laboratorium, Kepala Lab, dan Kaprodi). Memadukan REST API Node.js/Express 5 + MongoDB dengan portal web Laravel 11 untuk mengelola tata letak denah PC di ruangan secara visual, kondisi perangkat per-PC, stok BHP, riwayat pemeliharaan, scan QR aset, OTP email, hingga persetujuan pengadaan barang.",
    },
    highlights: {
      en: [
        "Interactive 2D Room Grid Floorplan mapping exact PC coordinates and hardware health across laboratory rooms.",
        "End-to-end institutional procurement pipeline: Head of Lab item drafting → Kaprodi per-item approval/rejection → Admin Staff reception & QR tagging.",
        "JWT + session authentication, Nodemailer OTP email recovery, and 14 structured Mongoose domain models.",
      ],
      id: [
        "Denah Ruangan Grid 2D interaktif untuk memetakan posisi meja PC dan memantau kondisi komponen perangkat keras tiap unit.",
        "Alur pengadaan institusional lengkap: penyusunan draf oleh Kepala Lab → persetujuan per-item oleh Kaprodi → penerimaan barang & cetak QR oleh Staf Admin.",
        "Autentikasi JWT berlapis, pemulihan kata sandi via OTP email Nodemailer, serta 14 skema koleksi Mongoose terstruktur.",
      ],
    },
    githubUrl: "https://github.com/Krytop113/PWL-SistemInventarisLab.git",
    videoSrc: "/videos/projects/inventaris-lab-demo.mp4",
    youtubeUrl: null,
    mediaType: "video",
    techStack: [
      { key: "nodejs", name: "Node.js", color: "#339933" },
      { key: "express", name: "Express 5", color: "#334155" },
      { key: "mongodb", name: "MongoDB", color: "#47A248" },
      { key: "mongoose", name: "Mongoose", color: "#880000" },
      { key: "laravel", name: "Laravel 11", color: "#FF2D20" },
      { key: "php", name: "PHP", color: "#777BB4" },
      { key: "tailwindcss", name: "Tailwind CSS", color: "#06B6D4" },
      { key: "jwt", name: "JWT & QRCode", color: "#D63AFF" },
    ],
  },
  {
    id: "rupak",
    index: "07",
    slug: "rupak",
    title: {
      en: "RUPAK: Courier Route Optimizer",
      id: "RUPAK: Simulator Rute Distribusi Paket",
    },
    subtitle: {
      en: "Dijkstra Shortest-Path & Multi-Criteria Greedy Logistics Simulator",
      id: "Simulator Logistik Algoritma Dijkstra & Greedy Multi-Kriteria",
    },
    category: {
      en: "Algorithmic Simulation • Graph Theory",
      id: "Simulasi Algoritma • Teori Graf",
    },
    filterTag: "ai-data",
    summary: {
      en: "Interactive city-scale courier routing simulator pairing custom Dijkstra shortest-path traversal with a multi-criteria Greedy scoring engine and step-by-step Vis-Network graph playback.",
      id: "Simulator optimasi rute kurir skala kota yang menggabungkan algoritma jalur terpendek Dijkstra buatan sendiri dengan skor Greedy multi-kriteria serta pemutar animasi graf interaktif.",
    },
    description: {
      en: "Developed for Algorithmic Strategy (STRAGO), RUPAK optimizes multi-trip courier deliveries under real operational constraints: vehicle cubic capacity, package urgency priorities, strict delivery deadlines, service unloading durations, depot reload cycles, and an 8-hour courier shift cap. Tested on custom CSV topologies including a 20-node Bandung network and 50-node stress benchmark.",
      id: "Dikembangkan pada mata kuliah Strategi Algoritmik (STRAGO), RUPAK mengoptimalkan pengiriman paket multi-rit dengan kendala operasional nyata: kapasitas muatan kendaraan, tingkat prioritas, batas waktu pengiriman (deadline), durasi bongkar muat, pengisian ulang di depot, dan batas jam kerja kurir 8 jam. Diuji pada topologi jaringan 20 titik Kota Bandung hingga 50 titik.",
    },
    highlights: {
      en: [
        "From-scratch implementation of Dijkstra's shortest-path algorithm coupled with dynamic capacity, deadline, and multi-factor Greedy scoring.",
        "Interactive step-by-step Vis-Network graph player with Play/Pause, timeline scrubber, speed control, and depot-reload trip breakdown.",
        "Supports CSV topology upload, customizable template generation, live tabular data editing, and comprehensive courier shift telemetry.",
      ],
      id: [
        "Implementasi mandiri algoritma jalur terpendek Dijkstra yang dipadukan dengan pemfilteran kapasitas, deadline, dan fungsi skor Greedy.",
        "Pemutar animasi graf jaringan interaktif (Play/Pause, slider langkah, pengatur kecepatan) lengkap dengan rincian per-rit dan muat ulang depot.",
        "Mendukung unggah topologi CSV (termasuk skenario 20 node Bandung & 50 node), editor tabel langsung, serta ringkasan jam kerja kurir.",
      ],
    },
    githubUrl: "https://github.com/VHose/Rupak.git",
    videoSrc: "/videos/projects/rupak-demo.mp4",
    youtubeUrl: null,
    mediaType: "video",
    techStack: [
      { key: "python", name: "Python", color: "#3776AB" },
      { key: "streamlit", name: "Streamlit", color: "#FF4B4B" },
      { key: "numpy", name: "NumPy", color: "#013243" },
      { key: "pandas", name: "Pandas", color: "#150458" },
      { key: "algorithm", name: "Dijkstra + Greedy", color: "#0016EC" },
      { key: "javascript", name: "Vis-Network JS", color: "#F7DF1E" },
    ],
  },
  {
    id: "tore",
    index: "08",
    slug: "tore-web",
    title: {
      en: "TORE: Territory Running Platform",
      id: "TORE: Platform Lari Perebutan Wilayah",
    },
    subtitle: {
      en: "Gamified GPS Running Showcase & Full-Funnel Digital Marketing Web",
      id: "Web Pemasaran Digital & Simulator Aplikasi Lari Bergamifikasi",
    },
    category: {
      en: "Frontend Web • Growth & Technical SEO",
      id: "Frontend Modern • Pemasaran Digital & SEO",
    },
    filterTag: "web",
    summary: {
      en: "High-converting Next.js 16 & Tailwind CSS v4 digital marketing platform for TORE, featuring an interactive Territory Map Simulator, TOFU/MOFU/BOFU lead funnels, and Schema.org JSON-LD SEO.",
      id: "Website pemasaran digital berkonversi tinggi berbasis Next.js 16 & Tailwind CSS v4 untuk aplikasi lari TORE, dilengkapi Simulator Peta Wilayah interaktif, funnel akuisisi berjenjang, dan SEO JSON-LD.",
    },
    description: {
      en: "Created for Digital Marketing, TORE (Territory Ownership & Running Experience) reimagines everyday GPS runs as competitive faction territory capture. The web platform engineers a complete conversion journey from emotional storytelling and an interactive territory-claiming map simulator to VIP pre-registration (TOFU), community onboarding (MOFU), seasonal leaderboards, membership tiers, and technical SEO rich results.",
      id: "Dibangun untuk proyek Digital Marketing, TORE (Territory Ownership & Running Experience) mengubah aktivitas lari berbasis GPS menjadi permainan perebutan wilayah antar-faksi di peta. Website ini merancang perjalanan konversi utuh mulai dari storytelling emosional, simulator klaim peta interaktif, pra-registrasi VIP (TOFU), komunitas pelari (MOFU), papan peringkat musiman, paket keanggotaan, hingga optimasi SEO teknis Schema.org.",
    },
    highlights: {
      en: [
        "Interactive Territory Map Simulator allowing visitors to preview GPS polygon capture and faction leaderboards directly in the hero section.",
        "Structured TOFU → MOFU → BOFU marketing architecture with VIP pre-registration, community funnels, runner story modals, and pricing tiers.",
        "Full technical SEO implementation: Schema.org SoftwareApplication JSON-LD, OpenGraph/Twitter cards, dynamic sitemap.ts, and robots.ts.",
      ],
      id: [
        "Simulator Peta Wilayah interaktif di halaman utama untuk merasakan mekanisme klaim poligon rute GPS secara langsung.",
        "Arsitektur funnel pemasaran TOFU → MOFU → BOFU terstruktur mencakup pra-registrasi VIP, integrasi komunitas, modal cerita pelari, dan tabel membership.",
        "Optimasi SEO teknis menyeluruh dengan Schema.org SoftwareApplication JSON-LD, metadata OpenGraph, sitemap dinamis, dan robots.ts.",
      ],
    },
    githubUrl: "https://github.com/VHose/Tore-Web.git",
    videoSrc: "/videos/projects/tore-demo.mp4",
    youtubeUrl: null,
    mediaType: "video",
    techStack: [
      { key: "nextjs", name: "Next.js 16", color: "#111827" },
      { key: "react", name: "React 19", color: "#61DAFB" },
      { key: "typescript", name: "TypeScript", color: "#3178C6" },
      { key: "tailwindcss", name: "Tailwind CSS v4", color: "#06B6D4" },
    ],
  },
  {
    id: "fella-house",
    index: "09",
    slug: "fella-house",
    title: {
      en: "Fella House: 2D Graphics Engine",
      id: "Fella House: Engine Grafika 2D Mandiri",
    },
    subtitle: {
      en: "Pixel-Buffer Rasterization, Flood-Fill & 3×3 Matrix Puzzle Game",
      id: "Game Puzzle Mewarnai Berbasis Manipulasi Piksel & Matriks 3×3",
    },
    category: {
      en: "Computer Graphics • Custom Engine",
      id: "Grafika Komputer • Engine Buatan Sendiri",
    },
    filterTag: "mobile-graphics",
    summary: {
      en: "Interactive story-driven house-painting puzzle game built on a custom raw ImageData pixel engine implementing DDA lines, polar circles, stack flood-fill, and 3×3 affine transformation matrices.",
      id: "Aplikasi game puzzle mewarnai rumah interaktif yang dibangun murni dengan manipulasi buffer piksel ImageData menggunakan algoritma garis DDA, lingkaran polar, flood-fill stack, dan matriks transformasi 3×3.",
    },
    description: {
      en: "Built for Computer Graphics without relying on high-level Canvas shape APIs. Every architectural element (roof, main wall, garage, windows, door, ventilation, and the animated character Fella) is plotted pixel-by-pixel into an RGBA ImageData buffer via custom libraries (graflib.js & matriks.js). Clicking each house section launches a paint-sponge sliding puzzle animated with 3×3 homogeneous translation, rotation, and fixed-point scaling matrices.",
      id: "Dikembangkan untuk mata kuliah Grafika Komputer tanpa mengandalkan fungsi gambar bentuk instan bawaan Canvas. Seluruh elemen rumah mulai dari atap, dinding utama, garasi, jendela, pintu, ventilasi, hingga animasi mulut karakter Fella digambar piksel demi piksel ke dalam buffer ImageData melalui pustaka buatan sendiri (graflib.js & matriks.js). Setiap bagian rumah memiliki mini-game puzzle spons cat yang digerakkan oleh matriks transformasi homogen 3×3.",
    },
    highlights: {
      en: [
        "Custom low-level rasterizer (graflib.js): direct RGBA pixel plotting, DDA line rasterization, polar circle drawing, polygon rendering, and iterative stack-based Flood Fill.",
        "Custom 3×3 homogeneous linear algebra module (matriks.js) supporting translation, rotation, scaling, and fixed-pivot composite transformations.",
        "6 interactive house-part puzzle stages with persistent cross-scene coloring state and animated character dialogue.",
      ],
      id: [
        "Pustaka rasterisasi level rendah mandiri (graflib.js): plot piksel RGBA langsung, garis DDA, lingkaran polar, poligon, dan pewarnaan Stack Flood Fill.",
        "Modul aljabar matriks homogen 3×3 (matriks.js) untuk operasi translasi, rotasi, penskalaan, serta transformasi titik pusat tetap.",
        "6 tahapan puzzle bagian rumah interaktif dengan penyimpanan progres warna lintas halaman dan dialog karakter beranimasi.",
      ],
    },
    githubUrl: "https://github.com/josephineandrea/fella-house.git",
    videoSrc: "/videos/projects/fella-house-demo.mp4",
    youtubeUrl: null,
    mediaType: "video",
    techStack: [
      { key: "html5", name: "HTML5 ImageData", color: "#E34F26" },
      { key: "javascript", name: "JavaScript ES6", color: "#F7DF1E" },
      { key: "css3", name: "CSS3", color: "#1572B6" },
      { key: "algorithm", name: "DDA, FloodFill & 3×3 Matrix", color: "#0016EC" },
    ],
  },
];
