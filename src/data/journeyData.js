/**
 * Data perjalanan (Journey) dipisahkan dari komponen UI agar mudah diperbarui.
 *
 * Panduan pembaruan:
 * - Isi `startYear` (angka, mis. 2020) dan `period` (mis. "2020 – 2023") ketika tahun sudah tersedia.
 * - Tab "Linimasa" otomatis mengurutkan item berdasarkan `startYear` (jika ada) lalu `sortOrder`.
 * - Tambahkan poin pada `highlights` atau perbarui `description` sesuai kebutuhan.
 */

export const journeyHero = {
  title: "Journey",
  subtitle: "Perjalanan",
  description:
    "Rangkaian perjalanan pendidikan dan keterlibatan organisasi yang membentuk fondasi akademik, kreativitas media, serta pengembangan teknologi saya.",
};

export const journeyTabs = [
  { id: "linimasa", label: "Linimasa" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "organisasi", label: "Organisasi" },
];

export const journeyItems = [
  {
    id: "edu-smk-al-washliyah-sinaboi",
    category: "pendidikan",
    categoryLabel: "Pendidikan",
    sortOrder: 1,
    startYear: 2020,
    period: "2020 – 2023",
    institution: "SMK Al-Washliyah Sinaboi",
    subtitle: "Pendidikan Menengah Kejuruan",
    role: "Jurusan Multimedia",
    description:
      "Menempuh pendidikan menengah kejuruan pada Jurusan Multimedia yang menjadi fondasi awal dalam bidang desain visual, produksi konten digital, dan teknologi kreatif.",
    highlights: ["Jurusan Multimedia"],
  },
  {
    id: "edu-uir-teknik-informatika",
    category: "pendidikan",
    categoryLabel: "Pendidikan",
    sortOrder: 2,
    startYear: 2023,
    period: "2023 – Sekarang",
    institution: "Universitas Islam Riau (UIR)",
    subtitle: "Pendidikan Tinggi",
    role: "Program Studi Teknik Informatika",
    description:
      "Menempuh pendidikan tinggi pada Program Studi Teknik Informatika dengan fokus pada pengembangan perangkat lunak, logika pemrograman, dan rekayasa sistem digital.",
    highlights: ["Program Studi Teknik Informatika"],
  },
  {
    id: "org-groot-uir",
    category: "organisasi",
    categoryLabel: "Organisasi",
    sortOrder: 3,
    startYear: 2025,
    period: "2025 – 2026",
    institution: "GROOT (Robotika Universitas Islam Riau)",
    subtitle: "Komunitas Robotika Universitas Islam Riau",
    role: "Divisi Media dan Komunikasi (Medfo) — Bidang Media dan Informasi",
    description:
      "Aktif sebagai bagian dari Komunitas Robotika Universitas Islam Riau (GROOT) pada Divisi Media dan Komunikasi (Medfo), Bidang Media dan Informasi.",
    highlights: [
      "Divisi Media dan Komunikasi (Medfo)",
      "Bidang Media dan Informasi",
      "Komunitas Robotika Universitas Islam Riau",
    ],
  },
  {
    id: "org-iq-primatech-uir",
    category: "organisasi",
    categoryLabel: "Organisasi",
    sortOrder: 4,
    startYear: null,
    period: "Periode akan diperbarui",
    institution: "IQ Primatech",
    subtitle: "Study Club Teknik Informatika, Universitas Islam Riau",
    role: "Divisi UI/UX Design",
    description:
      "Berperan aktif dalam kelompok studi teknologi untuk merancang antarmuka pengguna (UI) dan pengalaman pengguna (UX) pada berbagai proyek kolaborasi aplikasi web dan mobile. Terlibat dalam kegiatan peer learning, design thinking, pembuatan wireframe hingga prototipe interaktif, serta mendukung kebutuhan visual untuk acara teknologi seperti peringatan Harteknas.",
    highlights: [
      "UI/UX Design",
      "Figma",
      "Wireframing",
      "Prototyping",
      "Design Thinking",
      "User Research",
    ],
  },
];

export const getJourneyByCategory = (tabId) => {
  const filtered =
    tabId === "linimasa"
      ? [...journeyItems]
      : journeyItems.filter((item) => item.category === tabId);

  return filtered.sort((a, b) => {
    if (a.startYear !== null && b.startYear !== null) {
      return a.startYear - b.startYear;
    }
    return a.sortOrder - b.sortOrder;
  });
};
