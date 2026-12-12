import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ai.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/kotlin.png";
import Tools13 from "/assets/tools/firebase.png";
import Tools14 from "/assets/tools/html.png";
import Tools15 from "/assets/tools/css.png";
import Tools16 from "/assets/tools/ts.png";
import Tools17 from "/assets/tools/php.png";
import Tools18 from "/assets/tools/vite.png";
import Tools19 from "/assets/tools/mysql.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Adobe Illustrator",
    ket: "Design App",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "Kotlin",
    ket: "Language",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "Firebase",
    ket: "Framework",
    dad: "1300",
  },
  {
    id: 14,
    gambar: Tools14,
    nama: "HTML",
    ket: "Language",
    dad: "1400",
  },
  {
    id: 15,
    gambar: Tools15,
    nama: "CSS",
    ket: "Language",
    dad: "1500",
  },
  {
    id: 16,
    gambar: Tools16,
    nama: "TypeScript",
    ket: "Language",
    dad: "1600",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "PHP",
    ket: "Language",
    dad: "1700",
  },
  {
    id: 18,
    gambar: Tools18,
    nama: "Vite",
    ket: "Framework",
    dad: "1800",
  },
  {
    id: 19,
    gambar: Tools19,
    nama: "MySql",
    ket: "Framework",
    dad: "1900",
  },
];

import Proyek1 from "/assets/proyek/proyek1-sawit-rag.png";
import Proyek2 from "/assets/proyek/proyek2-smart-parking-real.png";
import Proyek3 from "/assets/proyek/proyek3.jpg";
import Proyek4 from "/assets/proyek/proyek4-portfolio-real.jpg";
import Proyek5 from "/assets/proyek/proyek5-karhutla-real.jpg";
import Proyek6 from "/assets/proyek/proyek6-jalankita-real.jpg";
import Proyek7 from "/assets/proyek/proyek7-bloom-blossom.jpg";

// 6 item pertama tampil sebagai project utama; item ke-7 dan seterusnya muncul lewat tombol "Show All Projects".
export const listProyek = [
  {
    id: 1,
    image: Proyek1,
    title: "Chatbot Konsultasi Budidaya Kelapa Sawit (RAG)",
    subtitle: "An AI-powered RAG chatbot for oil palm cultivation consultation...",
    fullDescription:
      "An AI-powered Retrieval-Augmented Generation (RAG) chatbot built with Python for oil palm cultivation consultation. By retrieving domain-specific agronomic references and generating context-aware answers, it helps users get accurate guidance on planting, fertilization, pest management, and plantation maintenance.",
    badges: ["Python", "AI / RAG"],
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/muhammadrifaii/Chatbot_Konsultasi_Budidaya_Kelapa_Sawit-RAG-",
    dad: "100",
  },
  {
    id: 2,
    image: Proyek2,
    title: "Smart Parking IoT",
    subtitle: "An automated IoT parking system for real-time slot monitoring and control...",
    fullDescription:
      "An Internet of Things (IoT)-based automated smart parking system powered by Arduino/ESP microcontrollers to monitor parking slot availability in real time and control gate access. Built with live activity tracking and a monitoring dashboard to improve parking space efficiency.",
    badges: ["IoT", "Arduino", "ESP"],
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/muhammadrifaii/ParkirOtomatis1_IoT",
    dad: "200",
  },
  {
    id: 3,
    image: Proyek3,
    title: "IoT Heartbeat Monitoring System",
    subtitle: "An IoT-based healthcare project developed to measure and monitor...",
    fullDescription:"An IoT-based healthcare project developed to measure and monitor heart rate in real-time. The system connects sensors to a local web server, enabling users and healthcare providers to track data directly from a web interface. This project highlights the integration of hardware and software to create efficient medical solutions that can be applied in local clinics or personal health monitoring.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/muhammadrifaii",
    dad: "300",
  },
  {
    id: 4,
    image: Proyek4,
    title: "Personal Web Portfolio",
    subtitle: "Muhammad Rifa'i's personal web portfolio showcasing journey, skills, and works...",
    fullDescription:
      "An interactive personal web portfolio built for Muhammad Rifa'i to showcase his academic and organizational journey, technical skillset, and featured projects across web development, AI/ML, and IoT. Crafted with responsive layouts, smooth transitions, and interactive 3D elements.",
    badges: ["React", "Tailwind CSS", "Vite"],
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/muhammadrifaii",
    dad: "400",
  },
  {
    id: 5,
    image: Proyek5,
    title: "Prediksi Arah Asap Karhutla Sumatra",
    subtitle: "A 7-day forest fire smoke direction and speed forecast for 120 Sumatra regencies...",
    fullDescription:
      "A 7-day forecasting system for forest and land fire (karhutla) smoke direction and wind speed across 120 regencies in Sumatra. Built using Python and AutoGluon-TimeSeries (WeightedEnsemble, DeepAR, TFT), producing structured JSON forecast outputs ready for interactive web map visualization.",
    badges: ["Python", "AutoGluon", "Machine Learning"],
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/muhammadrifaii/KELOMPOK5",
    dad: "500",
  },
  {
    id: 6,
    image: Proyek6,
    title: "JalanKita Pekanbaru (Pelaporan Kerusakan Jalan)",
    subtitle: "An interactive map-based road damage reporting platform with PUPR tracking...",
    fullDescription:
      "An interactive map-based road damage reporting platform built with React 19, TypeScript, Tailwind CSS, Leaflet, and Supabase. Enables citizens to submit reports with Leaflet maps, photos, and GPS coordinates, complete with an end-to-end verification workflow for Dinas PUPR and technician repair tracking.",
    badges: ["React 19", "TypeScript", "Tailwind CSS", "Leaflet", "Supabase"],
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/muhammadrifaii/Pelaporan_kerusakanjalan",
    dad: "600",
  },
  {
    id: 7,
    image: Proyek7,
    title: "Bloom & Blossom — Website E-Commerce Toko Bunga Online",
    subtitle: "A modern florist e-commerce platform for custom bouquets, orders, and delivery...",
    fullDescription:
      "A modern and elegant florist e-commerce platform that allows customers to explore flower collections, customize bouquets, add greeting cards, manage shopping carts, and schedule deliveries. Features a complete shopping experience with customer accounts, order tracking, voucher promotions, and a dedicated admin dashboard for managing products, orders, payments, customers, and sales reports.",
    badges: ["Vue 3", "Node.js", "Express", "SQLite", "E-Commerce"],
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/muhammadrifaii/TokoOnline",
    dad: "700",
  },
];
