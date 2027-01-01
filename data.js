// =====================================================
// EDIT FILE INI SAJA untuk mengubah isi portofolio.
// Tidak perlu menyentuh index.html / script.js.
// =====================================================
window.PORTFOLIO = {
  name: "Nayla Annora Nobel Widyonarko",
  role: "Mahasiswa Sistem Informasi Bisnis",
  cv: "assets/CV_Nayla_Annora_Nobel_Widyonarko.pdf", // taruh file CV di folder assets/ dengan nama cv.pdf
  // Foto diri untuk bagian hero, misalnya "assets/foto.jpg" (disarankan potret 4:5).
  // Biarkan kosong ("") untuk menampilkan placeholder.
  photo: "assets/foto - Nayla Annora Nobel Widyonarko.jpg",

  about:
    "Mahasiswa D-IV Sistem Informasi Bisnis yang berfokus pada analisis kebutuhan dan perancangan sistem. Saya terbiasa menggali kebutuhan pengguna, menyusun dokumen SRS, dan memodelkan proses bisnis melalui Use Case, Activity, Sequence, dan ERD. Pengalaman ini saya dapat dari proyek aplikasi mobile PetLink dan website Lab Business Analyst JTI, dimana saya juga mendesain UI di Figma dan mengimplementasikannya, sehingga hasil analisis bisa diterjemahkan menjadi aplikasi yang siap dipakai.",
  facts: [
    { label: "Kampus", value: "Politeknik Negeri Malang" },
    { label: "Jurusan", value: "Teknologi Informasi" },
    { label: "Program studi", value: "D4 Sistem Informasi Bisnis" },
    { label: "Lokasi", value: "Malang, Jawa Timur" }
  ],

  skills: [
    { group: "Analisis dan perancangan", items: ["Use case diagram", "Activity diagram", "Sequence diagram", "ERD", "Analisis kebutuhan"] },
    { group: "Pengembangan", items: ["HTML dan CSS", "JavaScript", "Dart", "Flutter", "Bootstrap", "jQuery", "Git dan GitHub"] },
    { group: "Database", items: ["MySQL", "PostgreSQL"] },
  ],

  projects: [
    {
      title: "CUCI.IN",
      image: "assets/projects/cuciin-1.png",
      imageAlt: "Tampilan aplikasi CUCI.IN",
      meta: "Website, 2026",
      desc: "Platform layanan Laundry Kiloan & Satuan Modern & Real-Time.",
      tags: ["Laravel", "PostgreSQL", "Alpine.js", "Blade"],
      links: [
        { label: "GitHub", url: "https://github.com/Maulanahb/CUCI.IN"},
        { label: "Website", url: "https://portal-cuciin.web.id/"}, ]
    },
    {
      title: "PetLink",
      image: "assets/projects/petlink-1.png",
      imageAlt: "Tampilan aplikasi PetLink",
      meta: "Aplikasi mobile, 2026",
      desc: "Platform layanan kesehatan hewan yang menghubungkan pemilik hewan dengan dokter dan klinik.",
      tags: ["Flutter", "Dart", "Supabase", "Next.js"],
      links: [
        { label: "GitHub", url: "https://github.com/daffaputra09/pbl-petlink-mobile-app"},
        { label: "Website", url: "https://petlink-app.vercel.app/"}, ]
    },
    {
      title: "Website Lab Business Analyst JTI Polinema",
      image: "assets/projects/lab.png",
      imageAlt: "Tampilan website Lab Business Analyst",
      meta: "Website, 2025",
      desc: " Website profil dan CMS untuk Lab Business Analyst Jurusan Teknologi Informasi Polinema.",
      tags: ["PHP","Bootstrap", "PostgreSQL"],
      links: [
        { label: "GitHub", url: "https://github.com/nideeuw/LAB-BA"},]

    }
  ],

  // Gambar sertifikat: simpan di assets/certificates/ 
  certificates: [
    { title: "Sertifikat TRAINING PUBLIC SPEAKING", issuer: "BEM Fakultas Ekonomi dan Bisnis Universitas Muhammadiyah Malang ", year: "2025", image: "assets/certificates/sertifikat-2.pdf" },
    { title: "Sertifikat Seminar Nasional Himpunan Mahasiswa Teknologi Informasi Politeknik Negeri Malang Tahun 2025 dengan tema “Smart Solutions for a Sustainable Future Economy: Integrating Artificial Intelligence into the Modern Business World” ", issuer: "Himpunan Mahasiswa Teknologi Informasi Politeknik Negeri Malang", year: "2025", image: "assets/certificates/sertifikat-3.pdf" },
    { title: "Sertifikat Webinar Skill-Development ", issuer: "FESt Management", year: "2025", image: "assets/certificates/sertifikat-4.pdf" },
    { title: "Sertifikat Acara Future Entrepreneur Summit 2025 ", issuer: " FESt Management berkolaborasi dengan BEM Fakultas Ekonomi dan Bisnis Universitas Muhammadiyah Malang", year: "2025", image: "assets/certificates/sertifikat-5.pdf" },
    { title: "Sertifikat KOMPETISI IDE BISNIS TINGKAT NASIONAL", issuer: "Future Entrepreneur Summit", year: "2024", image: "assets/certificates/sertifikat-6.pdf" },{ title: "Sertifikat Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar XXXIII Tahun 2024", issuer: "UNIT KEGIATAN MAHASISWA PENDIDIKAN DAN PENALARAN", year: "2024", image: "assets/certificates/sertifikat-1.pdf" }

  ],

  timeline: [
    { when: "2024 - Sekarang", title: "Politeknik Negeri Malang", text: "D-IV Sistem Informasi Sistem" },
    { when: "2021-2024", title: "SMAN 6 Malang", text: "Ilmu Pengetahuan Sosial" },
    { when: "2018-2021", title: "Mts Khadijah Malang" },
    { when: "2012-2018", title: "SD Kartika 47 Malang" }
  ],

  contact: "Hubungi saya melalui email atau media sosial.",
  links: [
    { label: "Email", url: "mailto:naylaannora@gmail.com", text: "naylaannora@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nayla-annora-nobel-widyonarko-960553322/", text: "linkedin.com/in/nayla-annora" },
    { label: "GitHub", url: "https://github.com/nowrAaa/", text: "github.com/nowrAaa" }
  ],

  footer: ""
};
