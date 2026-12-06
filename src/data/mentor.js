export const MENTOR = [
  {
    id: "andira",
    nama: "Andira Putri",
    bidang: "Web Development",
    kategori: ["Web Development"],
    pengalamanTahun: 6,
    bio: "Frontend engineer yang fokus pada ekosistem JavaScript dan aksesibilitas antarmuka.",
    foto: `${import.meta.env.BASE_URL}mentors/andira.png`,
    riwayat: {
      pendidikan: [
        "S1 Ilmu Komputer — Binus University (2016–2020)",
        "S2 Computer Science — Binus University (2021–2023)",
      ],
      pengalaman: [
        "Frontend Engineer — Tokopedia (2020–2022)",
        "Senior Frontend Engineer — GoTo (2022–sekarang)",
        "Asisten Dosen Web — Binus University (2019–2021)",
      ],
      sertifikasi: ["AWS Certified Cloud Practitioner", "Google UX Design Certificate"],
    },
  },
  {
    id: "rizky",
    nama: "Rizky Pratama",
    bidang: "Data Science · Database",
    kategori: ["Data Science", "Database"],
    pengalamanTahun: 5,
    bio: "Data analyst yang mendalami Python, SQL, dan visualisasi data untuk pengambilan keputusan.",
    foto: `${import.meta.env.BASE_URL}mentors/rizky.png`,
    riwayat: {
      pendidikan: [
        "S1 Teknik Informatika — Institut Teknologi Bandung (2015–2019)",
        "S2 Data Science — University of Indonesia (2020–2022)",
      ],
      pengalaman: [
        "Data Analyst — Bank Mandiri (2019–2021)",
        "Data Scientist — Telkom Indonesia (2021–2023)",
        "Analytics Consultant — Kementerian Komunikasi dan Informatika (2023–sekarang)",
      ],
      sertifikasi: ["Google Data Analytics Professional Certificate", "IBM Data Science Professional"],
    },
  },
  {
    id: "nadia",
    nama: "Nadia Kusuma",
    bidang: "UI/UX Design",
    kategori: ["UI/UX Design"],
    pengalamanTahun: 4,
    bio: "Product designer yang mengajar riset pengguna, wireframing, hingga design system.",
    foto: `${import.meta.env.BASE_URL}mentors/nadia.png`,
    riwayat: {
      pendidikan: [
        "S1 Desain Komunikasi Visual — Universitas Kristen Petra (2016–2020)",
        "S2 Human-Computer Interaction — Binus University (2021–2023)",
      ],
      pengalaman: [
        "UI Designer — Traveloka (2020–2022)",
        "Product Designer — Bukalapak (2022–sekarang)",
        "Design Mentor — Dicoding Academy (2021–sekarang)",
      ],
      sertifikasi: ["Google UX Design Professional Certificate", "Nielsen Norman Group UX Certification"],
    },
  },
  {
    id: "fajar",
    nama: "Fajar Nugroho",
    bidang: "Cybersecurity",
    kategori: ["Cybersecurity"],
    pengalamanTahun: 7,
    bio: "Security analyst yang berpengalaman menguji aplikasi web dan jaringan perusahaan.",
    foto: `${import.meta.env.BASE_URL}mentors/fajar.png`,
    riwayat: {
      pendidikan: [
        "S1 Ilmu Komputer — Universitas Gadjah Mada (2014–2018)",
        "S3 Cybersecurity — Institut Teknologi Bandung (2019–2023)",
      ],
      pengalaman: [
        "Security Analyst — Bank Central Asia (2018–2020)",
        "Penetration Tester — Telkomsel (2020–2022)",
        "Cybersecurity Consultant — BSSN (2022–sekarang)",
      ],
      sertifikasi: ["CEH — Certified Ethical Hacker", "OSCP — Offensive Security Certified Professional"],
    },
  },
  {
    id: "salsabila",
    nama: "Salsabila Rahma",
    bidang: "Mobile Development",
    kategori: ["Mobile Development"],
    pengalamanTahun: 5,
    bio: "Mobile developer Flutter yang gemar membangun aplikasi lintas platform yang ringan.",
    foto: `${import.meta.env.BASE_URL}mentors/salsabila.png`,
    riwayat: {
      pendidikan: [
        "S1 Teknik Informatika — Universitas Indonesia (2016–2020)",
        "S2 Software Engineering — Universitas Indonesia (2021–2023)",
      ],
      pengalaman: [
        "Mobile Developer — Shopee (2020–2022)",
        "Senior Flutter Developer — Blibli (2022–sekarang)",
        "Google Developer Group Organizer — Jakarta (2021–sekarang)",
      ],
      sertifikasi: ["Google Associate Android Developer", "Flutter & Dart — Udacity"],
    },
  },
  {
    id: "dimas",
    nama: "Dimas Wibowo",
    bidang: "Cloud & DevOps · AI",
    kategori: ["Cloud & DevOps", "Artificial Intelligence"],
    pengalamanTahun: 8,
    bio: "Platform engineer yang mengelola infrastruktur cloud serta pengantar machine learning.",
    foto: `${import.meta.env.BASE_URL}mentors/dimas.png`,
    riwayat: {
      pendidikan: [
        "S1 Ilmu Komputer — Universitas Bina Nusantara (2013–2017)",
        "S2 Artificial Intelligence — Universitas Indonesia (2018–2020)",
      ],
      pengalaman: [
        "DevOps Engineer — Bukalapak (2017–2019)",
        "Platform Engineer — Grab (2019–2022)",
        "Cloud Architect — Kementerian Komunikasi dan Informatika (2022–sekarang)",
      ],
      sertifikasi: ["AWS Solutions Architect – Professional", "Certified Kubernetes Administrator (CKA)"],
    },
  },
];

export const mentorDariId = (id) => MENTOR.find((m) => m.id === id) || null;

export const inisial = (nama) =>
  nama
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
