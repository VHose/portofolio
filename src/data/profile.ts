export type Locale = "en" | "id";

export type LocalizedString = Record<Locale, string>;
export type LocalizedStringArray = Record<Locale, string[]>;

export interface MetricItem {
  value: string;
  suffix?: string;
  label: LocalizedString;
  detail: LocalizedString;
}

export interface MediaEvidenceItem {
  src: string;
  caption: LocalizedString;
  kind: "photo" | "certificate";
}

export interface StickyHighlightCard {
  id: string;
  index: string;
  category: LocalizedString;
  period: LocalizedString;
  title: LocalizedString;
  organization: LocalizedString;
  summary: LocalizedString;
  bullets: LocalizedStringArray;
}

export interface ExperienceRoleItem {
  title: LocalizedString;
  period: LocalizedString;
  bullets: LocalizedStringArray;
  media?: MediaEvidenceItem[];
}

export interface ExperienceGroup {
  id: string;
  organization: LocalizedString;
  duration: LocalizedString;
  location: LocalizedString;
  roles: ExperienceRoleItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedMeta: LocalizedString;
  category: LocalizedString;
  imageSrc?: string;
  verifyUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedString;
  period: string;
  highlight: LocalizedString;
}

export const PROFILE = {
  name: "Valentino Hose",
  heroDisplayTop: "VALENTINO",
  heroDisplayBottom: "HOSE",
  shortBrand: "HOSE",
  headline: {
    en: "Informatics Engineering Undergraduate · Full-Stack Web Developer & Data Analyst",
    id: "Mahasiswa Teknik Informatika · Full-Stack Web Developer & Data Analyst",
  } satisfies LocalizedString,
  location: {
    en: "Bandung, West Java, Indonesia",
    id: "Bandung, Jawa Barat, Indonesia",
  } satisfies LocalizedString,
  contact: {
    email: "itvalentinohose@gmail.com",
    phoneDisplay: "+62 895 6043 00898",
    phoneRaw: "0895604300898",
    whatsappUrl: "https://wa.me/62895604300898",
    linkedinUrl: "https://www.linkedin.com/in/valentino-hose-09ba07366",
    linkedinHandle: "valentino-hose-09ba07366",
    githubUrl: "https://github.com/VHose",
    githubHandle: "VHose",
  },
  images: {
    primaryPortrait: "/images/Foto-Diri-Hose.jpg",
    secondaryPortrait: "/images/Foto-Diri-Hose-2.jpg",
  },
  bioLead: {
    en: "As a full-stack web developer with a deep focus on data analysis and algorithmic systems, I view every engineering problem as an opportunity to build practical solutions with real-world impact.",
    id: "Sebagai pengembang web full-stack dengan ketertarikan kuat pada analisis data dan sistem algoritmik, saya memandang setiap tantangan teknis sebagai peluang menghadirkan solusi fungsional yang berdampak nyata.",
  } satisfies LocalizedString,
  bioSecondaryBeforeHighlight: {
    en: "Grounded in a strong academic record at Maranatha Christian University, including The Dean's Most Outstanding List Award with a ",
    id: "Didukung rekam jejak akademik yang kuat di Universitas Kristen Maranatha melalui penghargaan The Dean's Most Outstanding List Award dengan ",
  } satisfies LocalizedString,
  bioSecondaryHighlight: {
    en: "perfect 4.00 SGPA",
    id: "IPS sempurna 4.00",
  } satisfies LocalizedString,
  bioSecondaryAfterHighlight: {
    en: " and the Innovation Award at the BRICS Industrial Innovation Contest 2026, I combine clean software architecture, structured problem solving, and direct community engagement.",
    id: " serta Innovation Award pada ajang BRICS Industrial Innovation Contest 2026, saya memadukan arsitektur perangkat lunak yang rapi, pemecahan masalah berbasis data, dan kontribusi langsung bagi masyarakat.",
  } satisfies LocalizedString,
  topSkills: {
    en: [
      "Full-Stack Web Engineering",
      "Data Analysis & Formal Simulation",
      "Organizational Leadership & Agile PM",
      "Technical Mentorship & Teaching",
      "Community Outreach & Facilitation",
    ],
    id: [
      "Rekayasa Web Full-Stack",
      "Analisis Data & Simulasi Sistem",
      "Kepemimpinan Organisasi & Manajemen Proyek",
      "Mentoring & Pengajaran Teknis",
      "Pengabdian & Fasilitasi Masyarakat",
    ],
  } satisfies LocalizedStringArray,
  metrics: [
    {
      value: "4.00",
      label: {
        en: "Perfect SGPA",
        id: "IPS Sempurna",
      },
      detail: {
        en: "Dean's Most Outstanding List Award (2024/2025)",
        id: "Penghargaan Dean's Most Outstanding List (2024/2025)",
      },
    },
    {
      value: "9",
      suffix: "+",
      label: {
        en: "Engineered Systems",
        id: "Sistem Terbangun",
      },
      detail: {
        en: "Spanning Web, Mobile Cloud, AI/ML & Automata",
        id: "Mencakup Web, Mobile Cloud, AI/ML & Otomata",
      },
    },
    {
      value: "5",
      suffix: "+",
      label: {
        en: "Courses Assisted",
        id: "Mata Kuliah Asistensi",
      },
      detail: {
        en: "Assistant Lecturer & Student Mentor at Maranatha",
        id: "Asisten Dosen & Student Mentor di UK Maranatha",
      },
    },
    {
      value: "3.39M",
      label: {
        en: "Simulated Trials",
        id: "Transisi Simulasi",
      },
      detail: {
        en: "Deterministic Dual-Elevator FSA Verification",
        id: "Verifikasi Formal DFSA Sistem Lift Pintar Ganda",
      },
    },
  ] satisfies MetricItem[],
};

