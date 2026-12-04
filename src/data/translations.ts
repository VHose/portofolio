import type { Locale } from "./profile";

export interface UITranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    credentials: string;
    contact: string;
    letsTalk: string;
    menuLabel: string;
    menuOpen: string;
    menuClose: string;
    getInTouch: string;
    menuPromptTop: string;
    menuPromptBottom: string;
    emailBtn: string;
    whatsappBtn: string;
    langLabel: string;
  };
  hero: {
    roleLabel: string;
    locationLabel: string;
    scrollHint: string;
    viewProjectsCta: string;
    contactCta: string;
  };
  about: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    capabilitiesLabel: string;
    topSkillsLabel: string;
    photoToggleLabel: string;
    capabilities: {
      title: string;
      body: string;
    }[];
  };
  experience: {
    eyebrow: string;
    stickyLeadHighlight: string;
    stickyMiddleConnector: string;
    stickyMiddleCircle: string;
    stickyMiddleAfter: string;
    stickyHeadlineAccent: string;
    stickySubcopy: string;
    timelineEyebrow: string;
    timelineHeadingBefore: string;
    timelineHeadingAccent: string;
    viewFullImage: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitleBefore: string;
    subtitleAccent: string;
    subtitleAfter: string;
    filters: {
      all: string;
      web: string;
      aiData: string;
      mobileGraphics: string;
    };
    cardActions: {
      watchDemo: string;
      inspectDetails: string;
      exploreSimulator: string;
      sourceCode: string;
      privateAcademic: string;
      audioIncluded: string;
      livePreview: string;
    };
    modal: {
      close: string;
      overview: string;
      keyHighlights: string;
      techStack: string;
      openGithub: string;
      unmuteHint: string;
    };
    dfsa: {
      badge: string;
      title: string;
      subtitle: string;
      stateVectorTitle: string;
      simulatorTitle: string;
      simulatorHint: string;
      currentStateLabel: string;
      triggerLabel: string;
      nextStateLabel: string;
      activeLabel: string;
      invariantLabel: string;
      sheetsLabel: string;
    };
  };
  credentials: {
    certEyebrow: string;
    certTitle: string;
    verifyCredential: string;
    previewCertificate: string;
    eduEyebrow: string;
    eduTitle: string;
  };
  marquee: {
    statement: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    subcopy: string;
    sayHello: string;
    whatsapp: string;
    linkedin: string;
    github: string;
  };
  footer: {
    taglineLine1: string;
    taglineLine2: string;
    exploreHeading: string;
    contactHeading: string;
    rightsReserved: string;
    craftedNote: string;
  };
}

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "valentino_portfolio_locale";

