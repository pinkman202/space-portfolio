# 🌌 Cosmic Space Portfolio Website

Website portfolio personal bertema luar angkasa (*dark mode space theme*) dengan background hitam pekat, animasi canvas bintang berkelip & meteor jatuh, navbar melayang berefek glow biru `#2c67ed`, efek mengetik otomatis (*typewriter*), section About Me, Portfolio interaktif dengan tab, dan form kontak dengan perayaan konfeti.

---

## 🚀 Fitur Utama

1. **Tema Kosmik Luar Angkasa (Dark Mode)**:
   - Background canvas interaktif dengan 150+ bintang berkelip (*twinkling stars*).
   - Efek meteor / bintang jatuh (*shooting stars*) dinamis dengan ekor bercahaya.
   - Efek paralaks interaktif yang mengikuti pergerakan kursor mouse.
   - Efek nebula bercahaya radial multi-layer.

2. **Floating Navbar (Melayang di Tengah Atas)**:
   - Dock capsule melayang dengan efek glow biru neon `#2c67ed`.
   - Indikator aktif animasi menggunakan Framer Motion.
   - Smooth scroll otomatis ke setiap section.
   - Menu responsif untuk tampilan mobile/smartphone.

3. **Halaman Utama (Hero Section)**:
   - Nama besar dengan teks gradien kosmik dan glow.
   - Animasi **Typewriter** dinamis bergantian: `"Junior Developer"`, `"Tech Enthusiast"`, `"Frontend Explorer"`, dll.
   - Tombol Call-to-Action: *Jelajahi Portfolio*, *Hubungi Saya*, dan *Unduh Profil*.
   - Widget status ketersediaan kerja & scroll indicator kosmik.

4. **Section About Me**:
   - Foto profil dengan cincin orbit kosmik berputar (*celestial orbiting ring*).
   - Riwayat Pendidikan (Akademis, Bootcamp, SMA).
   - Pengalaman Kerja & Magang dengan badge teknologi.
   - Statistik Project (*15+ Project*, *2+ Tahun Belajar*, *12+ Tech Stack*, *100% Dedikasi*).

5. **Section Portfolio (3 Tab Interaktif)**:
   - **Projects**: Filter kategori (*Web App, Frontend, UI/UX*), kartu proyek interaktif, tautan demo/GitHub, dan popup modal detail proyek.
   - **Certificates**: Kredensial sertifikasi terverifikasi (Dicoding, freeCodeCamp, Google) lengkap dengan ID kredensial & modal pratinjau.
   - **Tech Stack**: Grid keahlian (Frontend, Backend, Tools) dengan level mahir/menengah dan badge warna.

6. **Section Kontak & Footer**:
   - Form kontak interaktif dengan validasi dan efek perayaan kosmik (*canvas-confetti* saat transmisi pesan berhasil).
   - Tautan media sosial bercahaya (GitHub, LinkedIn, Instagram, Twitter/X).
   - Kartu email langsung dengan tombol *copy-to-clipboard*.
   - Footer dengan tombol *Kembali ke Atas*.

---

## 🛠️ Tech Stack

- **React 18**
- **Vite**
- **Tailwind CSS** (Warna aksen utama: `#2c67ed`)
- **Framer Motion** (Animasi transisi, hover, tab layout)
- **Lucide React** (Ikon modern futuristik)
- **Canvas-Confetti**

---

## 💻 Cara Menjalankan

Jalankan perintah berikut di terminal:

```bash
# Menjalankan server pengembangan (Development mode)
npm run dev

# Membangun versi produksi (Build)
npm run build

# Menjalankan preview hasil build
npm run preview
```

Secara default, website akan aktif di `http://localhost:3000` (atau port yang ditentukan Vite).

---

## 📁 Struktur Berkas

```
portofolio/
├── src/
│   ├── components/
│   │   ├── CosmicBackground.jsx   # Animasi canvas bintang & meteor
│   │   ├── Navbar.jsx             # Navbar melayang dengan glow biru
│   │   ├── Hero.jsx               # Nama besar & teks typewriter
│   │   ├── About.jsx              # Profil, pendidikan, pengalaman, statistik
│   │   ├── Portfolio.jsx          # Tab Projects, Certificates, Tech Stack
│   │   ├── ProjectModal.jsx       # Modal detail project
│   │   ├── CertificateModal.jsx   # Modal kredensial sertifikat
│   │   ├── Contact.jsx            # Form kontak & media sosial
│   │   └── Footer.jsx             # Footer & back to top
│   ├── data/
│   │   └── portfolioData.js       # Data teks, proyek, sertifikat, & media sosial
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```
