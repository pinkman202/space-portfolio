export const personalInfo = {
  name: "Akhmad Kasyfil Warist",
  shortName: "Pinkman",
  titles: [
    "Mahasiswa Informatika",
    "Junior Web Learner",
    "Tech Enthusiast",
    "Frontend Beginner"
  ],
  bioIntro: "Saya adalah seorang Mahasiswa Teknik Informatika di Universitas Bahaudin Mudhary Madura (UNIBA Madura) yang sedang antusias mempelajari dasar-dasar pemrograman web.",
  bioFull: "Saya baru memulai langkah di dunia pemrograman web. Saat ini saya fokus memperkuat fondasi dasar seperti HTML5, CSS3, dan JavaScript, serta mulai mengeksplorasi ekosistem modern seperti React dan Tailwind CSS. Bagi saya, setiap baris kode adalah kesempatan untuk belajar dan berkembang.",
  location: "Sumenep, Indonesia",
  status: "Mahasiswa Aktif & Terbuka Belajar Hal Baru",
  avatar: "/foto-profil.jpg",
  email: "akhmadkasyfil2112@gmail.com",
  phone: "+62 823-2615-8294",
  socials: {
    github: "https://github.com/pinkman202",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    twitter: "https://x.com",
    discord: "https://discord.com",
    email: "mailto:akhmadkasyfil2112@gmail.com"
  }
};

export const stats = [
  { label: "Project Latihan", value: "3", description: "Aplikasi mini untuk belajar logika" },
  { label: "Tahun Mulai", value: "2025", description: "Mahasiswa Teknik Informatika" },
  { label: "Tech Dipelajari", value: "5+", description: "HTML, CSS, JS dasar & React" },
  { label: "Semangat Belajar", value: "100%", description: "Konsisten berlatih coding" },
];

export const educationHistory = [
  {
    period: "2025 - Sekarang",
    degree: "S1 Teknik Informatika",
    institution: "Universitas Bahaudin Mudhary Madura (UNIBA Madura)",
    description: "Mempelajari dasar-dasar ilmu komputer, logika pemrograman, algoritma dasar, dan pengantar teknologi web.",
    achievements: ["Mahasiswa Aktif Informatika", "Fokus Belajar Pemrograman Web"]
  },
  {
    period: "2024",
    degree: "Belajar Dasar Pemrograman Web",
    institution: "Dicoding Academy Indonesia",
    description: "Mempelajari struktur semantik HTML5, penataan gaya CSS3, dan dasar interaktivitas web.",
    achievements: ["Menyelesaikan Kelas Dasar Web", "Sertifikat Kelulusan Terverifikasi"]
  },
  {
    period: "2022 - 2025",
    degree: "MIPA (Matematika & Ilmu Alam)",
    institution: "SMAN 1 Arjasa",
    description: "Menempuh pendidikan sekolah menengah atas dengan minat pada komputasi dan matematika.",
    achievements: ["Lulusan Jurusan MIPA"]
  }
];

export const experienceHistory = [
  {
    period: "2025 - Sekarang",
    role: "Mahasiswa Teknik Informatika",
    company: "Universitas Bahaudin Mudhary Madura",
    description: "Mengikuti perkuliahan aktif, mengerjakan praktikum pemrograman, dan melatih pemahaman algoritma serta logika dasar pemrograman.",
    tech: ["Logika Dasar", "Algoritma", "Dasar Web"]
  },
  {
    period: "2024 - Sekarang",
    role: "Pembelajar Mandiri (Self-Taught Coding)",
    company: "Belajar Mandiri di Rumah",
    description: "Mempelajari sintaks dasar HTML, CSS, dan JavaScript secara otodidak melalui panduan online, dokumentasi, dan video tutorial.",
    tech: ["HTML5", "CSS3", "JavaScript Dasar"]
  },
  {
    period: "2024",
    role: "Eksplorasi Proyek Mini Latihan",
    company: "Proyek Pribadi / Portofolio",
    description: "Membangun proyek-proyek sederhana seperti Kalkulator Web dan To-Do List untuk mempraktikkan materi yang telah dipelajari.",
    tech: ["DOM Manipulation", "JavaScript", "CSS"]
  }
];