export const STICKY_HIGHLIGHTS: StickyHighlightCard[] = [
  {
    id: "hmif-president",
    index: "01",
    category: {
      en: "Executive Leadership",
      id: "Kepemimpinan Eksekutif",
    },
    period: {
      en: "Feb 2026 to Dec 2026",
      id: "Feb 2026 s.d. Des 2026",
    },
    title: {
      en: "President of HMIF Maranatha",
      id: "Ketua Himpunan Mahasiswa Teknik Informatika (HMIF)",
    },
    organization: {
      en: "Himpunan Mahasiswa Teknik Informatika, Maranatha Christian University",
      id: "HMIF, Universitas Kristen Maranatha Bandung",
    },
    summary: {
      en: "Directed cross-divisional strategy, timelines, and execution as overall Person in Charge (PIC) across six flagship Informatics student initiatives.",
      id: "Memimpin strategi lintas divisi, lini masa, dan eksekusi utama sebagai penanggung jawab puncak (PIC) atas enam program kerja unggulan mahasiswa Informatika.",
    },
    bullets: {
      en: [
        "Spearheaded Tubex (Major Project Expo), TRADE (UNPAR Comparative Study), MIESC Esports, ENCORE 2026 Orientation, IM-CAST Podcast, and DevGuide Tutoring.",
        "Previously drove HMIF Partnership & Innovation: co-launched Capacipi venture, prospected 100+ GDG Event sponsors, and served as PIC for WPU (Web Programming UNPAS).",
      ],
      id: [
        "Memimpin 6 program unggulan: Tubex (Tubes Expo), TRADE (Studi Banding UNPAR), MIESC Esports, orientasi ENCORE 2026, podcast IM-CAST, dan tutor DevGuide.",
        "Sebelumnya aktif di Partnership & Innovation: merintis usaha mahasiswa Capacipi, menjajaki 100+ sponsor acara GDG, dan menjadi PIC untuk WPU (Web Programming UNPAS).",
      ],
    },
  },
  {
    id: "assistant-lecturer",
    index: "02",
    category: {
      en: "Academic Teaching & Mentorship",
      id: "Pengajaran & Mentoring Akademik",
    },
    period: {
      en: "Aug 2025 to Present",
      id: "Agu 2025 s.d. Sekarang",
    },
    title: {
      en: "Assistant Lecturer Across 5+ Courses & Student Mentor",
      id: "Asisten Dosen di 5+ Mata Kuliah & Student Mentor",
    },
    organization: {
      en: "Faculty of Information Technology, Maranatha Christian University",
      id: "Fakultas Teknologi Informasi, Universitas Kristen Maranatha",
    },
    summary: {
      en: "Entrusted by faculty to guide hands-on programming labs, live code reviews, algorithmic problem solving, and individual student consultations.",
      id: "Dipercaya fakultas untuk membimbing praktikum pemrograman, evaluasi kode langsung, pemecahan masalah algoritmik, serta konsultasi akademik mahasiswa.",
    },
    bullets: {
      en: [
        "Courses assisted: Algorithms & Data Structures, Programming Paradigms, Basic Website (HTML, CSS, JavaScript), Informatics Logic, and Computer Applications (Excel & Figma).",
        "Served as DevGuide Teacher and UI/UX plus Web Development Project Mentor for 11th-grade students at SMAK 2 Bandung.",
      ],
      id: [
        "Mata kuliah yang diasistensi: Algoritma & Struktur Data, Paradigma Pemrograman, Basic Website (HTML, CSS, JavaScript), Logika Informatika, dan Aplikasi Komputer (Excel & Figma).",
        "Berperan sebagai Pengajar DevGuide serta Mentor Proyek UI/UX dan Web Development bagi siswa kelas 11 SMAK 2 Bandung.",
      ],
    },
  },
  {
    id: "brics-award",
    index: "03",
    category: {
      en: "International Innovation & Academic Honor",
      id: "Inovasi Internasional & Prestasi Akademik",
    },
    period: {
      en: "2024 to 2026",
      id: "2024 s.d. 2026",
    },
    title: {
      en: "BRICS 2026 Innovation Award (SkyLungs) & 4.00 SGPA",
      id: "Penghargaan Inovasi BRICS 2026 (SkyLungs) & IPS 4.00",
    },
    organization: {
      en: "BRICS Industrial Innovation Contest 2026 · Maranatha Christian University",
      id: "BRICS Industrial Innovation Contest 2026 · Universitas Kristen Maranatha",
    },
    summary: {
      en: "Honored internationally for Project SkyLungs in the Low-Altitude Equipment Track alongside receiving The Dean's Most Outstanding List Award.",
      id: "Meraih penghargaan internasional melalui proyek SkyLungs pada jalur Low-Altitude Equipment sekaligus menerima The Dean's Most Outstanding List Award.",
    },
    bullets: {
      en: [
        "Earned the Innovation Award & Most Outstanding recognition representing Maranatha Christian University at the 2026 BRICS Industrial Innovation Contest.",
        "Achieved a perfect 4.00 Semester GPA during the 2024/2025 academic period.",
      ],
      id: [
        "Menerima penghargaan inovasi mewakili Universitas Kristen Maranatha pada kompetisi internasional BRICS Industrial Innovation Contest 2026.",
        "Mencatatkan Indeks Prestasi Semester sempurna 4.00 pada periode akademik 2024/2025.",
      ],
    },
  },
  {
    id: "google-student-ambassador",
    index: "04",
    category: {
      en: "Developer Community & Credentials",
      id: "Komunitas Developer & Sertifikasi",
    },
    period: {
      en: "Sep 2025 to Nov 2026",
      id: "Sep 2025 s.d. Nov 2026",
    },
    title: {
      en: "Google Student Ambassador & Certified Cloud/PM Practitioner",
      id: "Google Student Ambassador & Praktisi Tersertifikasi Cloud/PM",
    },
    organization: {
      en: "Google · Certiport · Coursera · AWS Academy",
      id: "Google · Certiport · Coursera · AWS Academy",
    },
    summary: {
      en: "Selected from 12,000 students nationwide to champion Google AI adoption on campus, backed by verified Google, Certiport, and AWS credentials.",
      id: "Terpilih dari 12.000 mahasiswa se-Indonesia untuk mendorong adopsi Google AI di lingkungan kampus, diperkuat sertifikasi resmi Google, Certiport, dan AWS.",
    },
    bullets: {
      en: [
        "Earned Certiport IC3 Digital Literacy GS6 Level 3 (highest mastery tier) alongside the 7-course Google Project Management Professional Certificate.",
        "Graduated from AWS Academy Cloud Architecting (60 hours) and AWS Academy Cloud Foundations (20 hours).",
      ],
      id: [
        "Meraih sertifikasi tingkat tertinggi Certiport IC3 Digital Literacy GS6 Level 3 dan 7 kursus Google Project Management Professional Certificate.",
        "Lulusan tersertifikasi AWS Academy Cloud Architecting (60 jam) dan AWS Academy Cloud Foundations (20 jam).",
      ],
    },
  },
  {
    id: "community-social-impact",
    index: "05",
    category: {
      en: "Direct Community & Social Outreach",
      id: "Pengabdian Masyarakat & Komunitas",
    },
    period: {
      en: "Jun 2025 to Aug 2026",
      id: "Jun 2025 s.d. Agu 2026",
    },
    title: {
      en: "Festival Bermain Anak Facilitator & SPARK Orphanage Outreach",
      id: "Fasilitator Festival Bermain Anak & Panitia Sosial SPARK",
    },
    organization: {
      en: "Festival Bermain Anak 2026 (23 Paskal) · SPARK 2025 · UKOR Maranatha",
      id: "Festival Bermain Anak 2026 (23 Paskal) · SPARK 2025 · UKOR Maranatha",
    },
    summary: {
      en: "Contributed directly on the ground with local communities and children through cultural game preservation, orphanage outreach, and campus sports initiatives.",
      id: "Terjun langsung berinteraksi dengan masyarakat dan anak-anak melalui pelestarian permainan tradisional Nusantara, bakti sosial panti asuhan, dan perintisan olahraga kampus.",
    },
    bullets: {
      en: [
        "Served as on-ground Facilitator at Festival Bermain Anak 2026 (23 Paskal Bandung), introducing traditional Indonesian games directly to young children.",
        "Organized SPARK 2025 (Sport & Kindness) charity activities at LKSA Rumah Pengharapan Baru orphanage in Lembang and founded the MCU Free Fire Esports Cabinet.",
      ],
      id: [
        "Menjadi Fasilitator di Festival Bermain Anak 2026 (23 Paskal Bandung) yang memperkenalkan permainan tradisional Indonesia secara langsung kepada anak-anak.",
        "Menjadi panitia divisi acara SPARK 2025 (Sport & Kindness) di panti asuhan LKSA Rumah Pengharapan Baru Lembang serta mendirikan Kabinet Free Fire UKOR Maranatha.",
      ],
    },
  },
];

