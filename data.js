/* Data Arsip Pantura — Purwarupa Repositori Kreatif Batang · Pekalongan · Pemalang · Tegal · Brebes
 * Catatan: Entri berikut adalah data ilustratif untuk memperlihatkan struktur kurasi,
 * keterhubungan antarentitas, linimasa, dan kredit dokumentasi.
 */

window.ARSIP_CITIES = [
  { id: "Brebes", code: "BRB", km: "KM 0", label: "Brebes", note: "Muara barat & pesisir Randusanga" },
  { id: "Tegal", code: "TGL", km: "KM 28", label: "Tegal", note: "Pelabuhan, sastra Tegalan & ruang gigs" },
  { id: "Pemalang", code: "PML", km: "KM 60", label: "Pemalang", note: "Simpang pantai & lereng Slamet" },
  { id: "Pekalongan", code: "PKL", km: "KM 95", label: "Pekalongan", note: "Kriya batik, eksperimen bunyi & label" },
  { id: "Batang", code: "BTG", km: "KM 118", label: "Batang", note: "Sigandu, perbukitan & ruang intim" }
];

window.ARSIP_TYPES = [
  { id: "Musisi / Band", short: "Musisi" },
  { id: "Seni & Budaya", short: "Seni & Budaya" },
  { id: "Ruang & Venue", short: "Ruang & Venue" },
  { id: "Seri Gigs", short: "Seri Gigs" },
  { id: "Label & Studio", short: "Label & Studio" },
  { id: "Kolektif", short: "Kolektif" },
  { id: "Dokumentasi", short: "Dokumentasi" },
  { id: "Radio & Media", short: "Radio & Media" }
];

window.ARSIP_SPOTLIGHTS = [
  {
    id: "pnt-09",
    kind: "Rilisan Terbaru",
    date: "Mei 2026",
    title: "Angin Muara — “Peluit Subuh”",
    desc: "Trio folk-akustik asal Brebes merilis single baru yang merekam atmosfer dermaga pagi dan dinamika nelayan pesisir utara.",
    image: "assets/images/folk-coast.jpg",
    creditLabel: "Foto: Ardiansah",
    creditId: "pnt-19"
  },
  {
    id: "pnt-05",
    kind: "Sorotan Pameran",
    date: "Apr 2026",
    title: "Loom & Indigo — Instalasi Kain Pesisir",
    desc: "Pameran tunggal seni tekstil kontemporer di Pekalongan yang menyatukan motif batik pesisir kuno dengan pencahayaan arsitektural.",
    image: "assets/images/art-batik.jpg",
    creditLabel: "Foto: Siska Laras",
    creditId: "pnt-14"
  },
  {
    id: "pnt-01",
    kind: "Sorotan Panggung",
    date: "Mar 2026",
    title: "Senyawa Beton — Sesi Gudang Timur",
    desc: "Dokumentasi penampilan penuh energi kuartet rock alternatif Tegal di ruang gudang bekas percetakan yang dipadati penonton lintas kota.",
    image: "assets/images/band-gig.jpg",
    creditLabel: "Foto: Raka Pramudya",
    creditId: "pnt-19"
  },
  {
    id: "pnt-07",
    kind: "Arsip Rilisan Fisik",
    date: "Feb 2026",
    title: "Katalog Kaset & Risograf — Utara Tapes",
    desc: "Label independen Pekalongan merilis edisi kompilasi kaset ke-14 lengkap dengan zine risograf tinta indigo dan terakota.",
    image: "assets/images/cassette-label.jpg",
    creditLabel: "Foto: Siska Laras",
    creditId: "pnt-14"
  }
];