export const projects = [
  {
    id: "kalkulator-web",
    title: "Kalkulator Web Sederhana",
    category: "Web App",
    tagline: "Aplikasi kalkulator interaktif sederhana untuk operasi hitung dasar",
    description: "Proyek latihan dasar untuk memahami manipulasi DOM (Document Object Model) dan fungsi matematika dasar di JavaScript. Dilengkapi fitur tambah, kurang, kali, dan bagi.",
    image: "/images/project-kalkulator.svg",
    tech: ["HTML5", "CSS3", "JavaScript"],
    demoUrl: "https://github.com/pinkman202",
    githubUrl: "https://github.com/pinkman202",
    featured: true
  },
  {
    id: "todo-list-app",
    title: "To-Do List Catatan Harian",
    category: "Frontend",
    tagline: "Aplikasi pencatatan tugas sederhana untuk latihan logika array & DOM",
    description: "Aplikasi web sederhana untuk menambah daftar tugas, menandai tugas yang sudah selesai (coret tugas), dan menghapus tugas harian. Melatih konsep array dan event handling di JavaScript.",
    image: "/images/project-todolist.svg",
    tech: ["HTML5", "CSS3", "JavaScript"],
    demoUrl: "https://github.com/pinkman202",
    githubUrl: "https://github.com/pinkman202",
    featured: true
  },
  {
    id: "personal-portfolio",
    title: "Website Portofolio Personal",
    category: "Web App",
    tagline: "Website pengenalan diri bertema luar angkasa dengan animasi modern",
    description: "Website portofolio yang dibangun dengan React dan Tailwind CSS untuk menampilkan biodata, riwayat pendidikan, proyek latihan, dan sertifikat yang telah diselesaikan.",
    image: "/images/project-portfolio.svg",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://github.com/pinkman202",
    githubUrl: "https://github.com/pinkman202",
    featured: true
  }
];

export const certificates = [
  {
    id: "cert-dicoding-web",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Academy Indonesia",
    issueDate: "2024",
    credentialId: "DCD-WEB-2024-81902",
    verifyUrl: "https://www.dicoding.com/certificates/DCD-WEB-2024-81902",
    badge: "Terverifikasi Resmi",
    skills: ["HTML5 Dasar", "CSS3 Dasar", "Layouting Web", "Responsive Sederhana"],
    image: "/images/cert-web-dasar.svg"
  },
  {
    id: "cert-dicoding-js",
    title: "Memulai Pemrograman dengan JavaScript",
    issuer: "Dicoding Academy Indonesia",
    issueDate: "2024",
    credentialId: "DCD-JS-2024-55109",
    verifyUrl: "https://www.dicoding.com/certificates/DCD-JS-2024-55109",
    badge: "Terverifikasi Resmi",
    skills: ["Variabel & Tipe Data", "Percabangan (If/Else)", "Perulangan (Loops)", "Fungsi Dasar"],
    image: "/images/cert-js-dasar.svg"
  },
  {
    id: "cert-freecodecamp-rwd",
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    issueDate: "2024",
    credentialId: "FCC-RWD-2024-99124",
    verifyUrl: "https://www.freecodecamp.org/certification/pinkman202/responsive-web-design",
    badge: "Sertifikat Internasional",
    skills: ["Dasar CSS Flexbox", "Pengenalan Media Queries", "Struktur Halaman Web"],
    image: "/images/cert-rwd-dasar.svg"
  }
];

export const techStackCategories = [
  {
    category: "Teknologi yang Sedang Dipelajari",
    description: "Fondasi dasar pemrograman web yang sedang saya pelajari",
    skills: [
      { name: "HTML5", level: "Dasar", experience: "Dasar Web", icon: "html", color: "#e34f26" },
      { name: "CSS3", level: "Dasar", experience: "Dasar Styling", icon: "css", color: "#264de4" },
      { name: "JavaScript", level: "Pemula / Dasar", experience: "Sintaks & Logika", icon: "javascript", color: "#f7df1e" },
      { name: "Tailwind CSS", level: "Sedang Belajar", experience: "Latihan Utility", icon: "tailwind", color: "#38bdf8" },
      { name: "React.js", level: "Sedang Belajar", experience: "Latihan Komponen", icon: "react", color: "#61dafb" }
    ]
  },
  {
    category: "Perangkat & Lingkungan Kerja",
    description: "Software dan tools yang saya gunakan untuk latihan coding",
    skills: [
      { name: "VS Code", level: "Alat Utama", experience: "Code Editor", icon: "vscode", color: "#007acc" },
      { name: "Git & GitHub", level: "Dasar", experience: "Simpan Kode", icon: "github", color: "#f05032" },
      { name: "Vite", level: "Dasar", experience: "Build Tool", icon: "vite", color: "#bd34fe" },
      { name: "Browser DevTools", level: "Dasar", experience: "Inspect Element", icon: "browser", color: "#2c67ed" }
    ]
  }
];