export const EXPERIENCE_TIMELINE: ExperienceGroup[] = [
  {
    id: "maranatha-academic",
    organization: {
      en: "Maranatha Christian University (Academic & Honors)",
      id: "Universitas Kristen Maranatha (Akademik & Penghargaan)",
    },
    duration: {
      en: "2024 to Present",
      id: "2024 s.d. Sekarang",
    },
    location: {
      en: "Bandung, Indonesia",
      id: "Bandung, Indonesia",
    },
    roles: [
      {
        title: {
          en: "Assistant Lecturer (Algorithms & Data Structures, Programming Paradigms, Basic Website) & Student Mentor",
          id: "Asisten Dosen (Algoritma & Struktur Data, Paradigma Pemrograman, Basic Website) & Student Mentor",
        },
        period: {
          en: "Feb 2026 to Present",
          id: "Feb 2026 s.d. Sekarang",
        },
        bullets: {
          en: [
            "Guiding undergraduate lab cohorts through data structures, algorithmic analysis, OOP/functional paradigms, modern HTML/CSS/JS standards, and Git workflows.",
            "Providing 1-on-1 code reviews, debugging guidance, and first-year academic mentorship.",
          ],
          id: [
            "Membimbing praktikum struktur data, analisis algoritma, paradigma pemrograman, pengembangan web modern (HTML, CSS, JavaScript), serta version control Git.",
            "Memberikan evaluasi kode langsung, sesi pemecahan bug 1-on-1, serta pendampingan adaptasi akademik mahasiswa.",
          ],
        },
      },
      {
        title: {
          en: "DevGuide Teacher, SMAK 2 Bandung Project Mentor & Assistant Lecturer (Informatics Logic & Computer Apps)",
          id: "Pengajar DevGuide, Mentor Proyek SMAK 2 Bandung & Asisten Dosen (Logika Informatika & Aplikasi Komputer)",
        },
        period: {
          en: "Aug 2025 to Mar 2026",
          id: "Agu 2025 s.d. Mar 2026",
        },
        bullets: {
          en: [
            "Mentored 11th-grade students at SMAK 2 Bandung from Figma UI/UX wireframing to HTML/CSS implementation and QA reviews, while hosting K-12 academic outreach sessions as MC.",
            "Led group case studies for Informatics Logic and guided students in Microsoft Excel data analysis and Figma fundamentals.",
          ],
          id: [
            "Membimbing siswa kelas 11 SMAK 2 Bandung mulai dari perancangan UI/UX di Figma hingga implementasi HTML/CSS dan evaluasi QA, sekaligus memandu sesi edukasi K-12 sebagai MC.",
            "Memfasilitasi studi kasus Logika Informatika serta pelatihan analisis data Microsoft Excel dan dasar desain Figma.",
          ],
        },
        media: [
          {
            src: "/images/credentials/photo-mc-k12.jpg",
            kind: "photo",
            caption: {
              en: "Master of Ceremonies at Informatics K-12 Hybrid Academic Session",
              id: "Memandu Sesi Akademik Hibrida K-12 Fakultas sebagai MC",
            },
          },
        ],
      },
      {
        title: {
          en: "Dean's Most Outstanding List Award (Perfect 4.00 SGPA) & BRICS 2026 Innovation Award (Project SkyLungs)",
          id: "Dean's Most Outstanding List Award (IPS 4.00) & BRICS 2026 Innovation Award (Proyek SkyLungs)",
        },
        period: {
          en: "2025 to Jun 2026",
          id: "2025 s.d. Jun 2026",
        },
        bullets: {
          en: [
            "Awarded The Dean's Most Outstanding List scholarship recognition by the Faculty of Information Technology after earning a perfect 4.00 SGPA.",
            "Received the Innovation Award (Most Outstanding team recognition) for Project SkyLungs in the Low-Altitude Equipment Track of the BRICS Industrial Innovation Contest 2026.",
          ],
          id: [
            "Menerima penghargaan beasiswa The Dean's Most Outstanding List dari Fakultas Teknologi Informasi atas capaian IPS sempurna 4.00.",
            "Meraih Innovation Award melalui proyek SkyLungs pada kategori Low-Altitude Equipment Track di ajang BRICS Industrial Innovation Contest 2026.",
          ],
        },
        media: [
          {
            src: "/images/credentials/photo-deans-list.jpg",
            kind: "photo",
            caption: {
              en: "Receiving The Dean's Most Outstanding List Award (Perfect 4.00 SGPA)",
              id: "Penerimaan Penghargaan Dean's Most Outstanding List (IPS Sempurna 4.00)",
            },
          },
          {
            src: "/images/credentials/cert-brics-2026.jpg",
            kind: "certificate",
            caption: {
              en: "BRICS Industrial Innovation Contest 2026 Plaque (Project SkyLungs)",
              id: "Plakat Penghargaan BRICS Industrial Innovation Contest 2026 (SkyLungs)",
            },
          },
        ],
      },
    ],
  },
  {
    id: "hmif-maranatha",
    organization: {
      en: "HMIF Maranatha (Informatics Engineering Student Association)",
      id: "HMIF Maranatha (Himpunan Mahasiswa Teknik Informatika)",
    },
    duration: {
      en: "Feb 2025 to Dec 2026",
      id: "Feb 2025 s.d. Des 2026",
    },
    location: {
      en: "Bandung, Indonesia",
      id: "Bandung, Indonesia",
    },
    roles: [
      {
        title: {
          en: "President of HMIF",
          id: "Ketua Himpunan (President)",
        },
        period: {
          en: "Feb 2026 to Dec 2026",
          id: "Feb 2026 s.d. Des 2026",
        },
        bullets: {
          en: [
            "Overall Person in Charge (PIC) directing organizational governance, timelines, and cross-divisional execution across 6 flagship initiatives: Tubex, TRADE (UNPAR Comparative Study), MIESC, ENCORE 2026, IM-CAST, and DevGuide.",
          ],
          id: [
            "Penanggung jawab puncak (PIC) atas tata kelola organisasi, lini masa, dan sinergi lintas divisi pada 6 program kerja unggulan: Tubex, TRADE (Studi Banding UNPAR), MIESC, ENCORE 2026, IM-CAST, dan DevGuide.",
          ],
        },
      },
      {
        title: {
          en: "Member of Partnership and Innovation & Event Master of Ceremonies",
          id: "Anggota Divisi Partnership and Innovation & Master of Ceremonies",
        },
        period: {
          en: "Feb 2025 to Feb 2026",
          id: "Feb 2025 s.d. Feb 2026",
        },
        bullets: {
          en: [
            "Co-launched student venture Capacipi (food & graduation gifts), prospected 100+ sponsors for GDG Event, and served as PIC for WPU (Web Programming UNPAS).",
            "Hosted inter-university comparative studies and Informatics student association events as Master of Ceremonies (MC).",
          ],
          id: [
            "Merintis wirausaha mahasiswa Capacipi, menjajaki 100+ calon sponsor acara GDG, serta menjadi PIC untuk WPU (Web Programming UNPAS).",
            "Aktif memandu jalannya studi banding antar-universitas dan berbagai acara himpunan sebagai Master of Ceremonies (MC).",
          ],
        },
        media: [
          {
            src: "/images/credentials/photo-mc-hmif-2025.jpg",
            kind: "photo",
            caption: {
              en: "Serving as Master of Ceremonies at HMIF Comparative Study 2025",
              id: "Bertugas sebagai MC pada Studi Banding HMIF 2025",
            },
          },
        ],
      },
    ],
  },
  {
    id: "community-outreach",
    organization: {
      en: "Community & Social Engagement (Grassroots Outreach)",
      id: "Pengabdian Masyarakat & Aksi Sosial Langsung",
    },
    duration: {
      en: "Jun 2025 to Aug 2026",
      id: "Jun 2025 s.d. Agu 2026",
    },
    location: {
      en: "Bandung & Lembang, Indonesia",
      id: "Bandung & Lembang, Indonesia",
    },
    roles: [
      {
        title: {
          en: "Traditional Children's Games Facilitator, Festival Bermain Anak (FBA) 2026",
          id: "Fasilitator Permainan Tradisional Anak, Festival Bermain Anak (FBA) 2026",
        },
        period: {
          en: "17 to 23 Aug 2026",
          id: "17 s.d. 23 Agu 2026",
        },
        bullets: {
          en: [
            "Engaged directly with children and families in Bandung at 23 Paskal (NusantarayA & Play Plus) as an active field facilitator.",
            "Introduced, demonstrated, and guided young Indonesian children through traditional archipelago games to foster hands-on social interaction and cultural appreciation.",
          ],
          id: [
            "Terjun langsung mendampingi anak-anak dan keluarga di ruang publik pada gelaran Festival Bermain Anak 2026 di 23 Paskal Bandung (NusantarayA & Play Plus).",
            "Berperan sebagai fasilitator yang memperkenalkan dan memandu anak-anak Indonesia memainkan berbagai permainan tradisional Nusantara secara interaktif.",
          ],
        },
        media: [
          {
            src: "/images/credentials/cert-fba-2026.jpg",
            kind: "certificate",
            caption: {
              en: "Certificate of Appreciation: Volunteer Facilitator, Festival Bermain Anak 2026",
              id: "Sertifikat Penghargaan Volunteer Fasilitator Festival Bermain Anak 2026",
            },
          },
        ],
      },
      {
        title: {
          en: "Event Division Committee, SPARK 2025 (Sport & Kindness Orphanage Outreach)",
          id: "Panitia Divisi Acara, SPARK 2025 (Sport & Kindness di Panti Asuhan)",
        },
        period: {
          en: "Jun to Aug 2025",
          id: "Jun s.d. Agu 2025",
        },
        bullets: {
          en: [
            "Planned and executed an on-site social charity and recreational sports program directly with children at LKSA Rumah Pengharapan Baru (House of New Hope Orphanage), Lembang, Bandung.",
            "Designed inclusive group games, coordinated rundown flow, and fostered meaningful personal engagement with the orphanage community.",
          ],
          id: [
            "Merancang dan melaksanakan kegiatan bakti sosial serta aktivitas olahraga rekreatif langsung bersama anak-anak di panti asuhan LKSA Rumah Pengharapan Baru, Lembang, Bandung.",
            "Menyusun rangkaian acara interaktif yang hangat dan inklusif untuk membangun kebersamaan langsung dengan masyarakat panti.",
          ],
        },
        media: [
          {
            src: "/images/credentials/cert-spark-2025.jpg",
            kind: "certificate",
            caption: {
              en: "Official Committee Certificate: SPARK (Sport & Kindness) at LKSA Rumah Pengharapan Baru",
              id: "Sertifikat Kepanitiaan SPARK (Sport & Kindness) di LKSA Rumah Pengharapan Baru",
            },
          },
        ],
      },
    ],
  },
  {
    id: "google-and-ukor",
    organization: {
      en: "Google Indonesia & UKM Olahraga Maranatha",
      id: "Google Indonesia & UKM Olahraga Maranatha",
    },
    duration: {
      en: "Dec 2023 to Feb 2026",
      id: "Des 2023 s.d. Feb 2026",
    },
    location: {
      en: "Indonesia",
      id: "Indonesia",
    },
    roles: [
      {
        title: {
          en: "Google Student Ambassador (Class of 2025)",
          id: "Google Student Ambassador (Class of 2025)",
        },
        period: {
          en: "Sep 2025 to Feb 2026",
          id: "Sep 2025 s.d. Feb 2026",
        },
        bullets: {
          en: [
            "Selected from a competitive pool of 12,000 university students nationwide to represent Google campus initiatives and champion practical Google AI adoption among peers.",
          ],
          id: [
            "Terpilih dari 12.000 pendaftar mahasiswa di seluruh Indonesia untuk mewakili program kampus Google dan menggerakkan adopsi teknologi Google AI di komunitas mahasiswa.",
          ],
        },
        media: [
          {
            src: "/images/credentials/photo-gsa-graduation.jpg",
            kind: "photo",
            caption: {
              en: "Google Student Ambassador Class of 2025 Graduation & Awarding",
              id: "Wisuda & Penganugerahan Google Student Ambassador Class of 2025",
            },
          },
          {
            src: "/images/credentials/cert-gsa.jpg",
            kind: "certificate",
            caption: {
              en: "Certificate of Graduation: Google Student Ambassador Class of 2025",
              id: "Sertifikat Kelulusan Resmi Google Student Ambassador Class of 2025",
            },
          },
        ],
      },
      {
        title: {
          en: "Founder & Team Manager, Free Fire Esports Division Cabinet & Logistics Committee (ICONIC 2025)",
          id: "Pendiri & Manajer Tim Kabinet Esports Free Fire & Divisi Logistik (ICONIC 2025)",
        },
        period: {
          en: "Sep 2025 to Jan 2026",
          id: "Sep 2025 s.d. Jan 2026",
        },
        bullets: {
          en: [
            "Founded and established the Free Fire Esports division under Maranatha Student Sports Activity Unit (UKOR), overseeing competitive rosters and structured training.",
            "Managed vendor price benchmarking, procurement, custom stage props, and safety inspections for ICONIC 2025.",
          ],
          id: [
            "Merintis dan membangun Kabinet Divisi Esports Free Fire di bawah Unit Kegiatan Olahraga (UKOR) Maranatha beserta manajemen tim dan jadwal latihan terstruktur.",
            "Mengelola pengadaan barang, perbandingan vendor, pembuatan properti, dan pemeriksaan keamanan peralatan pada acara ICONIC 2025.",
          ],
        },
        media: [
          {
            src: "/images/credentials/photo-kabinet-freefire.jpg",
            kind: "photo",
            caption: {
              en: "UKOR Maranatha Esports Official Roster: Free Fire Division Cabinet",
              id: "Publikasi Resmi Kabinet Divisi Esports Free Fire UKOR Maranatha",
            },
          },
        ],
      },
      {
        title: {
          en: "Student Council (OSIS), Sports & Physical Health Division (SMA Kristen Kalam Kudus)",
          id: "Pengurus OSIS Bidang Olahraga & Kesehatan Jasmani (SMA Kristen Kalam Kudus)",
        },
        period: {
          en: "Dec 2023 to Dec 2024",
          id: "Des 2023 s.d. Des 2024",
        },
        bullets: {
          en: [
            "Coordinated inter-class E-Sports, Dodgeball, and Volleyball tournaments, authored formal event proposals, and mentored incoming students during orientation (MPLS).",
          ],
          id: [
            "Mengoordinasikan kompetisi antarkelas (E-Sports, Dodgeball, Voli), menyusun proposal kegiatan, serta mendampingi siswa baru pada masa orientasi MPLS.",
          ],
        },
      },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-project-management",
    title: "Google Project Management Professional Certificate",
    issuer: "Google · Coursera",
    issuedMeta: {
      en: "Nov 2026 · 7 Courses Completed",
      id: "Nov 2026 · 7 Kursus Selesai",
    },
    category: {
      en: "Agile & Traditional Project Execution, Planning, and Risk Management",
      id: "Manajemen Proyek Agile & Tradisional, Perencanaan, dan Eksekusi",
    },
    imageSrc: "/images/credentials/cert-google-pm.jpg",
    verifyUrl: "https://coursera.org/verify/professional-cert/HLBYJHF0VSAU",
  },
  {
    id: "ic3-gs6-level3",
    title: "IC3 Digital Literacy Certification: GS6 Level 3",
    issuer: "Certiport · Pearson VUE",
    issuedMeta: {
      en: "Jul 2026 · Highest Mastery Tier (Min. 700/1,000 Score) · Code: w942r-H9X4",
      id: "Jul 2026 · Tingkat Kemahiran Tertinggi (Min. Skor 700/1.000) · Kode: w942r-H9X4",
    },
    category: {
      en: "Certiport's highest mastery level (Global Standard 6) validating advanced technological competence for the workplace and higher education via computer-based exam (minimum 700/1,000 score), covering complex technical troubleshooting, data security, and digital collaboration.",
      id: "Tingkat kemahiran tertinggi dari Certiport (Global Standard 6) yang menguji kompetensi teknologi tingkat lanjut untuk dunia kerja dan pendidikan tinggi melalui ujian berbasis komputer (minimal 700 dari 1.000 poin), mencakup pemecahan masalah teknis kompleks, keamanan data, serta kolaborasi digital.",
    },
    imageSrc: "/images/credentials/cert-ic3-gs6-level3.jpg",
    verifyUrl: "https://verify.certiport.com",
  },
  {
    id: "gsa-cert",
    title: "Google Student Ambassador: Certificate of Graduation",
    issuer: "Google",
    issuedMeta: {
      en: "Class of 2025 · Top Selection from 12,000 Students",
      id: "Class of 2025 · Terpilih dari 12.000 Mahasiswa",
    },
    category: {
      en: "Campus AI Leadership & Developer Community Advocacy",
      id: "Kepemimpinan AI Kampus & Pengembangan Komunitas Developer",
    },
    imageSrc: "/images/credentials/cert-gsa.jpg",
  },
  {
    id: "aws-cloud-architecting",
    title: "AWS Academy Graduate: Cloud Architecting",
    issuer: "Amazon Web Services (AWS)",
    issuedMeta: {
      en: "Nov 2025 · 60 Course Hours",
      id: "Nov 2025 · 60 Jam Pelatihan",
    },
    category: {
      en: "Distributed Cloud Infrastructure & Resilient Architecture Design",
      id: "Infrastruktur Cloud Terdistribusi & Desain Arsitektur Tangguh",
    },
    imageSrc: "/images/credentials/cert-aws-architecting.jpg",
    verifyUrl: "https://www.credly.com/go/WcUwxISV",
  },
  {
    id: "aws-cloud-foundations",
    title: "AWS Academy Graduate: AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services (AWS)",
    issuedMeta: {
      en: "Jun 2025 · 20 Course Hours",
      id: "Jun 2025 · 20 Jam Pelatihan",
    },
    category: {
      en: "Core Cloud Computing, Security, Networking & Pricing Models",
      id: "Fondasi Komputasi Awan, Keamanan, Jaringan & Model Biaya",
    },
    imageSrc: "/images/credentials/cert-aws-foundations.jpg",
    verifyUrl: "https://www.credly.com/go/uXsKzTTB",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "mcu-informatics",
    institution: "Universitas Kristen Maranatha Bandung",
    degree: {
      en: "Bachelor of Informatics Engineering (S.Kom.)",
      id: "Sarjana Teknik Informatika (S.Kom.)",
    },
    period: "2024 - 2028",
    highlight: {
      en: "Recipient of The Dean's Most Outstanding List Award with a perfect 4.00 SGPA (Odd Semester 2024/2025), President of HMIF, and Assistant Lecturer across 5+ courses.",
      id: "Penerima penghargaan The Dean's Most Outstanding List dengan capaian IPS sempurna 4.00 (Semester Ganjil 2024/2025), Ketua HMIF, serta Asisten Dosen pada 5+ mata kuliah.",
    },
  },
  {
    id: "kalam-kudus",
    institution: "Sekolah Kristen Kalam Kudus Mekar Wangi",
    degree: {
      en: "High School Diploma, Social Sciences",
      id: "SMA, Ilmu Pengetahuan Sosial (IPS)",
    },
    period: "2021 - 2024",
    highlight: {
      en: "Student Council (OSIS) in the Sports & Physical Health Division, coordinating inter-class E-Sports, Dodgeball, and Volleyball competitions as well as MPLS student mentoring.",
      id: "Pengurus OSIS Bidang Olahraga & Kesehatan Jasmani yang mengoordinasikan kompetisi E-Sports, Dodgeball, dan Voli antarkelas serta pendampingan siswa baru pada MPLS.",
    },
  },
];