export const UI_TRANSLATIONS: Record<Locale, UITranslationSchema> = {
  en: {
    meta: {
      title: "Valentino Hose · Full-Stack Web Developer & Data Analyst",
      description:
        "Official portfolio of Valentino Hose, Informatics Engineering Undergraduate (4.00 SGPA Dean's List), President of HMIF Maranatha, Assistant Lecturer, and BRICS Industrial Innovation Contest Awardee.",
    },
    nav: {
      home: "HOME",
      about: "ABOUT",
      experience: "EXPERIENCE",
      projects: "PROJECTS",
      credentials: "CREDENTIALS",
      contact: "CONTACT",
      letsTalk: "LET'S TALK",
      menuLabel: "MENU",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
      getInTouch: "Get in touch",
      menuPromptTop: "Have an idea?",
      menuPromptBottom: "Let's collaborate.",
      emailBtn: "EMAIL",
      whatsappBtn: "WHATSAPP",
      langLabel: "Switch language",
    },
    hero: {
      roleLabel: "FULL-STACK WEB DEVELOPER & DATA ANALYST",
      locationLabel: "BANDUNG, INDONESIA · SGPA 4.00",
      scrollHint: "Scroll to explore",
      viewProjectsCta: "EXPLORE 9 PROJECTS",
      contactCta: "GET IN TOUCH",
    },
    about: {
      eyebrow: "ABOUT & CAPABILITIES",
      headlineLine1: "Engineering Clear",
      headlineLine2: "Digital Impact",
      capabilitiesLabel: "CORE PILLARS",
      topSkillsLabel: "CORE COMPETENCIES",
      photoToggleLabel: "Switch Photo",
      capabilities: [
        {
          title: "Full-Stack Web Systems",
          body: "Architecting clean, scalable applications with Next.js, React, TypeScript, Laravel, Express, and relational or NoSQL databases.",
        },
        {
          title: "Data Analysis & Simulation",
          body: "Transforming large-scale combinatorial models, 3.39M-trial automata matrices, and multi-criteria heuristics into clear technical decisions.",
        },
        {
          title: "Applied Machine Learning & AI",
          body: "Integrating NLP, Bidirectional LSTM deep learning, and Google Gemini Explainable AI into practical user-facing products.",
        },
        {
          title: "Leadership, Mentorship & Community",
          body: "Leading 6 flagship HMIF programs as President, mentoring across 5+ Informatics courses, and contributing directly to local community events.",
        },
      ],
    },
    experience: {
      eyebrow: "EXPERIENCE, LEADERSHIP & COMMUNITY",
      stickyLeadHighlight: "Leading teams",
      stickyMiddleConnector: ", ",
      stickyMiddleCircle: "teaching",
      stickyMiddleAfter: " fundamentals, ",
      stickyHeadlineAccent: "shipping impact.",
      stickySubcopy:
        "Five key milestones across student governance, university teaching, international innovation, developer advocacy, and direct community outreach.",
      timelineEyebrow: "CHRONOLOGICAL RECORD & DOCUMENTATION",
      timelineHeadingBefore: "Complete ",
      timelineHeadingAccent: "Experience Log",
      viewFullImage: "Click to enlarge",
    },
    projects: {
      eyebrow: "SELECTED ENGINEERING WORKS (09)",
      title: "featured projects",
      subtitleBefore: "A curated set of ",
      subtitleAccent: "nine end-to-end systems",
      subtitleAfter:
        " spanning full-stack web architectures, mobile cloud marketplaces, machine learning, custom pixel graphics, and 3.39M-trial formal simulation.",
      filters: {
        all: "All Works (9)",
        web: "Full-Stack & Web (4)",
        aiData: "AI, Algorithms & Data (3)",
        mobileGraphics: "Mobile & Graphics (2)",
      },
      cardActions: {
        watchDemo: "Inspect & Watch Full Demo",
        inspectDetails: "Inspect Architecture",
        exploreSimulator: "Explore Interactive DFSA",
        sourceCode: "GitHub Repo",
        privateAcademic: "Simulation Dataset",
        audioIncluded: "Audio Included",
        livePreview: "Interactive Preview",
      },
      modal: {
        close: "Close",
        overview: "System Overview",
        keyHighlights: "Engineering Highlights",
        techStack: "Technology Stack",
        openGithub: "View Source on GitHub",
        unmuteHint: "Audio controls enabled in player",
      },
      dfsa: {
        badge: "3,394,880 DETERMINISTIC TRIALS",
        title: "Dual Smart Elevator DFSA Telemetry",
        subtitle:
          "Interactive breakdown of LIFT PINTAR.xlsx: 412 × 412 Cartesian composite states evaluated across 20 cabin, hall-call, and emergency safety sensors.",
        stateVectorTitle: "11-Character State Vector Anatomy",
        simulatorTitle: "Live Deterministic Transition Inspector",
        simulatorHint: "Select a verified scenario from the 3.39M transition matrix:",
        currentStateLabel: "Current Composite State",
        triggerLabel: "Input Signal",
        nextStateLabel: "Next Deterministic State",
        activeLabel: "Active Transitions (37.19%)",
        invariantLabel: "Safety-Locked Invariants (62.81%)",
        sheetsLabel: "Workbook Architecture",
      },
    },
    credentials: {
      certEyebrow: "VERIFIED CREDENTIALS",
      certTitle: "certifications",
      verifyCredential: "Verify Credential",
      previewCertificate: "View Certificate",
      eduEyebrow: "ACADEMIC BACKGROUND",
      eduTitle: "education",
    },
    marquee: {
      statement: "Engineering Functional Web Systems & Data-Driven Solutions.",
    },
    contact: {
      eyebrow: "open for internships, collaborations & technical discussions",
      headline: "let's talk.",
      subcopy:
        "Always glad to connect with engineers, educators, and teams building thoughtful web software and data-informed products.",
      sayHello: "SEND EMAIL",
      whatsapp: "WHATSAPP",
      linkedin: "LINKEDIN",
      github: "GITHUB",
    },
    footer: {
      taglineLine1: "Valentino Hose builds purposeful web systems",
      taglineLine2: "grounded in clean architecture and data clarity.",
      exploreHeading: "EXPLORE",
      contactHeading: "DIRECT CONTACT",
      rightsReserved: "All rights reserved.",
      craftedNote: "Bandung, Indonesia · EN / ID Bilingual Portfolio",
    },
  },
  id: {
    meta: {
      title: "Valentino Hose · Pengembang Web Full-Stack & Analis Data",
      description:
        "Portofolio resmi Valentino Hose, Mahasiswa Teknik Informatika UK Maranatha (IPS 4.00 Dean's List), Ketua HMIF Maranatha, Asisten Dosen, dan Peraih Penghargaan BRICS Industrial Innovation Contest 2026.",
    },
    nav: {
      home: "BERANDA",
      about: "TENTANG",
      experience: "PENGALAMAN",
      projects: "PROYEK",
      credentials: "SERTIFIKASI",
      contact: "KONTAK",
      letsTalk: "DISKUSI YUK",
      menuLabel: "MENU",
      menuOpen: "Buka menu navigasi",
      menuClose: "Tutup menu navigasi",
      getInTouch: "Hubungi langsung",
      menuPromptTop: "Punya ide proyek?",
      menuPromptBottom: "Mari berkolaborasi.",
      emailBtn: "EMAIL",
      whatsappBtn: "WHATSAPP",
      langLabel: "Ganti bahasa",
    },
    hero: {
      roleLabel: "PENGEMBANG WEB FULL-STACK & ANALIS DATA",
      locationLabel: "BANDUNG, INDONESIA · IPS 4.00",
      scrollHint: "Gulir untuk menjelajah",
      viewProjectsCta: "LIHAT 9 PROYEK",
      contactCta: "HUBUNGI SAYA",
    },
    about: {
      eyebrow: "PROFIL & KAPABILITAS",
      headlineLine1: "Merancang Solusi",
      headlineLine2: "Berdampak Nyata",
      capabilitiesLabel: "PILAR UTAMA",
      topSkillsLabel: "KEAHLIAN INTI",
      photoToggleLabel: "Ganti Foto",
      capabilities: [
        {
          title: "Rekayasa Web Full-Stack",
          body: "Membangun aplikasi web terukur dengan Next.js, React, TypeScript, Laravel, Express, serta database relasional maupun NoSQL.",
        },
        {
          title: "Analisis Data & Simulasi",
          body: "Mengolah pemodelan kombinatorial berskala besar, matriks otomata 3,39 juta transisi, dan heuristik multi-kriteria menjadi keputusan presisi.",
        },
        {
          title: "Machine Learning & AI Terapan",
          body: "Mengintegrasikan NLP, deep learning Bidirectional LSTM, dan Explainable AI Google Gemini ke dalam aplikasi yang mudah digunakan.",
        },
        {
          title: "Kepemimpinan, Pengajaran & Masyarakat",
          body: "Memimpin 6 program unggulan HMIF sebagai Ketua Himpunan, membimbing di 5+ mata kuliah Informatika, serta aktif terjun di kegiatan masyarakat.",
        },
      ],
    },
    experience: {
      eyebrow: "PENGALAMAN, KEPEMIMPINAN & MASYARAKAT",
      stickyLeadHighlight: "Memimpin organisasi",
      stickyMiddleConnector: ", ",
      stickyMiddleCircle: "mengajar",
      stickyMiddleAfter: " fondasi, ",
      stickyHeadlineAccent: "menghadirkan karya.",
      stickySubcopy:
        "Lima tonggak perjalanan melintasi kepemimpinan himpunan, asistensi pengajaran kampus, inovasi internasional, komunitas developer, dan pengabdian masyarakat langsung.",
      timelineEyebrow: "CATATAN KRONOLOGIS & DOKUMENTASI",
      timelineHeadingBefore: "Rekam Jejak ",
      timelineHeadingAccent: "Pengalaman Lengkap",
      viewFullImage: "Klik untuk memperbesar",
    },
    projects: {
      eyebrow: "KARYA REKAYASA TERPILIH (09)",
      title: "proyek unggulan",
      subtitleBefore: "Rangkaian ",
      subtitleAccent: "sembilan sistem end-to-end",
      subtitleAfter:
        " yang mencakup arsitektur web full-stack, marketplace cloud mobile, machine learning, engine grafika piksel mandiri, dan simulasi formal 3,39 juta transisi.",
      filters: {
        all: "Semua Karya (9)",
        web: "Web & Full-Stack (4)",
        aiData: "AI, Algoritma & Data (3)",
        mobileGraphics: "Mobile & Grafika (2)",
      },
      cardActions: {
        watchDemo: "Detail & Putar Video Penuh",
        inspectDetails: "Detail Arsitektur",
        exploreSimulator: "Buka Simulator DFSA",
        sourceCode: "Repo GitHub",
        privateAcademic: "Dataset Simulasi",
        audioIncluded: "Tersedia Audio",
        livePreview: "Pratinjau Interaktif",
      },
      modal: {
        close: "Tutup",
        overview: "Ringkasan Sistem",
        keyHighlights: "Sorotan Rekayasa Utama",
        techStack: "Teknologi yang Digunakan",
        openGithub: "Lihat Kode di GitHub",
        unmuteHint: "Kontrol suara tersedia pada pemutar video",
      },
      dfsa: {
        badge: "3.394.880 PERCOBAAN DETERMINISTIK",
        title: "Telemetri DFSA Lift Pintar Ganda",
        subtitle:
          "Eksplorasi interaktif LIFT PINTAR.xlsx: 412 × 412 state komposit Cartesian yang dievaluasi terhadap 20 tombol kabin, panggilan luar, dan sensor keamanan darurat.",
        stateVectorTitle: "Anatomi Vektor State 11-Karakter",
        simulatorTitle: "Inspektor Transisi Deterministik Langsung",
        simulatorHint: "Pilih skenario terverifikasi dari matriks 3,39 juta transisi:",
        currentStateLabel: "State Gabungan Saat Ini",
        triggerLabel: "Sinyal Input",
        nextStateLabel: "State Deterministik Berikutnya",
        activeLabel: "Transisi Aktif (37,19%)",
        invariantLabel: "Invarian Kunci Aman (62,81%)",
        sheetsLabel: "Arsitektur Lembar Kerja",
      },
    },
    credentials: {
      certEyebrow: "SERTIFIKASI RESMI",
      certTitle: "sertifikasi",
      verifyCredential: "Verifikasi Kredensial",
      previewCertificate: "Lihat Sertifikat",
      eduEyebrow: "LATAR BELAKANG AKADEMIK",
      eduTitle: "pendidikan",
    },
    marquee: {
      statement: "Merancang Sistem Web Fungsional & Solusi Berbasis Data.",
    },
    contact: {
      eyebrow: "terbuka untuk magang, kolaborasi & diskusi teknis",
      headline: "mari diskusi.",
      subcopy:
        "Selalu terbuka untuk terhubung dengan sesama pengembang, praktisi industri, dan rekan kolaborasi di bidang pengembangan web maupun analisis data.",
      sayHello: "KIRIM EMAIL",
      whatsapp: "WHATSAPP",
      linkedin: "LINKEDIN",
      github: "GITHUB",
    },
    footer: {
      taglineLine1: "Valentino Hose membangun solusi web terstruktur",
      taglineLine2: "berlandaskan arsitektur bersih dan ketajaman analisis data.",
      exploreHeading: "NAVIGASI",
      contactHeading: "KONTAK LANGSUNG",
      rightsReserved: "Seluruh hak cipta dilindungi.",
      craftedNote: "Bandung, Indonesia · Portofolio Dwibahasa EN / ID",
    },
  },
};