window.ARSIP_ITEMS = [
  // ================= TEGAL (4) =================
  {
    id: "pnt-01",
    code: "PNT-01",
    name: "Senyawa Beton",
    type: "Musisi / Band",
    city: "Tegal",
    genre: "Post-punk / Rock Alternatif",
    since: 2019,
    updated: "2026-04-12",
    roster: true,
    image: "assets/images/band-gig.jpg",
    imageAlt: "Penampilan langsung Senyawa Beton di gudang kreatif Tegal dengan pencahayaan hangat",
    photographerId: "pnt-19",
    photographerName: "Raka Pramudya",
    summary: "Kuartet post-punk dan rock alternatif dari Tegal yang menulis lirik tajam seputar kehidupan kota pelabuhan dan rutinitas industri.",
    bio: [
      "Berawal dari latihan mingguan di garasi bengkel kawasan Kejambon, Senyawa Beton merangkai gitar tajam, ritme drum rapat, dan vokal bergaya tuturan yang terinspirasi dialek serta dinamika masyarakat pesisir Tegal.",
      "Sepanjang perjalanannya, band ini aktif membangun jejaring panggung mandiri bersama kolektif lintas kota dari Cirebon hingga Semarang, sekaligus rutin tampil di seri gigs gudang tanpa panggung tinggi."
    ],
    members: [
      { name: "Bima Saputra", role: "Vokal, Gitar" },
      { name: "Fajar Nugroho", role: "Gitar Utama" },
      { name: "Dinda Rahma", role: "Bass, Vokal Latar" },
      { name: "Bagas Prakoso", role: "Drum" }
    ],
    works: [
      { title: "Jalur Lambat", format: "EP", year: 2025, note: "5 trek · Kaset & Digital" },
      { title: "Lampu Merah Pantura", format: "Single", year: 2024, note: "Dirilis mandiri" },
      { title: "Sesi Gudang Timur (Live)", format: "Video Sesi", year: 2026, note: "Direkam di Rumah Cetak Tegal" }
    ],
    timeline: [
      { date: "2019", category: "Terbentuk", title: "Latihan perdana di Kejambon", desc: "Empat personel bertemu lewat komunitas musik kampus dan mulai menulis tiga lagu demo pertama.", source: "Catatan arsip internal" },
      { date: "2022", category: "Panggung", title: "Tampil di Panggung Dermaga #3", desc: "Membuka tur mini tiga kota bersama band-band independen Pekalongan dan Pemalang.", source: "Arsip poster Panggung Dermaga" },
      { date: "2024", category: "Rilisan", title: "Single “Lampu Merah Pantura”", desc: "Rilisan digital pertama yang masuk dalam beberapa daftar putar skena independen Jawa Tengah.", source: "Tautan streaming & ulasan zine" },
      { date: "2025", category: "Rilisan", title: "EP perdana “Jalur Lambat”", desc: "Dicetak terbatas 150 kopi kaset bersama Utara Tapes Pekalongan.", source: "Katalog Utara Tapes Cat. 011" },
      { date: "2026", category: "Panggung", title: "Sesi Gudang Timur Tegal", desc: "Pertunjukan intim yang direkam multi-kamera dan diarsipkan bersama Raka Pramudya.", source: "Dokumentasi Raka Pramudya" }
    ],
    relatedIds: ["pnt-02", "pnt-07", "pnt-19", "pnt-03"],
    contacts: [
      { label: "Booking WhatsApp", value: "Tersedia untuk kurator" },
      { label: "Instagram", value: "@senyawabeton.tgl" },
      { label: "Bandcamp", value: "senyawabeton.bandcamp.com" }
    ],
    promoterNote: "Tersedia berkas stage plot, technical rider, dan foto pers resolusi tinggi melalui menu Kontribusi & Alat → Ajukan Rilis & Koreksi."
  },
  {
    id: "pnt-02",
    code: "PNT-02",
    name: "Kedai Teras Bahari",
    type: "Ruang & Venue",
    city: "Tegal",
    genre: "Ruang Kreatif & Kedai Dengar",
    since: 2020,
    updated: "2026-03-28",
    image: "assets/images/venue-coffee.jpg",
    imageAlt: "Interior ruang kreatif Kedai Teras Bahari dengan pintu kayu kolonial dan sudut pemutar piringan hitam",
    photographerId: "pnt-19",
    photographerName: "Raka Pramudya",
    summary: "Bangunan kolonial tua di pusat kota Tegal yang dihidupkan sebagai kedai kopi, sudut dengar piringan hitam, dan panggung akustik intim.",
    bio: [
      "Menempati rumah bekas toko rempah dengan pintu krepyak tinggi dan lantai teraso asli, Kedai Teras Bahari menjadi ruang singgah bagi musisi tur, diskusi sastra Tegalan, hingga pemutaran film pendek bulanan.",
      "Kapasitas ruang sekitar 80 penonton duduk atau 120 berdiri, dilengkapi sudut pemutar vinyl dan perangkat PA akustik dasar untuk penampilan skala kecil."
    ],
    specs: [
      { name: "Kapasitas", role: "80 duduk / 120 berdiri" },
      { name: "Jadwal", role: "Selasa – Minggu, 14.00–23.00 WIB" },
      { name: "Fasilitas", role: "PA akustik, turntable, proyektor" },
      { name: "Program Rutin", role: "Jumat Dengar & Malam Puisi" }
    ],
    works: [
      { title: "Seri Jumat Dengar #1–#24", format: "Program Rutin", year: 2025, note: "Sesi dengar album & bincang" },
      { title: "Tur Pesisir Barat", format: "Venue Tuan Rumah", year: 2026, note: "Menyambut 6 band tamu" }
    ],
    timeline: [
      { date: "2020", category: "Terbentuk", title: "Pembukaan Kedai Teras Bahari", desc: "Dimulai sebagai kedai kecil dengan rak 100 piringan hitam pinjaman komunitas.", source: "Profil ruang" },
      { date: "2023", category: "Tonggak Sejarah", title: "Panggung akustik permanen selesai", desc: "Menambah area sudut kayu untuk penampilan solo, pembacaan sastra, dan lokakarya zine.", source: "Arsip foto ruang" },
      { date: "2026", category: "Kolaborasi", title: "Tuan rumah Panggung Dermaga #5", desc: "Menghadirkan musisi dari Brebes, Pemalang, dan Batang dalam satu malam lintas kota.", source: "Laporan Panggung Dermaga" }
    ],
    relatedIds: ["pnt-01", "pnt-03", "pnt-09", "pnt-17"],
    contacts: [
      { label: "Lokasi", value: "Kawasan Jalan Veteran, Tegal" },
      { label: "Instagram", value: "@terasbahari.tgl" }
    ]
  },
  {
    id: "pnt-03",
    code: "PNT-03",
    name: "Panggung Dermaga",
    type: "Seri Gigs",
    city: "Tegal",
    genre: "Musik Independen & Lintas Seni",
    since: 2022,
    updated: "2026-04-04",
    posterTone: "indigo",
    posterLabel: "Seri Gigs · Vol. 01–05",
    summary: "Seri gigs berpindah tempat yang menghubungkan musisi, perupa poster, dan penonton muda di lima kota Pantura Barat.",
    bio: [
      "Panggung Dermaga digagas tanpa sponsor besar — sepenuhnya patungan tiket dan lapak merchandise bersama. Setiap edisi sengaja menampilkan minimal dua proyek dari kota Pantura yang berbeda agar terjadi silang penonton.",
      "Selain musik, setiap edisi selalu menyertakan lapak zine, pameran mini poster sablon, dan sesi obrolan singkat tentang pengelolaan rilisan mandiri."
    ],
    specs: [
      { name: "Skala", role: "50–180 penonton per edisi" },
      { name: "Format", role: "4–5 penampil + lapak zine" },
      { name: "Edisi Terakhir", role: "Vol. 05 — Musim Hujan (2026)" }
    ],
    works: [
      { title: "Panggung Dermaga Vol. 01", format: "Edisi", year: 2022, note: "Tegal · Gudang Pelabuhan" },
      { title: "Panggung Dermaga Vol. 03", format: "Edisi", year: 2024, note: "Pekalongan · Kolaborasi Utara Tapes" },
      { title: "Panggung Dermaga Vol. 05", format: "Edisi", year: 2026, note: "Tegal · Kedai Teras Bahari" }
    ],
    timeline: [
      { date: "2022", category: "Terbentuk", title: "Vol. 01 digelar di dekat pelabuhan", desc: "Menghadirkan empat band lokal dengan sistem suara sewaan dan poster fotokopi.", source: "Arsip poster Vol. 01" },
      { date: "2024", category: "Kolaborasi", title: "Edisi silang kota pertama", desc: "Menggandeng kolektif cetak dan label kaset Pekalongan untuk pertukaran penampil.", source: "Zine Panggung Dermaga #2" }
    ],
    relatedIds: ["pnt-01", "pnt-02", "pnt-07", "pnt-13", "pnt-18"],
    contacts: [
      { label: "Instagram", value: "@panggungdermaga" },
      { label: "Email", value: "panggungdermaga@arsippantura.id" }
    ]
  },
  {
    id: "pnt-04",
    code: "PNT-04",
    name: "Maktab Sastra Tegalan",
    type: "Seni & Budaya",
    city: "Tegal",
    genre: "Sastra, Teater & Tutur Lisan",
    since: 2016,
    updated: "2026-02-19",
    posterTone: "terracotta",
    posterLabel: "Sastra · Teater · Bahasa Ibu",
    summary: "Kelompok kajian, pembacaan puisi, dan teater kontemporer yang menghidupkan bahasa Tegalan sebagai medium kritik sosial dan ekspresi urban.",
    bio: [
      "Berdiri dari pertemuan rutin penulis muda dan aktor teater daerah, Maktab Sastra Tegalan merawat tradisi lisan pesisir tanpa terjebak pada nostalgia semata.",
      "Naskah-naskah mereka kerap dipentaskan bersama musisi akustik atau komposisi bunyi lapangan, termasuk seri pembacaan monolog di kedai kopi dan halaman gedung tua."
    ],
    members: [
      { name: "Hendra Wijaya", role: "Penulis Naskah, Kurator" },
      { name: "Nadia Kartika", role: "Aktor, Pengarsip Naskah" },
      { name: "Taufik Hidayat", role: "Tata Artistik & Bunyi" }
    ],
    works: [
      { title: "Antologi Pesisir Berbicara", format: "Buku / Zine", year: 2023, note: "24 penulis lintas usia" },
      { title: "Monolog Jalur Selatan-Utara", format: "Pertunjukan", year: 2025, note: "Keliling Tegal & Brebes" }
    ],
    timeline: [
      { date: "2016", category: "Terbentuk", title: "Lingkar baca puisi mingguan", desc: "Dimulai dengan delapan peserta yang membaca karya dalam dialek lokal setiap Sabtu sore.", source: "Catatan pendiri" },
      { date: "2023", category: "Rilisan", title: "Terbitan zine Antologi #1", desc: "Dicetak 200 eksemplar dan disebarkan ke perpustakaan warga.", source: "Katalog zine Tegal" }
    ],
    relatedIds: ["pnt-02", "pnt-10", "pnt-11"],
    contacts: [
      { label: "Instagram", value: "@maktabsastra.tgl" }
    ]
  },

  // ================= PEKALONGAN (4) =================
  {
    id: "pnt-05",
    code: "PNT-05",
    name: "Loom & Indigo",
    type: "Seni & Budaya",
    city: "Pekalongan",
    genre: "Seni Tekstil & Instalasi Kontemporer",
    since: 2018,
    updated: "2026-04-20",
    roster: true,
    image: "assets/images/art-batik.jpg",
    imageAlt: "Instalasi kain batik indigo dan terakota tergantung di ruang galeri putih terang",
    photographerId: "pnt-14",
    photographerName: "Siska Laras",
    summary: "Studio seni tekstil dan ruang eksperimen batik pewarna alam di Pekalongan yang menjembatani kriya pesisir dengan seni instalasi modern.",
    bio: [
      "Beroperasi di lingkungan pengrajin batik tradisional, Loom & Indigo mengajak perajin generasi kedua dan seniman muda mengolah ulang kain katun, malam, dan pewarna nila (indigo) serta soga menjadi karya instalasi ruang.",
      "Selain pameran, mereka membuka residensi pendek dan mendokumentasikan arsip motif pesisir yang mulai jarang dikerjakan."
    ],
    members: [
      { name: "Ratri Kusuma", role: "Direktur Artistik, Perupa" },
      { name: "Slamet Riyadi", role: "Pewarna Alam & Riset Motif" },
      { name: "Wulan Puspita", role: "Kurator Pameran" }
    ],
    works: [
      { title: "Pasang Surut Nila", format: "Pameran Tunggal", year: 2026, note: "12 panel kain gantung" },
      { title: "Buku Pola Pesisir Vol. 01", format: "Katalog Cetak", year: 2024, note: "Dokumentasi 40 motif lama" }
    ],
    timeline: [
      { date: "2018", category: "Terbentuk", title: "Eksperimen pewarna nila alami", desc: "Memulai lokakarya kecil bersama lima pembatik di Pekalongan Utara.", source: "Arsip studio" },
      { date: "2024", category: "Rilisan", title: "Buku Pola Pesisir Vol. 01", desc: "Kompilasi sketsa dan catatan sejarah warna pesisir abad ke-20.", source: "Katalog cetak" },
      { date: "2026", category: "Panggung", title: "Pameran Pasang Surut Nila", desc: "Instalasi kain gantung yang disertai tata bunyi ambient dari gelombang laut.", source: "Dokumentasi Siska Laras" }
    ],
    relatedIds: ["pnt-06", "pnt-07", "pnt-14", "pnt-08"],
    contacts: [
      { label: "Instagram", value: "@loomandindigo.pkl" },
      { label: "Email", value: "studio@loomandindigo.example" }
    ]
  },
  {
    id: "pnt-06",
    code: "PNT-06",
    name: "Studio Kayu Resonansi",
    type: "Label & Studio",
    city: "Pekalongan",
    genre: "Studio Rekaman & Sesi Live",
    since: 2017,
    updated: "2026-03-14",
    image: "assets/images/studio-space.jpg",
    imageAlt: "Ruang rekaman Studio Kayu Resonansi berlapis panel kayu hangat dengan mikrofon kondensor dan konsol analog",
    photographerId: "pnt-14",
    photographerName: "Siska Laras",
    summary: "Studio rekaman independen bernuansa akustik kayu yang menangani pelacakan vokal, sesi live band, serta mixing untuk musisi Pantura.",
    bio: [
      "Dirancang untuk menangkap bunyi yang jujur dan organik, Studio Kayu Resonansi melayani musisi folk, rock alternatif, hingga rekaman ensambel tradisi kecil di Pekalongan dan sekitarnya.",
      "Ruang kontrol dan ruang live terhubung dengan jendela alami sehingga proses rekaman terasa akrab dan tidak kaku."
    ],
    specs: [
      { name: "Ruang Live", role: "5.5 × 4.8 m, panel kayu jati" },
      { name: "Layanan", role: "Rekaman, Mixing, Live Session" },
      { name: "Perangkat Utama", role: "Konsol analog 16-ch, mic kondensor" }
    ],
    works: [
      { title: "Angin Muara — Peluit Subuh", format: "Rekaman Single", year: 2026, note: "Tracking & mixing" },
      { title: "Senyawa Beton — Jalur Lambat", format: "Mastering", year: 2025, note: "Versi kaset & digital" }
    ],
    timeline: [
      { date: "2017", category: "Terbentuk", title: "Studio rumahan pertama", desc: "Memulai layanan rekaman demo bagi band-band pelajar Pekalongan.", source: "Catatan studio" },
      { date: "2023", category: "Tonggak Sejarah", title: "Renovasi akustik penuh", desc: "Memasang panel difuser kayu lokal dan menambah ruang kontrol terpisah.", source: "Dokumentasi renovasi" }
    ],
    relatedIds: ["pnt-01", "pnt-07", "pnt-09", "pnt-14"],
    contacts: [
      { label: "Lokasi", value: "Pekalongan Barat" },
      { label: "Instagram", value: "@kayuresonansi" }
    ]
  },
  {
    id: "pnt-07",
    code: "PNT-07",
    name: "Utara Tapes",
    type: "Label & Studio",
    city: "Pekalongan",
    genre: "Label Kaset, Vinyl & Risograf",
    since: 2021,
    updated: "2026-04-02",
    roster: true,
    image: "assets/images/cassette-label.jpg",
    imageAlt: "Koleksi kaset pita independen, zine kraft, cetakan risograf indigo terakota, dan piringan hitam kecil",
    photographerId: "pnt-14",
    photographerName: "Siska Laras",
    summary: "Label rekaman mikro dan rumah cetak risograf yang merilis kaset pita, 7-inci vinil, dan zine seni dalam edisi terbatas.",
    bio: [
      "Utara Tapes lahir dari keinginan agar karya musisi Pantura memiliki wujud fisik yang layak dikoleksi dan diarsipkan. Setiap rilisan dikemas manual dengan sampul cetak risograf berpalet indigo dan terakota.",
      "Hingga 2026, katalognya telah memuat 14 nomor rilisan lintas genre mulai dari folk pesisir, ambient, hingga post-punk."
    ],
    specs: [
      { name: "Katalog Aktif", role: "14 nomor rilisan (Cat. 001–014)" },
      { name: "Format Fisik", role: "Kaset C40/C60, Vinyl 7\", Zine" },
      { name: "Fokus", role: "Pantura & pesisir utara Jawa" }
    ],
    works: [
      { title: "Kompilasi Jalur Utara Vol. 2", format: "Kaset (Cat. 014)", year: 2026, note: "8 penampil · 200 kopi" },
      { title: "Senyawa Beton — Jalur Lambat", format: "Kaset (Cat. 011)", year: 2025, note: "Habis terjual" },
      { title: "Angin Muara — Dermaga Pagi", format: "EP Kaset (Cat. 009)", year: 2024, note: "Termasuk buklet lirik" }
    ],
    timeline: [
      { date: "2021", category: "Terbentuk", title: "Rilisan Cat. 001 perdana", desc: "Duplikasi 50 kaset pertama dilakukan mandiri dengan tape deck rumahan.", source: "Arsip katalog" },
      { date: "2026", category: "Rilisan", title: "Kompilasi Jalur Utara Vol. 2", desc: "Merangkum musisi dari Batang, Pekalongan, Pemalang, Tegal, dan Brebes.", source: "Rilis resmi label" }
    ],
    relatedIds: ["pnt-01", "pnt-05", "pnt-06", "pnt-09", "pnt-13", "pnt-18"],
    contacts: [
      { label: "Instagram", value: "@utaratapes" },
      { label: "Bandcamp", value: "utaratapes.bandcamp.com" }
    ]
  },
  {
    id: "pnt-08",
    code: "PNT-08",
    name: "Gelombang Pagi FM",
    type: "Radio & Media",
    city: "Pekalongan",
    genre: "Radio Komunitas & Podcast Seni",
    since: 2020,
    updated: "2026-03-09",
    posterTone: "slate",
    posterLabel: "Siaran Komunitas · Streaming",
    summary: "Radio daring dan arsip audio warga yang memutar rilisan lokal Pantura serta mendokumentasikan wawancara seniman dan musisi.",
    bio: [
      "Berangkat dari sesi putar kaset di akhir pekan, Gelombang Pagi FM kini menyiarkan program kurasi musik independen, obrolan proses kreatif, dan liputan pameran seni dari lima kota pesisir.",
      "Seluruh episode wawancara disimpan sebagai arsip audio publik agar generasi berikutnya dapat mendengar cerita langsung dari pelaku skena."
    ],
    specs: [
      { name: "Program: Pesisir Putar", role: "Minggu malam · Kurasi rilisan baru" },
      { name: "Program: Catatan Kriya", role: "Bincang perupa & pembatik muda" },
      { name: "Arsip Episode", role: "46 sesi wawancara tersimpan" }
    ],
    works: [
      { title: "Arsip Obrolan Label Mikro", format: "Podcast", year: 2025, note: "Edisi khusus Utara Tapes" },
      { title: "Siaran Khusus Pasang Surut Nila", format: "Liputan Audio", year: 2026, note: "Direkam di galeri Loom & Indigo" }
    ],
    timeline: [
      { date: "2020", category: "Terbentuk", title: "Siaran uji coba pertama", desc: "Siaran daring 2 jam dari meja kerja rumah dengan koleksi 30 kaset.", source: "Arsip siaran" },
      { date: "2025", category: "Tonggak Sejarah", title: "Menembus 40+ arsip wawancara", desc: "Seluruh transkrip ringkas mulai dikatalogkan secara terbuka.", source: "Catatan redaksi" }
    ],
    relatedIds: ["pnt-05", "pnt-07", "pnt-12", "pnt-14"],
    contacts: [
      { label: "Instagram", value: "@gelombangpagi.fm" }
    ]
  },

  // ================= BREBES (4) =================
  {
    id: "pnt-09",
    code: "PNT-09",
    name: "Angin Muara",
    type: "Musisi / Band",
    city: "Brebes",
    genre: "Indie Folk / Akustik Pesisir",
    since: 2021,
    updated: "2026-05-01",
    roster: true,
    image: "assets/images/folk-coast.jpg",
    imageAlt: "Musisi folk Angin Muara memetik gitar akustik di dermaga kayu tepi laut utara saat kabut pagi",
    photographerId: "pnt-19",
    photographerName: "Raka Pramudya",
    summary: "Proyek folk akustik asal Brebes yang memadukan petikan gitar hangat, rekaman suara ombak, dan cerita keseharian masyarakat muara.",
    bio: [
      "Dimulai sebagai rekaman kamar oleh penulis lagu Arya Pratama sebelum berkembang menjadi trio, Angin Muara banyak mengambil latar tambak, dermaga Randusanga, dan sunyinya jalur pantai saat subuh.",
      "Pendekatan musik mereka sengaja sederhana — mengutamakan kejujuran lirik dan ruang hening yang mudah dinikmati baik di panggung kafe maupun aula warga."
    ],
    members: [
      { name: "Arya Pratama", role: "Vokal, Gitar Akustik" },
      { name: "Larasati Dewi", role: "Vokal, Keyboard Mini" },
      { name: "Riko Setiawan", role: "Gitar Elektrik, Perkusi" }
    ],
    works: [
      { title: "Peluit Subuh", format: "Single", year: 2026, note: "Direkam di Studio Kayu Resonansi" },
      { title: "Dermaga Pagi", format: "EP", year: 2024, note: "4 lagu · Utara Tapes Cat. 009" }
    ],
    timeline: [
      { date: "2021", category: "Terbentuk", title: "Demo akustik tepi tambak", desc: "Tiga rekaman kasar diunggah mandiri dan menemukan pendengar di komunitas kampus Brebes-Tegal.", source: "Catatan artis" },
      { date: "2024", category: "Rilisan", title: "EP perdana “Dermaga Pagi”", desc: "Dirilis dalam format kaset bersama Utara Tapes Pekalongan.", source: "Katalog Cat. 009" },
      { date: "2026", category: "Rilisan", title: "Single terbaru “Peluit Subuh”", desc: "Dilengkapi sesi foto pagi di dermaga bersama Raka Pramudya.", source: "Siaran pers Mei 2026" }
    ],
    relatedIds: ["pnt-06", "pnt-07", "pnt-02", "pnt-19", "pnt-10"],
    contacts: [
      { label: "Booking", value: "Tersedia untuk kurator" },
      { label: "Instagram", value: "@anginmuara.music" }
    ],
    promoterNote: "Tersedia daftar instrumen ringkas untuk format akustik trio maupun solo."
  },
  {
    id: "pnt-10",
    code: "PNT-10",
    name: "Balai Cipta Brebes",
    type: "Kolektif",
    city: "Brebes",
    genre: "Kolektif Lintas Disiplin & Zine",
    since: 2020,
    updated: "2026-03-21",
    posterTone: "sand",
    posterLabel: "Kolektif · Zine · Diskusi",
    summary: "Kolektif terbuka yang mempertemukan fotografer, penulis, ilustrator, dan musisi muda di wilayah Brebes utara dan selatan.",
    bio: [
      "Menyadari terbatasnya ruang pamer formal di Brebes, Balai Cipta menggerakkan pertemuan bulanan yang berpindah dari beranda rumah warga hingga lapangan taman kota.",
      "Mereka menerbitkan buletin cetak sederhana berisi esai budaya lokal, peta titik kreatif, dan ulasan rilisan band tetangga."
    ],
    members: [
      { name: "Yusuf Mahendra", role: "Koordinator Arsip" },
      { name: "Ayu Lestari", role: "Editor Zine" },
      { name: "Ilham Ramadhan", role: "Fotografi & Tata Letak" }
    ],
    works: [
      { title: "Zine Muara #1–#4", format: "Zine Cetak", year: 2025, note: "Gratis / donasi sukarela" },
      { title: "Pasar Karya Minggu Pagi", format: "Agenda", year: 2026, note: "Lapak ilustrasi & sablon" }
    ],
    timeline: [
      { date: "2020", category: "Terbentuk", title: "Kumpul pertama enam kreator", desc: "Menyusun gagasan ruang baca dan lapak karya bergilir.", source: "Arsip internal" },
      { date: "2025", category: "Rilisan", title: "Zine Muara edisi ke-4", desc: "Menyoroti sejarah bioskop tua dan tradisi musik pesisir Brebes.", source: "Koleksi Balai Cipta" }
    ],
    relatedIds: ["pnt-09", "pnt-04", "pnt-11", "pnt-12"],
    contacts: [
      { label: "Instagram", value: "@balaicipta.brb" }
    ]
  },
  {
    id: "pnt-11",
    code: "PNT-11",
    name: "Mural & Rupa Kaligangsa",
    type: "Seni & Budaya",
    city: "Brebes",
    genre: "Seni Jalanan, Mural & Ilustrasi",
    since: 2019,
    updated: "2026-02-11",
    posterTone: "terracotta",
    posterLabel: "Seni Rupa · Ruang Publik",
    summary: "Kelompok perupa muda yang mengubah dinding-dinding gang dan ruang publik perbatasan Brebes–Tegal menjadi kanvas visual.",
    bio: [
      "Mural & Rupa Kaligangsa menggarap karya mural kolaboratif yang mengangkat flora pesisir, simbol pertanian bawang merah, dan figur pekerja harian dengan gaya grafis bersih.",
      "Mereka kerap diajak merancang artwork sampul album maupun poster gigs bagi musisi lokal."
    ],
    works: [
      { title: "Koridor Warna Kaligangsa", format: "Mural Publik", year: 2024, note: "12 dinding kolaboratif" },
      { title: "Artwork EP Dermaga Pagi", format: "Ilustrasi", year: 2024, note: "Karya untuk Angin Muara" }
    ],
    timeline: [
      { date: "2019", category: "Terbentuk", title: "Proyek mural gang pertama", desc: "Melibatkan warga sekitar dan siswa sekolah seni.", source: "Arsip foto" },
      { date: "2024", category: "Kolaborasi", title: "Merancang sampul rilisan Angin Muara", desc: "Kolaborasi pertama antara perupa mural dan label Utara Tapes.", source: "Kredit sampul EP" }
    ],
    relatedIds: ["pnt-09", "pnt-10", "pnt-04"],
    contacts: [
      { label: "Instagram", value: "@rupakaligangsa" }
    ]
  },
  {
    id: "pnt-12",
    code: "PNT-12",
    name: "Suara Tambak Media",
    type: "Radio & Media",
    city: "Brebes",
    genre: "Media Warga & Liputan Budaya",
    since: 2023,
    updated: "2026-04-06",
    posterTone: "slate",
    posterLabel: "Media Independen · Esai",
    summary: "Kanal jurnalisme warga dan buletin digital yang mencatat agenda kreatif, profil pengrajin, serta kritik ringan seni lokal Brebes.",
    bio: [
      "Dikelola oleh tiga penulis independen, Suara Tambak Media mengisi kekosongan liputan budaya harian di ujung barat Pantura Jawa Tengah melalui esai foto pendek dan kalender acara bulanan."
    ],
    works: [
      { title: "Kalender Panggung Barat", format: "Buletin Bulanan", year: 2026, note: "Terbit tiap tanggal 1" },
      { title: "Esai Foto Pesisir Utara", format: "Seri Artikel", year: 2025, note: "6 bagian" }
    ],
    timeline: [
      { date: "2023", category: "Terbentuk", title: "Peluncuran buletin digital", desc: "Fokus awal merangkum jadwal gigs kecil dan pameran sekolah.", source: "Arsip redaksi" }
    ],
    relatedIds: ["pnt-08", "pnt-10", "pnt-09"],
    contacts: [
      { label: "Instagram", value: "@suaratambak.id" }
    ]
  },

  // ================= PEMALANG (4) =================
  {
    id: "pnt-13",
    code: "PNT-13",
    name: "Lintas Comal",
    type: "Musisi / Band",
    city: "Pemalang",
    genre: "Shoegaze / Dream Pop",
    since: 2020,
    updated: "2026-03-30",
    posterTone: "indigo",
    posterLabel: "Shoegaze · Dream Pop · EP",
    summary: "Band shoegaze dan dream pop dari Pemalang dengan lapisan gitar atmosferik, melodi lembut, dan nuansa jalanan malam pesisir.",
    bio: [
      "Mengambil nama dari aliran sungai di sisi timur Pemalang, Lintas Comal meramu efek reverb tebal dan ritme bass tenang yang cocok didengarkan sepanjang perjalanan malam jalur Pantura.",
      "Meski jarang tampil besar, setiap rilisan mereka rutin mendapat tempat di komunitas musik alternatif Jawa Tengah."
    ],
    members: [
      { name: "Farhan Malik", role: "Gitar, Vokal" },
      { name: "Citra Amelia", role: "Vokal, Bass" },
      { name: "Galih Pratama", role: "Gitar" },
      { name: "Rendy Kurnia", role: "Drum" }
    ],
    works: [
      { title: "Kabut Jembatan Lama", format: "EP", year: 2025, note: "4 lagu · Digital & Kaset" },
      { title: "Hujan di Alun-alun", format: "Single", year: 2023, note: "Debut mandiri" }
    ],
    timeline: [
      { date: "2020", category: "Terbentuk", title: "Proyek rekaman kamar", desc: "Farhan dan Citra mulai bertukar rekaman gitar melalui internet selama masa pandemi.", source: "Catatan band" },
      { date: "2025", category: "Rilisan", title: "EP “Kabut Jembatan Lama”", desc: "Dirilis bersamaan dengan pemutaran sesi dengar di Pemalang dan Pekalongan.", source: "Arsip rilisan" }
    ],
    relatedIds: ["pnt-03", "pnt-07", "pnt-14", "pnt-15"],
    contacts: [
      { label: "Instagram", value: "@lintascomal" }
    ]
  },
  {
    id: "pnt-14",
    code: "PNT-14",
    name: "Siska Laras",
    type: "Dokumentasi",
    city: "Pemalang",
    genre: "Fotografi Film 35mm & Panggung",
    since: 2019,
    updated: "2026-04-18",
    posterTone: "sand",
    posterLabel: "Dokumentasi · 35mm · 18 Foto",
    summary: "Fotografer dokumenter berbasis di Pemalang yang mengabadikan konser kecil, ruang studio, dan pameran seni dari Pekalongan hingga Batang.",
    bio: [
      "Bekerja menggunakan kamera analog 35mm dan digital bernuansa lembut, Siska Laras membangun arsip visual mengenai kehidupan di balik panggung — mulai dari pengecekan suara hingga keheningan ruang galeri sebelum dibuka."
    ],
    works: [
      { title: "Dokumentasi Pasang Surut Nila", format: "Seri Foto", year: 2026, note: "Loom & Indigo Pekalongan" },
      { title: "Katalog Visual Utara Tapes", format: "Foto Produk & Zine", year: 2026, note: "Edisi Cat. 014" },
      { title: "Potret Ruang Rekaman", format: "Esai Foto", year: 2025, note: "Studio Kayu Resonansi" }
    ],
    timeline: [
      { date: "2019", category: "Terbentuk", title: "Liputan gigs pertama di Pemalang", desc: "Mendokumentasikan acara akustik kampus menggunakan rol film hitam putih.", source: "Arsip kontak cetak" },
      { date: "2026", category: "Kolaborasi", title: "Fotografer tetap arsip pameran", desc: "Bekerja sama dengan tiga entitas kreatif di Pekalongan dan Pemalang.", source: "Kredit pameran" }
    ],
    relatedIds: ["pnt-05", "pnt-06", "pnt-07", "pnt-13", "pnt-15"],
    contacts: [
      { label: "Instagram", value: "@siskalaras.doc" }
    ]
  },
  {
    id: "pnt-15",
    code: "PNT-15",
    name: "Serikat Seni Simpang",
    type: "Kolektif",
    city: "Pemalang",
    genre: "Kolektif Pameran & Diskusi",
    since: 2021,
    updated: "2026-03-02",
    posterTone: "indigo",
    posterLabel: "Kolektif · Pameran Pop-up",
    summary: "Wadah kolaborasi lintas komunitas Pemalang yang rutin menggelar pameran pop-up, pemutaran film independen, dan lokakarya cetak.",
    bio: [
      "Beroperasi di titik temu jalur pesisir dan jalur menuju kaki Gunung Slamet, Serikat Seni Simpang menghadirkan agenda akhir pekan ramah warga yang gratis dan terbuka untuk semua usia."
    ],
    works: [
      { title: "Layar Terbuka Simpang #6", format: "Pemutaran Film", year: 2025, note: "4 film pendek Pantura" },
      { title: "Lokakarya Sablon Dasar", format: "Workshop", year: 2026, note: "25 peserta lokal" }
    ],
    timeline: [
      { date: "2021", category: "Terbentuk", title: "Pemutaran film halaman pertama", desc: "Menggunakan layar kain sederhana dan pengeras suara pinjaman warga.", source: "Arsip acara" }
    ],
    relatedIds: ["pnt-13", "pnt-14", "pnt-16"],
    contacts: [
      { label: "Instagram", value: "@serikatsimpang" }
    ]
  },
  {
    id: "pnt-16",
    code: "PNT-16",
    name: "Taman Nada Pulosari",
    type: "Ruang & Venue",
    city: "Pemalang",
    genre: "Ruang Terbuka & Resital Akustik",
    since: 2022,
    updated: "2026-02-26",
    image: "assets/images/venue-coffee.jpg",
    imageAlt: "Suasana ruang terbuka dan pendopo sederhana Taman Nada Pulosari di Pemalang",
    photographerId: "pnt-14",
    photographerName: "Siska Laras",
    summary: "Ruang kumpul berhawa sejuk di selatan Pemalang yang kerap menjadi tempat residensi penulisan lagu dan sesi akustik sore.",
    bio: [
      "Terletak jauh dari kebisingan jalur truk Pantura, Taman Nada Pulosari menawarkan suasana tenang bagi musisi yang ingin mencari ide lagu, berkemah kreatif, atau menyelenggarakan konser akustik berkapasitas kecil."
    ],
    specs: [
      { name: "Kapasitas", role: "60 penonton" },
      { name: "Karakter", role: "Semi-outdoor, akustik alami" },
      { name: "Program", role: "Residensi Tulis Lagu Tahunan" }
    ],
    works: [
      { title: "Sore di Kaki Slamet", format: "Sesi Akustik", year: 2025, note: "3 penampil folk" }
    ],
    timeline: [
      { date: "2022", category: "Terbentuk", title: "Halaman dibuka untuk latihan terbuka", desc: "Menjadi titik rehat sekaligus ruang kolaborasi musisi pesisir dan pegunungan.", source: "Catatan pengelola" }
    ],
    relatedIds: ["pnt-13", "pnt-15", "pnt-09"],
    contacts: [
      { label: "Lokasi", value: "Kec. Pulosari, Kab. Pemalang" }
    ]
  },

  // ================= BATANG (4) =================
  {
    id: "pnt-17",
    code: "PNT-17",
    name: "Rumah Sigandu",
    type: "Ruang & Venue",
    city: "Batang",
    genre: "Galeri Kecil & Ruang Dengar",
    since: 2021,
    updated: "2026-04-15",
    posterTone: "slate",
    posterLabel: "Galeri · Perpustakaan · Sigandu",
    summary: "Ruang seni mandiri dekat garis pantai Sigandu yang memfasilitasi pameran foto, baca buku, dan konser akustik skala intim.",
    bio: [
      "Dikelola secara kolektif, Rumah Sigandu menjaga ritme kegiatan yang tidak terburu-buru: satu pameran atau satu sesi musik penuh setiap bulan, lengkap dengan arsip brosur dan katalog yang disimpan di rak baca."
    ],
    specs: [
      { name: "Kapasitas", role: "50 orang" },
      { name: "Fasilitas", role: "Dinding pamer, perpustakaan seni, audio mini" },
      { name: "Jadwal", role: "Rabu – Minggu, 13.00–21.00 WIB" }
    ],
    works: [
      { title: "Pameran Foto Pesisir Timur", format: "Pameran", year: 2025, note: "Kolaborasi dengan Raka Pramudya" },
      { title: "Sesi Akustik Tanpa Mikrofon", format: "Program", year: 2026, note: "Menampilkan Rimba Roban" }
    ],
    timeline: [
      { date: "2021", category: "Terbentuk", title: "Rumah kayu dibuka sebagai perpustakaan kecil", desc: "Dimulai dengan 150 buku seni, zine, dan kaset koleksi pribadi.", source: "Arsip pendiri" },
      { date: "2025", category: "Kolaborasi", title: "Pameran foto lintas Pantura", desc: "Menampilkan 24 cetak foto analog dari Batang, Pekalongan, dan Tegal.", source: "Katalog Rumah Sigandu" }
    ],
    relatedIds: ["pnt-18", "pnt-19", "pnt-20", "pnt-02"],
    contacts: [
      { label: "Lokasi", value: "Area Pesisir Sigandu, Batang" },
      { label: "Instagram", value: "@rumahsigandu" }
    ]
  },
  {
    id: "pnt-18",
    code: "PNT-18",
    name: "Rimba Roban",
    type: "Musisi / Band",
    city: "Batang",
    genre: "Ambient / Eksperimental / Folk",
    since: 2022,
    updated: "2026-04-22",
    image: "assets/images/studio-space.jpg",
    imageAlt: "Meja synthesizer analog dan mikrofon rekaman milik Rimba Roban di studio kayu Batang",
    photographerId: "pnt-19",
    photographerName: "Raka Pramudya",
    summary: "Proyek musik eksperimental dari Batang yang menyusun rekaman lapangan hutan Roban dan debur laut menjadi komposisi ambient yang tenang.",
    bio: [
      "Beroperasi sebagai duo antara perekam bunyi dan penata instrumen akustik, Rimba Roban merekam bunyi jangkrik malam, gesekan daun, dan denting perkusi sederhana untuk dikawinkan dengan gitar dan synthesizer lembut.",
      "Karya mereka kerap diputar sebagai latar bunyi pameran seni rupa maupun film dokumenter pendek."
    ],
    members: [
      { name: "Danu Wibowo", role: "Field Recording, Synth" },
      { name: "Sekar Kinanti", role: "Gitar Nilon, Perkusi" }
    ],
    works: [
      { title: "Hutan & Garis Pasang", format: "Album", year: 2026, note: "7 komposisi ambient" },
      { title: "Latar Bunyi Pasang Surut", format: "Kolaborasi Pameran", year: 2026, note: "Instalasi audio" }
    ],
    timeline: [
      { date: "2022", category: "Terbentuk", title: "Eksperimen rekaman lapangan pertama", desc: "Menjelajahi kawasan perbukitan dan jalur tua Batang saat dini hari.", source: "Catatan proyek" },
      { date: "2026", category: "Rilisan", title: "Album “Hutan & Garis Pasang”", desc: "Turut menampilkan nomor pilihan dalam kompilasi Utara Tapes Vol. 2.", source: "Katalog Cat. 014" }
    ],
    relatedIds: ["pnt-17", "pnt-07", "pnt-03", "pnt-20"],
    contacts: [
      { label: "Instagram", value: "@rimbaroban" },
      { label: "Bandcamp", value: "rimbaroban.bandcamp.com" }
    ]
  },
  {
    id: "pnt-19",
    code: "PNT-19",
    name: "Raka Pramudya",
    type: "Dokumentasi",
    city: "Batang",
    genre: "Fotografi Dokumenter & Video Sesi",
    since: 2018,
    updated: "2026-04-14",
    posterTone: "terracotta",
    posterLabel: "Dokumentasi · 24 Foto Arsip",
    summary: "Fotografer dan juru kamera dokumenter yang merekam panggung independen, lanskap pesisir, dan kehidupan seniman sepanjang Batang hingga Brebes.",
    bio: [
      "Dengan perhatian pada cahaya alami dan gestur spontan, Raka Pramudya telah memotret puluhan band lokal, sesi dermaga, dan ruang-ruang kreatif yang menjadi tulang punggung arsip visual Pantura."
    ],
    works: [
      { title: "Sesi Gudang Timur (Senyawa Beton)", format: "Foto & Video", year: 2026, note: "Tegal" },
      { title: "Dermaga Pagi (Angin Muara)", format: "Foto Sampul", year: 2026, note: "Brebes" },
      { title: "Pameran Pesisir Timur", format: "Pameran Foto", year: 2025, note: "Rumah Sigandu Batang" }
    ],
    timeline: [
      { date: "2018", category: "Terbentuk", title: "Mulai mengarsipkan gigs lokal", desc: "Membuat folder publik berisi foto panggung beresolusi web untuk band tanpa biaya dokumentasi.", source: "Catatan pribadi" },
      { date: "2025", category: "Panggung", title: "Pameran foto perdana di Sigandu", desc: "Menghadirkan 24 foto cetak perjalanan musik jalur utara.", source: "Katalog Rumah Sigandu" }
    ],
    relatedIds: ["pnt-01", "pnt-02", "pnt-09", "pnt-17", "pnt-18"],
    contacts: [
      { label: "Instagram", value: "@rakapramudya.img" }
    ]
  },
  {
    id: "pnt-20",
    code: "PNT-20",
    name: "Pasar Rupa & Bunyi Batang",
    type: "Seri Gigs",
    city: "Batang",
    genre: "Festival Mini & Pasar Kreatif",
    since: 2023,
    updated: "2026-03-19",
    posterTone: "indigo",
    posterLabel: "Agenda Tahunan · Vol. 01–03",
    summary: "Agenda tahunan skala ramah yang mempertemukan lapak kriya, zine, kaset bekas, lokakarya cetak, dan panggung musik lintas kota di Batang.",
    bio: [
      "Digelar setiap akhir musim kemarau, Pasar Rupa & Bunyi Batang menawarkan format festival yang ringan tanpa panggung megah — pengunjung dapat berpindah santai antara lapak cetak grafis, pameran foto mini, dan penampilan musik sore."
    ],
    specs: [
      { name: "Skala", role: "20+ lapak kreatif, 6 penampil" },
      { name: "Tiket", role: "Terbuka / donasi arsip" },
      { name: "Mitra Utama", role: "Rumah Sigandu & Utara Tapes" }
    ],
    works: [
      { title: "Pasar Rupa & Bunyi Vol. 03", format: "Festival Mini", year: 2025, note: "22 lapak · 6 penampil" }
    ],
    timeline: [
      { date: "2023", category: "Terbentuk", title: "Vol. 01 di halaman terbuka", desc: "Berawal dari bazar buku dan pameran poster delapan perupa lokal.", source: "Arsip penyelenggara" },
      { date: "2025", category: "Panggung", title: "Vol. 03 menggandeng 5 kota Pantura", desc: "Menghadirkan peserta lapak dan penampil dari Batang sampai Brebes.", source: "Laporan kegiatan" }
    ],
    relatedIds: ["pnt-17", "pnt-18", "pnt-07", "pnt-19"],
    contacts: [
      { label: "Instagram", value: "@pasarrupabunyi.btg" }
    ]
  }
];
