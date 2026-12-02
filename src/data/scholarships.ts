import { Scholarship } from '@/types/beasiswaku';

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'djarum-plus',
    slug: 'djarum-beasiswa-plus',
    name: 'Djarum Beasiswa Plus',
    provider: 'Djarum Foundation',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa S1 & Soft Skills',
    image: '/images/scholarships/djarum-plus.svg',
    deadline: '2027-05-20',
    sourceUrl: 'https://djarumbeasiswaplus.org',
    about:
      'Program beasiswa prestasi bergengsi dari Djarum Foundation bagi mahasiswa S1 semester IV di perguruan tinggi mitra yang memadukan dukungan finansial dengan rangkaian pelatihan soft skills intensif berskala nasional.',
    benefitShort: 'Dana Rp1.000.000/bulan (1 tahun) + pelatihan Nation Building & Leadership',
    benefits: [
      'Dana beasiswa Rp1.000.000 per bulan selama 1 tahun penuh',
      'Pelatihan Character Building, Leadership Development, dan Nation Building',
      'Kesempatan mengikuti Competition Challenges & Community Empowerment',
      'Jejaring alumni Beswan Djarum lintas universitas se-Indonesia',
    ],
    benefitCategories: ['UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Kepemimpinan kolaboratif',
      'Karakter kebangsaan & integritas',
      'Inisiatif pemberdayaan komunitas',
      'Pengembangan soft skills & daya saing',
    ],
    requirements: {
      minGpa: 3.2,
      allowedSemesters: [4],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Tidak wajib (nilai tambah untuk seleksi berkas)',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'KEPEMIMPINAN',
    },
    mandatoryChecklist: [
      { id: 'dp-1', label: 'Transkrip nilai hingga semester III (IPK ≥ 3.20)', category: 'ADMINISTRASI', detail: 'Legalisir resmi dari bagian akademik fakultas.' },
      { id: 'dp-2', label: 'Surat keterangan aktif kuliah & tidak menerima beasiswa lain', category: 'ADMINISTRASI', detail: 'Diterbitkan oleh bidang kemahasiswaan universitas.' },
      { id: 'dp-3', label: 'Salinan sertifikat organisasi & prestasi', category: 'ADMINISTRASI', detail: 'Gabungkan sertifikat kepemimpinan dan kepanitiaan terbaru.' },
      { id: 'dp-4', label: 'Pas foto berwarna memakai jas almamater', category: 'ADMINISTRASI', detail: 'Format JPG resolusi tajam sesuai ketentuan portal resmi.' },
    ],
    sampleCvWeak: `NAMA: Mahasiswa S1 Aktif
Email: mahasiswa@kampus.ac.id

PENDIDIKAN
Universitas Indonesia / Kampus Mitra - S1 (2024 - sekarang)
IPK: 3.56

PENGALAMAN ORGANISASI
- Anggota Himpunan Mahasiswa (2025)
  Membantu berbagai kegiatan kampus dan rapat mingguan bersama teman-teman pengurus.
- Panitia Acara Kampus (2024)
  Bertugas di divisi acara untuk membantu jalannya kegiatan.

KEAHLIAN
Microsoft Word, PowerPoint, Komunikasi, Kerja Tim.`,
    sampleCvStrong: `NAMA: Nadira Putri
Hubungan Internasional · Semester 4 · IPK 3.56/4.00
Email: nadira.putri@ugm.ac.id · Yogyakarta

RINGKASAN KEPEMIMPINAN
Mahasiswa S1 aktif dengan rekam jejak kepemimpinan organisasi dan pemberdayaan komunitas, berfokus pada kolaborasi lintas disiplin dan pengembangan karakter kebangsaan.

PENGALAMAN KEPEMIMPINAN & DAMPAK
Ketua Himpunan Mahasiswa KOMAHI (2025 - Sekarang)
- Memimpin 68 pengurus lintas 7 divisi dan merancang 12 program kerja strategis dengan tingkat keterlibatan mahasiswa naik 38%.
- Menginisiasi Forum Diplomasi Pemuda ASEAN yang dihadiri 400 peserta dari 18 universitas nasional.

Koordinator Program — Komunitas Relawan Literasi Yogyakarta (2025 - Sekarang)
- Menggerakkan 30 relawan mahasiswa mengajar bahasa Inggris praktis di 3 desa binaan untuk 120 siswa SMP.
- Menyusun modul pembelajaran adaptif yang meningkatkan skor rata-rata evaluasi siswa sebesar 29% dalam 4 bulan.

PRESTASI & KOMPETISI
- Best Delegate Model United Nations Nasional (2026)
- Penerima Pendanaan Hibah Pemberdayaan Mahasiswa Kampus (2025)

KOMPETENSI INTI
Manajemen Organisasi, Public Speaking, Negosiasi & Diplomasi, Perencanaan Program Sosial, TOEFL ITP 560.`,
    sampleMotletWeak: `Kepada Tim Seleksi Djarum Beasiswa Plus,

Saya adalah mahasiswa S1 semester 4 yang ingin mendaftar Djarum Beasiswa Plus karena beasiswa ini sangat terkenal dan bagus untuk mahasiswa. Saya ingin mendapatkan uang saku agar bisa membantu biaya kuliah serta menambah pengalaman baru.

Selama kuliah saya ikut beberapa organisasi dan berusaha mempertahankan nilai IPK agar tetap baik. Saya yakin jika diterima saya akan belajar dengan rajin dan mengikuti semua kegiatan yang ada. Terima kasih atas kesempatan yang diberikan.`,
    sampleMotletStrong: `Kepada Dewan Seleksi Djarum Beasiswa Plus,

Memimpin 68 pengurus di Himpunan Mahasiswa sekaligus menggerakkan 30 relawan di tiga desa binaan mengajarkan saya satu hal mendasar: kecerdasan akademik baru bermakna ketika dipadukan dengan kepemimpinan kolaboratif dan kepedulian sosial nyata. Pengalaman inilah yang mendorong saya mendaftar sebagai calon Beswan Djarum.

Selama satu tahun terakhir, saya menghadapi tantangan nyata saat merancang Forum Diplomasi Pemuda ASEAN dengan keterbatasan dana dan perbedaan latar belakang panitia. Alih-alih bekerja terpisah, saya membangun sistem mentoring antar-divisi yang berhasil menaikkan partisipasi hingga 400 peserta dari 18 kampus serta menghimpun kolaborasi komunitas lokal. Pada saat yang sama, program literasi di desa binaan yang saya koordinasikan meningkatkan hasil belajar 120 siswa sebesar 29%.

Saya memandang pelatihan Character Building, Leadership Development, dan Nation Building dalam Djarum Beasiswa Plus bukan sekadar bonus, melainkan ruang tempa yang selaras dengan visi saya memperkuat daya saing pemuda lintas daerah. Melalui jejaring Beswan Djarum dan program Community Empowerment, saya menargetkan perluasan modul literasi digital dan komunikasi publik ke lima desa baru di sekitar kampus dalam 12 bulan ke depan.

Dengan disiplin akademik (IPK 3.56) dan rekam jejak aksi komunitas, saya siap berkontribusi aktif sebagai duta nilai integritas dan kolaborasi Djarum Beasiswa Plus.`,
  },
  {
    id: 'bank-indonesia',
    slug: 'beasiswa-bank-indonesia',
    name: 'Beasiswa Bank Indonesia (GenBI)',
    provider: 'Bank Indonesia',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa S1 & Komunitas GenBI',
    image: '/images/scholarships/genbi-bi.svg',
    deadline: '2027-02-18',
    sourceUrl: 'https://bicara131.bi.go.id',
    about:
      'Program beasiswa Bank Indonesia bagi mahasiswa S1 berprestasi di perguruan tinggi negeri dan mitra untuk mencetak agen perubahan muda yang tergabung dalam komunitas Generasi Baru Indonesia (GenBI).',
    benefitShort: 'Uang saku Rp1.000.000–Rp1.500.000/bulan + komunitas GenBI',
    benefits: [
      'Bantuan biaya pendidikan & uang saku bulanan Rp1.000.000–Rp1.500.000',
      'Keanggotaan eksklusif komunitas Generasi Baru Indonesia (GenBI)',
      'Pelatihan literasi ekonomi, kebijakan publik, dan kepemimpinan nasional',
      'Akses seminar dan program sosial bersama Kantor Perwakilan Bank Indonesia',
    ],
    benefitCategories: ['UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Agen perubahan & frontliners kebijakan',
      'Literasi ekonomi dan keuangan inklusif',
      'Pengabdian sosial & kepekaan masyarakat',
      'Integritas dan prestasi akademik',
    ],
    requirements: {
      minGpa: 3.0,
      allowedSemesters: [3, 4, 5, 6],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Tidak wajib (disarankan untuk jalur unggulan)',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'SOSIAL_LINGKUNGAN',
    },
    mandatoryChecklist: [
      { id: 'bi-1', label: 'Transkrip nilai minimal 40 SKS dengan IPK ≥ 3.00', category: 'ADMINISTRASI', detail: 'Disahkan oleh bagian akademik fakultas.' },
      { id: 'bi-2', label: 'Surat rekomendasi dari 1 tokoh akademik/dosen', category: 'ADMINISTRASI', detail: 'Menjelaskan karakter, integritas, dan kontribusi sosial.' },
      { id: 'bi-3', label: 'Formulir biodata & surat pernyataan tidak sedang menerima beasiswa lain', category: 'ADMINISTRASI', detail: 'Gunakan format resmi dari Kantor Perwakilan BI wilayah kampus.' },
      { id: 'bi-4', label: 'Resume pribadi & motivation letter dalam Bahasa Indonesia', category: 'ADMINISTRASI', detail: 'Fokus pada peran sebagai agen perubahan dan literasi masyarakat.' },
    ],
    sampleCvWeak: `NAMA: Mahasiswa S1
Pendidikan: S1 Universitas Negeri, Semester 4
IPK: 3.30

Kegiatan:
- Mengikuti kepanitiaan kampus
- Aktif belajar dan mengerjakan tugas kuliah

Keahlian: Office, Internet, Canva.`,
    sampleCvStrong: `NAMA: Nadira Putri
Universitas Gadjah Mada · S1 Semester 4 · IPK 3.56/4.00

FOKUS KONTRIBUSI
Mahasiswa aktif dengan komitmen literasi masyarakat, edukasi ekonomi inklusif, dan kepemimpinan komunitas yang siap menjadi frontliner Generasi Baru Indonesia (GenBI).

PENGALAMAN SOSIAL & KEPEMIMPINAN
Koordinator Program — Komunitas Relawan Literasi & Edukasi UMKM (2025 - Sekarang)
- Memimpin 30 relawan mendampingi 25 pelaku UMKM lokal mengadopsi pencatatan keuangan digital dan transaksi QRIS.
- Mengelola program literasi pemuda bagi 120 pelajar desa dengan kenaikan skor evaluasi 29%.

Ketua Himpunan Mahasiswa (2025 - Sekarang)
- Mengoordinasikan 68 anggota dalam 12 program kerja pengabdian dan diskusi kebijakan publik.

PRESTASI & SERTIFIKASI
- Best Delegate Model United Nations Nasional (2026)
- Peserta Pelatihan Kebijakan Publik & Ekonomi Digital Kampus (2025)`,
    sampleMotletWeak: `Saya ingin mendaftar Beasiswa Bank Indonesia supaya bisa meringankan beban orang tua dan menambah jaringan teman di komunitas GenBI. Saya berjanji akan menjaga IPK saya dengan baik jika diterima.`,
    sampleMotletStrong: `Kepada Panitia Seleksi Beasiswa Bank Indonesia,

Melihat secara langsung bagaimana pelaku UMKM di sekitar kampus masih kesulitan mencatat arus kas sederhana membuat saya sadar bahwa literasi ekonomi dan keuangan digital adalah kunci kemandirian masyarakat. Kesadaran itulah yang menggerakkan saya untuk bergabung sebagai agen perubahan melalui Beasiswa Bank Indonesia dan komunitas GenBI.

Dalam setahun terakhir, saya memimpin 30 relawan mahasiswa mendampingi 25 UMKM sekitar kampus beralih ke pencatatan keuangan dasar dan transaksi non-tunai, sekaligus mengelola kelas literasi bagi 120 siswa desa binaan. Tantangan utama di lapangan bukan sekadar teknologi, melainkan membangun kepercayaan dan komunikasi kebijakan yang membumi.

Melalui ekosistem Generasi Baru Indonesia (GenBI), saya ingin berkontribusi aktif sebagai frontliner edukasi pembayaran digital, cinta bangga paham Rupiah, dan pengabdian masyarakat yang terukur di lingkungan kampus maupun desa mitra. Dengan rekam jejak organisasi dan stabilitas akademik saat ini, saya siap membawa dampak nyata bersama Bank Indonesia.`,
  },
  {
    id: 'tanoto-teladan',
    slug: 'tanoto-teladan',
    name: 'Program Kepemimpinan TELADAN',
    provider: 'Tanoto Foundation',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa Penuh & Kepemimpinan',
    image: '/images/scholarships/tanoto-teladan.svg',
    deadline: '2026-12-22',
    sourceUrl: 'https://www.tanotofoundation.org/id/',
    about:
      'Program pengembangan kepemimpinan terstruktur selama 3,5 tahun dari Tanoto Foundation bagi mahasiswa S1 berprestasi di perguruan tinggi mitra, dilengkapi pembiayaan kuliah penuh dan tunjangan hidup.',
    benefitShort: 'Biaya kuliah penuh (UKT) + tunjangan bulanan + pelatihan 3,5 tahun',
    benefits: [
      'Pembiayaan biaya kuliah penuh (UKT) dari semester awal hingga semester 8',
      'Tunjangan biaya hidup bulanan secara konsisten',
      'Kurikulum pengembangan kepemimpinan bertahap (Lead Self, Lead Others, Lead Change)',
      'Dukungan dana riset, magang industri, dan jejaring global Tanoto Scholars',
    ],
    benefitCategories: ['UKT', 'UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Kepemimpinan berdaya guna (Lead Self, Lead Others)',
      'Integritas dan inovasi sosial',
      'Keunggulan akademik berkelanjutan',
      'Semangat memberi dampak jangka panjang',
    ],
    requirements: {
      minGpa: 3.25,
      allowedSemesters: [1, 2],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Kemampuan bahasa Inggris dasar menjadi nilai tambah',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'KEPEMIMPINAN',
    },
    mandatoryChecklist: [
      { id: 'tt-1', label: 'Bukti penerimaan / status mahasiswa aktif semester awal kampus mitra', category: 'ADMINISTRASI', detail: 'Kartu tanda mahasiswa dan transkrip/rapor SMA.' },
      { id: 'tt-2', label: 'Portofolio prestasi akademik & kepemimpinan sejak SMA/kuliah', category: 'ADMINISTRASI', detail: 'Sertakan peran inti organisasi dan capaian terukur.' },
      { id: 'tt-3', label: 'Esai kepemimpinan & rencana kontribusi sosial', category: 'ADMINISTRASI', detail: 'Jawab prompt refleksi kepemimpinan khas TELADAN.' },
      { id: 'tt-4', label: 'Persiapan asesmen daring & Leaderless Group Discussion (LGD)', category: 'ADMINISTRASI', detail: 'Latihan studi kasus kolaborasi tim.' },
    ],
    sampleCvWeak: `NAMA: Mahasiswa Baru S1
Pendidikan: S1 Semester 2
Pengalaman: Ikut OSIS saat SMA dan panitia ospek kampus.
Keahlian: Bisa kerja sama dan cepat belajar.`,
    sampleCvStrong: `NAMA: Fajar Nugroho
IPB University · S1 Agroteknologi Semester 2 · IPK 3.34/4.00

PROFIL KEPEMIMPINAN AWAL
Mahasiswa S1 dengan komitmen kepemimpinan berbasis aksi sosial dan ketahanan pangan desa, siap bertumbuh dalam kurikulum Lead Self & Lead Others Program TELADAN.

PENGALAMAN ORGANISASI & DAMPAK
Anggota Inti Divisi Pengabdian Masyarakat — BEM Fakultas Pertanian (2026)
- Menginisiasi uji coba kompos organik bersama 15 warga desa lingkar kampus yang mengurangi limbah organik rumah tangga hingga 35%.
- Mengoordinasikan jadwal 12 relawan akhir pekan untuk taman baca anak petani.

Ketua Ekstrakurikuler Karya Ilmiah Remaja SMA (2024 - 2025)
- Membimbing 24 anggota menghasilkan 4 proyek penelitian terapan tingkat kabupaten.

PRESTASI
- Finalis Lomba Esai Pertanian Berkelanjutan Tingkat Fakultas (2026)`,
    sampleMotletWeak: `Saya ingin diterima di Program TELADAN Tanoto Foundation karena memberikan UKT gratis dan uang saku sampai lulus. Saya ingin menjadi pemimpin yang sukses di masa depan.`,
    sampleMotletStrong: `Kepada Tim Seleksi Program Kepemimpinan TELADAN,

Tumbuh di keluarga petani membuat saya memahami bahwa perubahan besar di masyarakat selalu dimulai dari keberanian mengambil tanggung jawab kecil secara konsisten. Prinsip inilah yang saya pegang ketika mengajak 12 rekan mahasiswa mendirikan program kompos organik dan taman baca desa di semester awal kuliah—mengurangi limbah organik 15 keluarga binaan hingga 35% dalam tiga bulan.

Saya melamar Program TELADAN bukan semata karena dukungan biaya pendidikan penuh, melainkan karena kurikulum kepemimpinan bertahap Lead Self hingga Lead Others yang menuntut integritas, kolaborasi, dan inovasi sosial berkelanjutan. Di masa kuliah S1 ini, saya ingin memadukan keilmuan Agroteknologi dengan kemampuan manajemen proyek sosial agar solusi pertanian ramah lingkungan dapat diterapkan nyata oleh komunitas lokal.

Saya berkomitmen menjalani setiap tahap pembinaan Tanoto Scholars secara disiplin, terbuka pada umpan balik, dan aktif berkontribusi membangun dampak lintas generasi.`,
  },
  {
    id: 'bakti-bca',
    slug: 'beasiswa-bakti-bca',
    name: 'Beasiswa Bakti BCA',
    provider: 'PT Bank Central Asia Tbk',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa S1 & Pengembangan Karier',
    image: '/images/scholarships/bakti-bca.svg',
    deadline: '2026-12-15',
    sourceUrl: 'https://www.bca.co.id/id/tentang-bca/CSR/Bakti-BCA/beasiswa-bakti-bca',
    about:
      'Program CSR unggulan BCA yang mendukung mahasiswa S1 berprestasi maupun yang membutuhkan dukungan finansial lewat bantuan pendidikan, uang saku, serta Transformational Workshop selama satu tahun.',
    benefitShort: 'Bantuan UKT + uang saku bulanan + Transformational Workshop',
    benefits: [
      'Bantuan biaya pendidikan (UKT) dan uang saku bulanan selama 1 tahun',
      'Program pengembangan diri: Transformational Workshop, financial literacy, dan company visit',
      'Proyek kolaborasi sosial Bakti Champions antar-awardee',
      'Jejaring profesional dan kesiapan masuk dunia karier bersama BCA',
    ],
    benefitCategories: ['UKT', 'UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Kolaborasi dan kepedulian sosial',
      'Literasi finansial & kesiapan karier',
      'Ketekunan dan prestasi seimbang',
      'Komitmen pengembangan diri berkelanjutan',
    ],
    requirements: {
      minGpa: 3.0,
      allowedSemesters: [2, 3, 4],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Tidak wajib',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'SEIMBANG',
    },
    mandatoryChecklist: [
      { id: 'bca-1', label: 'Transkrip IPK terakhir minimal 3.00', category: 'ADMINISTRASI', detail: 'Disertai Kartu Hasil Studi (KHS) semester berjalan.' },
      { id: 'bca-2', label: 'Kartu Keluarga & dokumen pendukung kondisi ekonomi (jalur bantuan finansial)', category: 'ADMINISTRASI', detail: 'Opsional untuk jalur prestasi, wajib untuk jalur bantuan finansial.' },
      { id: 'bca-3', label: 'Bukti keaktifan organisasi / kegiatan sosial kampus', category: 'ADMINISTRASI', detail: 'Sertifikat kepanitiaan, organisasi, atau proyek komunitas.' },
      { id: 'bca-4', label: 'Esai motivasi & rencana pengembangan diri', category: 'ADMINISTRASI', detail: 'Soroti kolaborasi, kemandirian, dan kontribusi sosial.' },
    ],
    sampleCvWeak: `NAMA: Mahasiswa S1
Kampus: Universitas Mitra BCA
IPK: 3.34
Pengalaman: Anggota BEM dan ikut lomba esai fakultas.
Tujuan: Mendapatkan beasiswa untuk bantu UKT.`,
    sampleCvStrong: `NAMA: Fajar Nugroho
IPB University · S1 Agroteknologi · Semester 2 · IPK 3.34/4.00

RINGKASAN
Mahasiswa S1 aktif yang memadukan ketekunan akademik, kolaborasi sosial di masyarakat, dan semangat pengembangan kapasitas karier profesional.

PENGALAMAN KOLABORASI & DAMPAK
Anggota Divisi Pengabdian Masyarakat — BEM Fakultas Pertanian (2026)
- Berkolaborasi bersama 12 relawan melatih 15 keluarga desa mengelola kompos organik bernilai tambah ekonomi.
- Mengelola pencatatan kas dan logistik kegiatan pengabdian dengan transparansi anggaran 100%.

Relawan Taman Baca Desa (2025 - Sekarang)
- Mendampingi 25 anak sekolah dasar dalam literasi membaca dan berhitung setiap akhir pekan.

PRESTASI & KETERAMPILAN
- Finalis Lomba Esai Pertanian Berkelanjutan Tingkat Fakultas (2026)
- Pengelolaan Proyek Komunitas, Komunikasi Tim, Analisis Data Dasar.`,
    sampleMotletWeak: `Saya mendaftar Beasiswa Bakti BCA karena ingin dibantu biaya kuliah dan ikut workshop BCA agar cepat dapat kerja setelah lulus.`,
    sampleMotletStrong: `Kepada Tim Seleksi Beasiswa Bakti BCA,

Menjalani kuliah S1 sambil mengelola keterbatasan finansial keluarga menumbuhkan disiplin dan kepekaan saya terhadap pentingnya literasi keuangan serta kolaborasi nyata. Bersama tim pengabdian mahasiswa, saya belajar mengelola anggaran kegiatan sosial secara akuntabel dan membantu 15 keluarga lingkar kampus mengolah limbah organik menjadi kompos bernilai ekonomi.

Beasiswa Bakti BCA selaras dengan kebutuhan tumbuh saya saat ini—bukan hanya memberi ketenangan biaya UKT dan uang saku, tetapi juga menempa kapasitas profesional lewat Transformational Workshop dan proyek sosial Bakti Champions. Saya ingin memaksimalkan pembinaan tersebut untuk membangun inisiatif pemberdayaan ekonomi mikro berbasis kampus yang berdampak terukur dan berkelanjutan.

Dengan rekam jejak ketekunan akademik (IPK 3.34) dan komitmen kerja sama lintas tim, saya siap berkontribusi aktif sebagai penerima Beasiswa Bakti BCA.`,
  },
  {
    id: 'kse',
    slug: 'beasiswa-kse',
    name: 'Beasiswa Karya Salemba Empat (KSE)',
    provider: 'Yayasan Karya Salemba Empat',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa Finansial & Pembinaan',
    image: '/images/scholarships/kse.svg',
    deadline: '2027-04-10',
    sourceUrl: 'https://kse.or.id',
    about:
      'Program beasiswa kolaboratif dari Yayasan KSE yang berfokus membantu mahasiswa S1 berprestasi dengan keterbatasan ekonomi di puluhan PTN Indonesia, mengusung filosofi Sharing, Networking, dan Developing.',
    benefitShort: 'Tunjangan Rp750.000/bulan + pembinaan kewirausahaan & Paguyuban KSE',
    benefits: [
      'Tunjangan biaya hidup Rp750.000 per bulan selama 1 tahun (dapat diperpanjang)',
      'Program pembinaan kepemimpinan, kewirausahaan, dan persiapan karier',
      'Jejaring aktif Paguyuban KSE di lebih dari 30 PTN seluruh Indonesia',
      'Peluang tambahan beasiswa riset dan community development KSE',
    ],
    benefitCategories: ['UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Sharing, Networking, Developing',
      'Kemandirian di tengah keterbatasan finansial',
      'Kontribusi komunitas & kewirausahaan sosial',
      'Integritas dan semangat gotong royong',
    ],
    requirements: {
      minGpa: 2.75,
      allowedSemesters: [2, 3, 4, 5, 6],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Tidak wajib',
      },
      financialNeedRequired: 'WAJIB_FINANSIAL',
      portfolioFocus: 'SOSIAL_LINGKUNGAN',
    },
    mandatoryChecklist: [
      { id: 'kse-1', label: 'Surat Keterangan Tidak Mampu (SKTM) / slip gaji orang tua / bukti KIP-K', category: 'ADMINISTRASI', detail: 'Menunjukkan kebutuhan dukungan finansial secara jujur.' },
      { id: 'kse-2', label: 'Transkrip nilai terbaru & Kartu Rencana Studi (KRS)', category: 'ADMINISTRASI', detail: 'Minimal mahasiswa aktif semester 2 di PTN mitra.' },
      { id: 'kse-3', label: 'Esai alasan melamar, kondisi keluarga, & rencana kontribusi di Paguyuban', category: 'ADMINISTRASI', detail: 'Tulis secara jujur dan konkret sesuai nilai Sharing-Networking-Developing.' },
      { id: 'kse-4', label: 'Video perkenalan singkat 1-2 menit (sesuai ketentuan siklus)', category: 'ADMINISTRASI', detail: 'Jelaskan latar belakang, semangat kemandirian, dan kontribusi sosial.' },
    ],
    sampleCvWeak: `NAMA: Fajar Nugroho
Mahasiswa S1 Agroteknologi
Pengalaman: Ikut kegiatan fakultas dan membantu kegiatan di desa.
Hobi: Membaca dan berkebun.`,
    sampleCvStrong: `NAMA: Fajar Nugroho
IPB University · S1 Agroteknologi Semester 2 · IPK 3.34/4.00

RINGKASAN PRIBADI
Mahasiswa S1 dengan komitmen kuat pada kemandirian ekonomi, pengabdian masyarakat desa, dan kolaborasi Paguyuban berlandaskan nilai Sharing, Networking, Developing.

PENGALAMAN PENGABDIAN & KEMANDIRIAN
Anggota Divisi Pengabdian Masyarakat — BEM Fakultas Pertanian (2026)
- Menggerakkan program kompos organik dan kebun pangan mandiri bersama 15 warga lingkar kampus.
- Membantu merancang pelatihan pemasaran hasil tani skala rumah tangga bagi 10 kelompok ibu tani.

Relawan Pengajar Taman Baca Desa (2025 - Sekarang)
- Mengajar membaca dan berhitung bagi 25 anak petani setiap akhir pekan secara konsisten selama 14 bulan.

PRESTASI & KETERAMPILAN
- Finalis Lomba Esai Pertanian Berkelanjutan Fakultas (2026)
- Budidaya Pertanian Organik, Fasilitasi Komunitas, Manajemen Waktu & Kemandirian.`,
    sampleMotletWeak: `Nama saya Fajar. Orang tua saya kesulitan membayar biaya kuliah jadi saya mendaftar KSE supaya dapat bantuan bulanan 750 ribu rupiah dan bisa lulus tepat waktu.`,
    sampleMotletStrong: `Kepada Pengurus Yayasan Karya Salemba Empat,

Keterbatasan ekonomi keluarga tidak pernah membuat saya pasrah; justru dari situ saya belajar arti kemandirian dan gotong royong sejak duduk di bangku sekolah. Saat memasuki kuliah S1 Agroteknologi, saya langsung melibatkan diri dalam program kebun pangan mandiri dan kompos organik bersama 15 keluarga desa lingkar kampus, sekaligus tetap mengabdi mengajar 25 anak di taman baca akhir pekan.

Saya memilih Beasiswa KSE karena nilai Sharing, Networking, dan Developing terasa sangat dekat dengan perjalanan hidup saya. Dukungan tunjangan bulanan KSE akan memungkinkan saya fokus menyelesaikan studi dan riset pertanian terapan tanpa membebani orang tua, sementara pembinaan kewirausahaan dan Paguyuban KSE akan menjadi wadah untuk mengembangkan proyek pemberdayaan tani desa bersama sesama beswan.

Saya bertekad tidak hanya menjadi penerima manfaat, melainkan anggota aktif Paguyuban KSE yang siap berbagi ilmu dan mendorong kemandirian komunitas di sekitar kampus.`,
  },
  {
    id: 'beasiswa-unggulan',
    slug: 'beasiswa-unggulan',
    name: 'Beasiswa Unggulan Masyarakat Berprestasi',
    provider: 'Kemendikdasmen RI',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa Penuh Prestasi Nasional',
    image: '/images/scholarships/beasiswa-unggulan.svg',
    deadline: '2027-06-15',
    sourceUrl: 'https://beasiswaunggulan.kemdikbud.go.id',
    about:
      'Beasiswa penuh dari Kementerian Pendidikan Dasar dan Menengah RI bagi mahasiswa S1 berprestasi tingkat nasional/internasional pada program studi terakreditasi unggul di Indonesia.',
    benefitShort: 'Biaya pendidikan penuh + biaya hidup bulanan + tunjangan buku',
    benefits: [
      'Pembiayaan biaya pendidikan (UKT/SPP) penuh hingga lulus sesuai masa studi',
      'Tunjangan biaya hidup bulanan kompetitif dari pemerintah',
      'Tunjangan buku dan penunjang kebutuhan akademik tiap semester',
      'Pengakuan resmi sebagai putra-putri berprestasi nasional',
    ],
    benefitCategories: ['UKT', 'UANG_SAKU'],
    coreValues: [
      'Keunggulan prestasi akademik & non-akademik',
      'Kontribusi keilmuan untuk daya saing bangsa',
      'Penguasaan bahasa Indonesia (UKBI) & komunikasi ilmiah',
      'Integritas dan visi kontribusi pasca-studi',
    ],
    requirements: {
      minGpa: 3.25,
      allowedSemesters: [1, 2, 3],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Wajib sertifikat UKBI (Bahasa Indonesia); Bahasa Inggris nilai tambah',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'RISET_PRESTASI',
    },
    mandatoryChecklist: [
      { id: 'bu-1', label: 'Sertifikat Uji Kemahiran Berbahasa Indonesia (UKBI) aktif', category: 'ADMINISTRASI', detail: 'Predikat minimal Madya sesuai ketentuan Kemendikdasmen.' },
      { id: 'bu-2', label: 'Sertifikat prestasi tingkat nasional / internasional (maks. 3 tahun terakhir)', category: 'ADMINISTRASI', detail: 'Lampirkan piagam resmi yang terverifikasi.' },
      { id: 'bu-3', label: 'Surat rekomendasi akademisi & surat aktif kuliah (maks. semester 3)', category: 'ADMINISTRASI', detail: 'IPK minimal 3.25 bagi mahasiswa on-going.' },
      { id: 'bu-4', label: 'Esai Bahasa Indonesia 1.000–1.500 kata bertema karya untuk Indonesia', category: 'ADMINISTRASI', detail: 'Hubungkan prestasi keilmuan dengan kontribusi pembangunan nasional.' },
    ],
    sampleCvWeak: `NAMA: Mahasiswa Berprestasi
Jurusan: S1
IPK: 3.70
Prestasi: Pernah ikut beberapa lomba di kampus dan tingkat nasional.`,
    sampleCvStrong: `NAMA: Raka Pratama
Institut Teknologi Sepuluh Nopember · S1 Teknik Informatika · IPK 3.78/4.00

RINGKASAN PRESTASI & KEILMUAN
Mahasiswa S1 berprestasi nasional di bidang data mining dan kecerdasan buatan terapan untuk mendukung ketahanan pangan dan daya saing teknologi nasional.

PRESTASI NASIONAL & PUBLIKASI
- Juara 2 GEMASTIK Nasional Divisi Data Mining (2026) — Merancang model prediksi kekeringan lahan pertanian dengan akurasi 89%.
- Best Paper Seminar Nasional Informatika (2025) — Publikasi sistem peringatan dini cuaca mikro untuk petani lokal.

PENGALAMAN RISET & AKADEMIK
Asisten Peneliti Lab Kecerdasan Komputasional (2025 - Sekarang)
- Mengolah 120.000+ baris data sensor tanah dan satelit untuk peta risiko kekeringan di 4 kabupaten Jawa Timur.
- Membimbing 45 mahasiswa baru dalam kelas riset mingguan Himpunan Mahasiswa.`,
    sampleMotletWeak: `Saya ingin mendaftar Beasiswa Unggulan karena nilai saya tinggi dan saya pernah juara lomba. Saya berharap pemerintah bisa membiayai kuliah saya sampai selesai.`,
    sampleMotletStrong: `Karya Nyata Teknologi Data untuk Ketahanan Pangan Indonesia

Perubahan pola curah hujan yang kian tidak menentu membuat petani kecil di berbagai daerah Indonesia kerap menanggung gagal panen sebelum sempat melakukan mitigasi. Kegelisahan itulah yang mendorong saya membawa riset Teknik Informatika keluar dari ruang laboratorium menuju persoalan nyata di lapangan—hingga mengantarkan tim saya meraih Juara 2 GEMASTIK Nasional Divisi Data Mining serta Best Paper Seminar Nasional Informatika.

Melalui pengolahan lebih dari 120.000 data sensor tanah dan citra satelit, model deteksi dini kekeringan yang saya kembangkan mencapai akurasi 89% dan mulai diujicobakan pada desa binaan di Jawa Timur. Keunggulan akademik bagi saya bukan sekadar deretan angka IPK 3.78, melainkan tanggung jawab keilmuan untuk meningkatkan daya saing bangsa.

Dukungan penuh Beasiswa Unggulan Kemendikdasmen akan memungkinkan saya memperluas riset prediksi pangan ini menjadi platform terbuka bagi penyuluh pertanian daerah sekaligus menjaga kesinambungan pembinaan riset bagi adik tingkat di kampus. Saya berkomitmen mengembalikan setiap rupiah investasi pendidikan negara dalam bentuk karya teknologi terapan bagi Indonesia.`,
  },
  {
    id: 'pertamina-sobat-bumi',
    slug: 'pertamina-sobat-bumi',
    name: 'Beasiswa Pertamina Sobat Bumi',
    provider: 'Pertamina Foundation',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa S1 & Aksi Lingkungan',
    image: '/images/scholarships/sobat-bumi.svg',
    deadline: '2027-03-05',
    sourceUrl: 'https://pertaminafoundation.org',
    about:
      'Beasiswa penuh kepedulian lingkungan dari Pertamina Foundation untuk mahasiswa S1 yang aktif dalam pelestarian alam, energi bersih, serta pemberdayaan Desa Energi Berdikari.',
    benefitShort: 'Bantuan UKT + biaya hidup + pendanaan Aksi Sobat Bumi',
    benefits: [
      'Bantuan biaya pendidikan (UKT/SPP) per semester',
      'Tunjangan biaya hidup bulanan selama masa beasiswa',
      'Pendanaan kegiatan nyata Aksi Sobat Bumi & penanaman pohon/energi hijau',
      'Pelatihan Green Leaders dan jejaring komunitas Sobat Bumi nasional',
    ],
    benefitCategories: ['UKT', 'UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Keberlanjutan lingkungan (green initiative)',
      'Aksi nyata pemberdayaan desa ramah energi',
      'Kepemimpinan peduli iklim (Green Leaders)',
      'Kolaborasi lintas disiplin untuk bumi lestari',
    ],
    requirements: {
      minGpa: 3.0,
      allowedSemesters: [2, 3, 4, 5, 6],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Tidak wajib',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'SOSIAL_LINGKUNGAN',
    },
    mandatoryChecklist: [
      { id: 'psb-1', label: 'Transkrip nilai aktif dengan IPK ≥ 3.00', category: 'ADMINISTRASI', detail: 'Mahasiswa aktif S1 semester 2–6 di kampus mitra.' },
      { id: 'psb-2', label: 'Esai bertema aksi nyata pelestarian lingkungan & transisi hijau', category: 'ADMINISTRASI', detail: 'Jelaskan masalah lingkungan lokal dan solusi terukur.' },
      { id: 'psb-3', label: 'Dokumentasi keterlibatan kegiatan sosial atau lingkungan', category: 'ADMINISTRASI', detail: 'Sertakan bukti proyek, foto kegiatan, atau surat keterangan.' },
      { id: 'psb-4', label: 'Surat pernyataan tidak sedang menerima beasiswa lain', category: 'ADMINISTRASI', detail: 'Ditandatangani di atas meterai sesuai format resmi.' },
    ],
    sampleCvWeak: `NAMA: Mahasiswa Peduli Lingkungan
Jurusan: Agroteknologi
Pengalaman: Ikut penanaman pohon sekali di kampus dan suka kegiatan alam.`,
    sampleCvStrong: `NAMA: Fajar Nugroho
IPB University · S1 Agroteknologi Semester 2 · IPK 3.34/4.00

PROFIL GREEN INITIATIVE
Mahasiswa S1 bidang pertanian berkelanjutan dengan aksi langsung pengelolaan sampah organik desa dan edukasi lingkungan komunitas.

AKSI LINGKUNGAN & PENGABDIAN
Penggerak Program Kompos Organik — BEM Fakultas Pertanian (2026)
- Melatih 15 keluarga desa lingkar kampus mengolah limbah organik dapur menjadi pupuk kompos, menekan timbulan sampah rumah tangga sebesar 35%.
- Mengoordinasikan aksi penanaman 250 bibit tanaman produktif di area resapan air bersama 40 relawan mahasiswa.

Relawan Edukasi Lingkungan Taman Baca (2025 - Sekarang)
- Menyisipkan modul pilah sampah dan kebun mini pada sesi belajar 25 anak desa setiap pekan.

PRESTASI
- Finalis Lomba Esai Pertanian Berkelanjutan Tingkat Fakultas (2026)`,
    sampleMotletWeak: `Saya mencintai alam dan ingin menjaga bumi tetap hijau. Karena itu saya mendaftar Beasiswa Pertamina Sobat Bumi agar bisa ikut menanam pohon dan dibantu biaya kuliah.`,
    sampleMotletStrong: `Kepada Tim Seleksi Beasiswa Pertamina Sobat Bumi,

Krisis iklim dan penumpukan sampah organik di tingkat rumah tangga bukan isu jauh—ia terjadi tepat di desa lingkar kampus tempat saya belajar setiap hari. Berbekal ilmu Agroteknologi, saya bersama tim pengabdian fakultas melatih 15 keluarga mengelola limbah organik menjadi kompos siap pakai sekaligus menanam 250 bibit pohon produktif di kawasan resapan air, yang berhasil memangkas timbulan sampah organik warga hingga 35%.

Pengalaman lapangan itu meyakinkan saya bahwa keberlanjutan lingkungan hanya bertahan bila digerakkan bersama warga dengan manfaat ekonomi nyata. Semangat inilah yang membuat saya melihat Beasiswa Pertamina Sobat Bumi dan program Aksi Sobat Bumi sebagai mitra tumbuh yang paling tepat.

Jika diberi amanah sebagai Sobat Bumi, saya berencana mereplikasi sistem bank kompos dan kebun pangan rendah karbon ke tiga dusun mitra baru serta mengedukasi generasi muda tentang gaya hidup hijau yang aplikatif. Bersama Pertamina Foundation, saya siap mengambil peran nyata sebagai Green Leader bagi masyarakat.`,
  },
  {
    id: 'paragon-scholarship',
    slug: 'paragon-scholarship',
    name: 'Paragon Scholarship Program',
    provider: 'ParagonCorp',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa Inovasi & Pemberdayaan',
    image: '/images/scholarships/paragon-scholarship.svg',
    deadline: '2027-01-25',
    sourceUrl: 'https://paragon-innovation.com',
    about:
      'Program beasiswa korporasi dari ParagonCorp yang menggabungkan dukungan dana pendidikan, pendanaan proyek inovasi sosial, serta mentorship profesional industri bagi mahasiswa S1 Indonesia.',
    benefitShort: 'Dana pendidikan & pengembangan + dana proyek inovasi + mentorship',
    benefits: [
      'Bantuan dana pendidikan dan pengembangan diri per semester',
      'Pendanaan khusus untuk proyek inovasi berdampak sosial di kampus/komunitas',
      'Program mentorship dan pelatihan kepemimpinan langsung dari pemimpin ParagonCorp',
      'Peluang magang dan jalur karier eksklusif di ekosistem Paragon',
    ],
    benefitCategories: ['UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Inovasi yang memberi kebermanfaatan',
      'Kepemimpinan kolaboratif & kerendahan hati',
      'Ketangguhan dalam memecahkan masalah nyata',
      'Dampak sosial terukur (grant project)',
    ],
    requirements: {
      minGpa: 3.2,
      allowedSemesters: [3, 4, 5],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Tidak wajib',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'RISET_PRESTASI',
    },
    mandatoryChecklist: [
      { id: 'psp-1', label: 'Transkrip IPK terakhir (minimal 3.20 untuk jalur Inovasi / 3.00 Pemberdayaan)', category: 'ADMINISTRASI', detail: 'Mahasiswa aktif S1 semester 3–5.' },
      { id: 'psp-2', label: 'Proposal ringkas ide proyek kebermanfaatan sosial/inovasi', category: 'ADMINISTRASI', detail: 'Tunjukkan masalah spesifik, solusi inovatif, dan target penerima manfaat.' },
      { id: 'psp-3', label: 'CV terbaru & bukti pencapaian proyek/organisasi', category: 'ADMINISTRASI', detail: 'Highlight inisiatif yang pernah dibangun dari nol.' },
      { id: 'psp-4', label: 'Dokumen status tidak menerima beasiswa ikatan dinas lain', category: 'ADMINISTRASI', detail: 'Surat pernyataan bermeterai.' },
    ],
    sampleCvWeak: `NAMA: Raka Pratama
Teknik Informatika ITS
IPK: 3.78
Kegiatan: Ikut lomba dan riset di laboratorium kampus.
Keahlian: Python, Web Development.`,
    sampleCvStrong: `NAMA: Raka Pratama
Institut Teknologi Sepuluh Nopember · S1 Teknik Informatika Semester 5 · IPK 3.78/4.00

PROFIL INOVASI & KEBERMANFAATAN
Mahasiswa S1 STEM yang berfokus menerjemahkan kecerdasan buatan menjadi solusi praktis bagi UMKM dan petani desa secara kolaboratif.

PROYEK INOVASI BERDAMPAK
Asisten Peneliti — Sistem Deteksi Dini Kekeringan Lahan Pertanian (2025 - Sekarang)
- Mengembangkan prototipe pemantauan kelembapan lahan berbasis machine learning (akurasi 89%) untuk 2 desa binaan Jawa Timur.
- Bekerja lintas disiplin bersama mahasiswa pertanian dan kelompok tani lokal untuk memastikan antarmuka mudah digunakan.

Relawan Pelatihan Literasi Digital UMKM (2025)
- Mendampingi 18 pelaku UMKM kuliner sekitar kampus menerapkan katalog digital dan analitik pesanan sederhana, menaikkan omzet rata-rata 24%.

PRESTASI & KEPEMIMPINAN
- Juara 2 GEMASTIK Nasional Divisi Data Mining (2026)
- Staf Riset HMTI — Mengelola kelas riset mingguan untuk 45 mahasiswa baru.`,
    sampleMotletWeak: `Saya ingin mendaftar Paragon Scholarship karena perusahaannya sangat inovatif dan saya ingin mendapatkan dana bantuan kuliah serta peluang magang di Paragon.`,
    sampleMotletStrong: `Kepada Tim Seleksi Paragon Scholarship Program,

Bagi saya, inovasi teknologi kehilangan rohnya jika berhenti di jurnal akademik tanpa menyentuh masalah manusia sehari-hari. Keyakinan itu lahir saat saya bersama rekan lintas jurusan membangun sistem deteksi dini kekeringan lahan berbasis machine learning untuk desa binaan—di mana keberhasilan proyek tidak hanya ditentukan oleh akurasi model 89%, melainkan oleh seberapa rendah hati kami mendengar kebutuhan petani di lapangan.

Nilai kebermanfaatan dan inovasi kolaboratif itulah yang membuat saya terpanggil mendaftar Paragon Scholarship Program. Di luar riset, keterlibatan saya mendampingi 18 UMKM sekitar kampus mendigitalisasi pencatatan pesanan hingga meningkatkan omzet 24% membuktikan bahwa solusi sederhana yang tepat sasaran dapat langsung mengubah kualitas hidup masyarakat.

Melalui dukungan dana proyek inovasi dan mentorship para praktisi ParagonCorp, saya ingin menyempurnakan aplikasi pendampingan panen dan pemasaran UMKM desa agar dapat dipakai secara mandiri oleh komunitas lokal. Saya siap belajar, berkolaborasi, dan bertumbuh membawa dampak berkelanjutan bersama keluarga besar Paragon.`,
  },
  {
    id: 'bsi-scholarship',
    slug: 'bsi-scholarship',
    name: 'BSI Scholarship (Inspirasi & Prestasi)',
    provider: 'BSI Maslahat & Bank Syariah Indonesia',
    scope: 'DALAM_NEGERI',
    programType: 'Beasiswa UKT & Pembinaan Ekonomi Inklusif',
    image: '/images/scholarships/bsi-scholarship.svg',
    deadline: '2027-01-12',
    sourceUrl: 'https://bsischolarship.id',
    about:
      'Program beasiswa strategis dari Bank Syariah Indonesia bersama BSI Maslahat bagi mahasiswa S1 melalui jalur Inspirasi (dukungan finansial) dan jalur Prestasi untuk melahirkan pemimpin masa depan di bidang ekonomi inklusif dan syariah.',
    benefitShort: 'Bantuan UKT + uang saku + pembinaan kepemimpinan & peluang magang',
    benefits: [
      'Bantuan biaya UKT per semester dan uang saku bulanan',
      'Pembinaan kepemimpinan berkarakter dan literasi ekonomi syariah inklusif',
      'Program proyek sosial masyarakat dan pelatihan kesiapan kerja',
      'Kesempatan magang di ekosistem Bank Syariah Indonesia',
    ],
    benefitCategories: ['UKT', 'UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Kepemimpinan berintegritas & berakhlak',
      'Pemberdayaan ekonomi inklusif & umat',
      'Prestasi akademik konsisten',
      'Kontribusi nyata pada masyarakat sekitar',
    ],
    requirements: {
      minGpa: 3.0,
      allowedSemesters: [3, 4, 5],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: false,
        label: 'Tidak wajib (nilai tambah untuk jalur Prestasi)',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'SEIMBANG',
    },
    mandatoryChecklist: [
      { id: 'bsi-1', label: 'Transkrip IPK ≥ 3.00 (Inspirasi) atau ≥ 3.25 (Prestasi)', category: 'ADMINISTRASI', detail: 'Mahasiswa aktif semester 3–5 kampus mitra.' },
      { id: 'bsi-2', label: 'Dokumen penghasilan orang tua / SKTM (khusus jalur Inspirasi)', category: 'ADMINISTRASI', detail: 'Menjelaskan profil kebutuhan ekonomi keluarga.' },
      { id: 'bsi-3', label: 'Sertifikat keaktifan organisasi / prestasi / pengabdian sosial', category: 'ADMINISTRASI', detail: 'Lampirkan kegiatan yang menunjukkan integritas dan dampak sosial.' },
      { id: 'bsi-4', label: 'Esai kontribusi kepemimpinan dan pemberdayaan ekonomi masyarakat', category: 'ADMINISTRASI', detail: 'Tautkan jurusan kuliah dengan manfaat bagi masyarakat.' },
    ],
    sampleCvWeak: `NAMA: Mahasiswa S1
Universitas Mitra · Semester 4
IPK: 3.50
Pengalaman: Ikut kegiatan organisasi kampus dan kepanitiaan.`,
    sampleCvStrong: `NAMA: Nadira Putri
Universitas Gadjah Mada · S1 Hubungan Internasional Semester 4 · IPK 3.56/4.00

PROFIL KEPEMIMPINAN & DAMPAK
Mahasiswa S1 yang berkomitmen pada kepemimpinan berintegritas, penguatan kapasitas generasi muda, dan pemberdayaan ekonomi komunitas inklusif.

PENGALAMAN KEPEMIMPINAN & SOSIAL
Ketua Himpunan Mahasiswa KOMAHI (2025 - Sekarang)
- Memimpin 68 pengurus menjalankan program kerja transparan dan menginisiasi forum nasional 400 peserta.

Koordinator Program — Komunitas Relawan Literasi Yogyakarta (2025 - Sekarang)
- Menggerakkan 30 relawan mengajar literasi dan pendampingan dasar bagi 120 siswa dan 15 keluarga binaan di 3 desa.

PRESTASI
- Best Delegate Model United Nations Nasional (2026)`,
    sampleMotletWeak: `Saya ingin mendaftar BSI Scholarship agar kuliah saya dibantu biaya UKT dan mendapat pelatihan kepemimpinan dari BSI.`,
    sampleMotletStrong: `Kepada Tim Seleksi BSI Scholarship,

Kepemimpinan yang sejati diukur dari seberapa luas manfaat yang kita hadirkan bagi masyarakat di sekitar kita. Selama mengoordinasikan 30 relawan di tiga desa binaan dan memimpin 68 pengurus himpunan mahasiswa, saya belajar menjaga amanah, merawat kolaborasi lintas latar belakang, dan mendorong kemandirian komunitas melalui pendidikan.

Saya mendaftar BSI Scholarship karena melihat keselarasan kuat antara nilai kepemimpinan berintegritas dan visi pemberdayaan ekonomi inklusif yang diusung Bank Syariah Indonesia bersama BSI Maslahat. Dengan dukungan UKT serta program pembinaan terstruktur, saya ingin menginisiasi program pendampingan literasi keuangan etis dan pemasaran bagi pelaku usaha mikro di lingkungan desa binaan kami.

Berbekal disiplin akademik (IPK 3.56) dan rekam jejak aksi nyata, saya siap mengemban amanah sebagai penerima BSI Scholarship.`,
  },
  {
    id: 'iisma',
    slug: 'iisma-undergraduate',
    name: 'IISMA (Undergraduate)',
    provider: 'Kemendiktisaintek RI',
    scope: 'LUAR_NEGERI',
    programType: 'Pertukaran S1 Luar Negeri (1 Semester)',
    image: '/images/scholarships/iisma.svg',
    deadline: '2027-02-10',
    sourceUrl: 'https://iisma.kemdikbud.go.id',
    about:
      'Program mobilitas internasional unggulan pemerintah Indonesia yang mendanai penuh mahasiswa S1 aktif untuk menempuh studi lintas disiplin selama satu semester di universitas top dunia mitra IISMA.',
    benefitShort: 'Kuliah 1 semester di kampus top dunia + tiket PP + biaya hidup penuh',
    benefits: [
      'Biaya pendaftaran dan tuition fee penuh di universitas top luar negeri (1 semester)',
      'Tunjangan biaya hidup bulanan (settlement & living allowance) dan asuransi kesehatan',
      'Tiket pesawat pulang-pergi internasional dan pengurusan visa',
      'Konversi hingga 20 SKS dan pengakuan jejaring global IISMA Alumni',
    ],
    benefitCategories: ['PERTUKARAN', 'UANG_SAKU', 'UKT'],
    coreValues: [
      'Diplomasi budaya Indonesia di kancah global',
      'Eksplorasi akademik lintas disiplin ilmu',
      'Adaptabilitas dan kepemimpinan lintas budaya',
      'Rencana kontribusi nyata sekembalinya ke tanah air',
    ],
    requirements: {
      minGpa: 3.0,
      allowedSemesters: [4, 5, 6, 7],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: true,
        minIelts: 6.0,
        minToeflIbt: 78,
        minDuolingo: 100,
        label: 'Wajib IELTS ≥ 6.0 / TOEFL iBT ≥ 78 / Duolingo ≥ 100',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'RISET_PRESTASI',
    },
    mandatoryChecklist: [
      { id: 'iisma-1', label: 'Sertifikat Bahasa Inggris resmi (IELTS ≥ 6.0 / TOEFL iBT ≥ 78 / DET ≥ 100)', category: 'ADMINISTRASI', detail: 'TOEFL ITP tidak diterima untuk jalur S1 reguler IISMA.' },
      { id: 'iisma-2', label: 'Transkrip akademik bahasa Inggris (IPK ≥ 3.00)', category: 'ADMINISTRASI', detail: 'Disahkan oleh bagian akademik / kantor internasional kampus.' },
      { id: 'iisma-3', label: 'Surat rekomendasi resmi dari Wakil Rektor Bidang Akademik / KUI kampus', category: 'ADMINISTRASI', detail: 'Ajukan minimal 3 minggu sebelum penutupan portal.' },
      { id: 'iisma-4', label: '4 Esai IISMA dalam Bahasa Inggris (akademik, pencapaian, adaptasi, rencana kontribusi)', category: 'ADMINISTRASI', detail: 'Tunjukkan keterkaitan lintas disiplin dan misi diplomasi budaya.' },
    ],
    sampleCvWeak: `RAKA PRATAMA
Surabaya, Indonesia | raka.pratama@student.its.ac.id

EDUCATION
Institut Teknologi Sepuluh Nopember (ITS) — Informatics Engineering | 2024 – Present
- Current GPA: 3.78 / 4.00

EXPERIENCE
Member — Informatics Student Association | 2025 – Present
- Helped organize campus activities and attended weekly student meetings.
Research Assistant — Campus Computer Lab | 2025 – Present
- Assisted lecturers with data collection and coding tasks for a machine learning project.

SKILLS
- Python, English, Microsoft Office, Teamwork`,
    sampleCvStrong: `RAKA PRATAMA
Surabaya, Indonesia | raka.pratama@student.its.ac.id | +62 812-3456-7890 | linkedin.com/in/rakapratama

PROFILE SUMMARY
Informatics Engineering undergraduate (Semester 5) combining applied machine learning research with community digital literacy, committed to interdisciplinary study and cultural diplomacy through IISMA.

EDUCATION
Institut Teknologi Sepuluh Nopember (ITS) — B.Sc. in Informatics Engineering | 2024 – Present
- Cumulative GPA: 3.78 / 4.00 · IELTS Academic: 6.5 (All bands ≥ 6.0)
- Relevant Coursework: Machine Learning, Data Mining, Software Engineering, Research Methodology

RESEARCH & INTERDISCIPLINARY IMPACT
Undergraduate Research Assistant — Computational Intelligence Lab | 2025 – Present
- Engineered a machine learning drought early-warning prototype (89% accuracy) using 120,000+ soil and satellite records for 2 partner farming villages in East Java.
- Collaborated across agricultural engineering students and local farmer cooperatives to translate technical insights into accessible field guidance.

LEADERSHIP & COMMUNITY ENGAGEMENT
Research Division Staff — Informatics Student Association (HMTI) | 2025 – Present
- Designed and led weekly peer research bootcamps for 45 freshmen, resulting in 6 national scientific paper submissions.
Digital Literacy Volunteer — Local MSME Empowerment | 2025 – 2026
- Mentored 18 culinary micro-businesses around campus in digital order tracking, raising average monthly revenue by 24%.

HONORS & AWARDS
- 2nd Place, National GEMASTIK Data Mining Competition (2026)
- Best Paper Award, National Informatics Symposium (2025)

SKILLS & CERTIFICATIONS
- Technical: Python, SQL, PyTorch, Data Analysis, Next.js, TypeScript
- Languages: Indonesian (Native), English (IELTS 6.5)`,
    sampleMotletWeak: `I want to join IISMA because I want to study abroad in Europe and experience living in another country. I have a good GPA of 3.78 and IELTS 6.5 so I think I can follow the classes there and make international friends.`,
    sampleMotletStrong: `Bridging Applied AI, Sustainability, and Cultural Diplomacy through IISMA

Developing a machine learning drought early-warning model for rural farmers in East Java taught me that solving real-world problems demands more than strong algorithms—it requires understanding human systems, public policy, and cross-cultural collaboration. Although my home major is Informatics Engineering (GPA 3.78, IELTS 6.5), my research work revealed how vital interdisciplinary perspectives in environmental policy and design thinking are to making technology truly inclusive.

Through IISMA, I aim to take interdisciplinary courses in Sustainable Innovation, Technology Ethics, and Global Development at my host university. Experiencing how European academic communities integrate engineering with civic sustainability will directly enrich the open-source agricultural platform I am building for Indonesian farming communities upon my return.

Beyond the classroom, I am committed to serving as an active cultural ambassador of Indonesia. Having mentored 45 freshmen in research workshops and 18 local micro-entrepreneurs in East Java, I plan to initiate a collaborative Indonesian Culinary & Digital Heritage Showcase on campus—sparking meaningful dialogue between Indonesian cultural heritage and global student peers. IISMA is the catalyst that will turn my technical foundation into globally informed, locally grounded impact.`,
  },
  {
    id: 'global-ugrad',
    slug: 'global-ugrad',
    name: 'Global UGRAD Exchange Program',
    provider: 'U.S. Department of State (AMINEF)',
    scope: 'LUAR_NEGERI',
    programType: 'Pertukaran S1 Amerika Serikat (1 Semester)',
    image: '/images/scholarships/global-ugrad.svg',
    deadline: '2026-12-18',
    sourceUrl: 'https://www.aminef.or.id',
    about:
      'Program pertukaran mahasiswa S1 non-gelar selama satu semester di universitas Amerika Serikat yang didanai penuh pemerintah AS dan dikelola oleh AMINEF di Indonesia, menekankan kepemimpinan sipil dan pengabdian masyarakat.',
    benefitShort: 'Kuliah 1 semester di universitas AS + tiket PP + asrama & biaya hidup penuh',
    benefits: [
      'Biaya kuliah penuh 1 semester non-gelar di universitas mitra di Amerika Serikat',
      'Akomodasi asrama kampus, makan, dan tunjangan bulanan penuh',
      'Tiket pesawat internasional pulang-pergi dan asuransi kesehatan menyeluruh',
      'Pengalaman pengabdian masyarakat (20 jam community service) dan seminar kepemimpinan di Washington D.C.',
    ],
    benefitCategories: ['PERTUKARAN', 'UANG_SAKU', 'UKT'],
    coreValues: [
      'Kepemimpinan sipil & pengabdian masyarakat',
      'Pertukaran budaya AS–Indonesia yang saling memahami',
      'Komitmen akademik dan keterbukaan lintas perspektif',
      'Kontribusi kembali ke kampus & komunitas lokal',
    ],
    requirements: {
      minGpa: 3.0,
      allowedSemesters: [2, 3, 4, 5],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: true,
        minToeflItp: 500,
        minToeflIbt: 61,
        minIelts: 5.5,
        label: 'Kemampuan Bahasa Inggris baik (setara TOEFL ITP ≥ 500 / IELTS ≥ 5.5)',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'KEPEMIMPINAN',
    },
    mandatoryChecklist: [
      { id: 'gu-1', label: 'Transkrip nilai bahasa Inggris terbaru (IPK ≥ 3.00)', category: 'ADMINISTRASI', detail: 'Mahasiswa S1 aktif dengan minimal 1 semester tersisa setelah pulang.' },
      { id: 'gu-2', label: '2 Surat Rekomendasi (1 dosen akademik + 1 pembina organisasi/komunitas)', category: 'ADMINISTRASI', detail: 'Menyoroti karakter kepemimpinan dan pengabdian masyarakat.' },
      { id: 'gu-3', label: 'Personal Statement Bahasa Inggris (400–600 kata)', category: 'ADMINISTRASI', detail: 'Jelaskan rekam jejak kepemimpinan dan tujuan pertukaran budaya.' },
      { id: 'gu-4', label: 'Salinan paspor / identitas & bukti skor Bahasa Inggris', category: 'ADMINISTRASI', detail: 'Kandidat terpilih akan mengikuti tes TOEFL iBT resmi yang difasilitasi program.' },
    ],
    sampleCvWeak: `NAME: Nadira Putri
International Relations Student, Semester 4
GPA: 3.56, TOEFL 560
Activities: Student union and volunteering.`,
    sampleCvStrong: `NADIRA PUTRI
B.A. in International Relations · Universitas Gadjah Mada (Semester 4)
GPA: 3.56 / 4.00 · TOEFL ITP: 560

CIVIC LEADERSHIP & COMMUNITY SERVICE
President — International Relations Student Association (KOMAHI UGM) (2025 - Present)
- Lead 68 student officers across 7 divisions, launching 12 civic and academic dialogues with 38% higher campus participation.
- Chaired the National ASEAN Youth Diplomacy Forum uniting 400 delegates from 18 Indonesian universities.

Program Coordinator — Yogyakarta Youth Literacy Volunteers (2025 - Present)
- Mobilized 30 student volunteers to deliver weekend English & civic literacy workshops across 3 rural villages reaching 120 youth.
- Raised student assessment scores by 29% over one semester through community-led curriculum design.

HONORS
- Best Delegate, National Model United Nations (2026)`,
    sampleMotletWeak: `I want to join Global UGRAD because America has great universities and I want to improve my English while learning about American culture.`,
    sampleMotletStrong: `Leadership Through Dialogue: Bringing Indonesian Civic Energy to Global UGRAD

Standing in a rural village classroom outside Yogyakarta alongside 30 fellow student volunteers, I realized that diplomacy does not begin in conference halls—it begins when young citizens listen across differences and serve together. Over the past year, leading 68 peers in our International Relations Student Association while coordinating literacy workshops for 120 village youth has shaped my commitment to grassroots civic leadership.

The Global UGRAD program aligns directly with my mission to deepen participatory community leadership while bridging mutual understanding between Indonesia and the United States. Beyond taking U.S. Studies and public leadership electives, I look forward to completing Global UGRAD's 20-hour community service commitment—sharing Indonesian collaborative traditions (gotong royong) on campus while learning how American campus civic centers sustain long-term local impact.

Upon returning to Universitas Gadjah Mada, I plan to adapt these civic engagement frameworks to expand our literacy volunteer network into an inter-faculty community hub. With strong academic standing (GPA 3.56, TOEFL 560) and proven community initiative, I am ready to represent Indonesia with warmth, curiosity, and purpose.`,
  },
  {
    id: 'yseali-academic',
    slug: 'yseali-academic-fellows',
    name: 'YSEALI Academic Fellows',
    provider: 'U.S. Mission to ASEAN',
    scope: 'LUAR_NEGERI',
    programType: 'Program Akademik Intensif 5 Minggu di AS',
    image: '/images/scholarships/yseali-academic.svg',
    deadline: '2027-03-28',
    sourceUrl: 'https://id.usembassy.gov',
    about:
      'Program fellowship kepemimpinan akademik intensif selama 5 minggu di universitas Amerika Serikat bagi mahasiswa S1 dan pemimpin muda ASEAN di bidang Civic Engagement, Environmental Issues, atau Social Entrepreneurship.',
    benefitShort: 'Fully funded 5 minggu di AS + studi lapangan + jejaring pemimpin ASEAN',
    benefits: [
      'Pendanaan penuh 100%: tiket pesawat PP, akomodasi, konsumsi, dan tunjangan program',
      'Residency akademik 4 minggu di universitas AS + study tour 1 minggu',
      'Akses pendanaan hibah lanjutan (YSEALI Seeds for the Future)',
      'Keanggotaan jejaring pemimpin muda se-Asia Tenggara (YSEALI Network)',
    ],
    benefitCategories: ['PERTUKARAN', 'PELATIHAN'],
    coreValues: [
      'Kepemimpinan kawasan ASEAN',
      'Civic engagement, isu lingkungan, & kewirausahaan sosial',
      'Kolaborasi lintas negara Asia Tenggara',
      'Aksi lanjutan nyata pasca-fellowship',
    ],
    requirements: {
      minGpa: 2.8,
      allowedSemesters: [3, 4, 5, 6, 7],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: true,
        minToeflItp: 520,
        minIelts: 6.0,
        minToeflIbt: 72,
        label: 'Fasih berbahasa Inggris akademik & diskusi aktif',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'KEPEMIMPINAN',
    },
    mandatoryChecklist: [
      { id: 'ys-1', label: 'Keanggotaan resmi gratis di YSEALI Network sebelum mendaftar', category: 'ADMINISTRASI', detail: 'Daftar akun anggota di situs resmi YSEALI terlebih dahulu.' },
      { id: 'ys-2', label: 'Pemilihan 1 tema fokus (Civic Engagement / Environment / Social Entrepreneurship)', category: 'ADMINISTRASI', detail: 'Pastikan rekam jejak di CV & esai selaras dengan tema pilihan.' },
      { id: 'ys-3', label: 'Esai kepemimpinan & rencana proyek dampak kawasan ASEAN (Bahasa Inggris)', category: 'ADMINISTRASI', detail: 'Fokus pada pengalaman aksi nyata, bukan rencana abstrak.' },
      { id: 'ys-4', label: 'CV profesional 1–2 halaman & bukti keterlibatan komunitas', category: 'ADMINISTRASI', detail: 'Sertakan angka dampak dan kolaborasi lintas kelompok.' },
    ],
    sampleCvWeak: `NAME: Nadira Putri
Student of International Relations
Experience: Student leader and MUN participant.`,
    sampleCvStrong: `NADIRA PUTRI
Universitas Gadjah Mada · International Relations (Semester 4) · GPA 3.56 · TOEFL ITP 560

YSEALI THEME FOCUS: CIVIC ENGAGEMENT & YOUTH EMPOWERMENT

ASEAN & COMMUNITY LEADERSHIP
Chair — ASEAN Youth Diplomacy Forum, KOMAHI UGM (2026)
- Convened 400 university students from 18 institutions to co-design youth policy briefs on regional education access and climate resilience.
- Managed a cross-functional organizing team of 68 students with 100% milestone completion.

Program Coordinator — Yogyakarta Literacy Volunteers (2025 - Present)
- Built a grassroots network of 30 volunteers serving 120 rural students across 3 villages (+29% literacy gain).

RECOGNITION
- Best Delegate, National Model United Nations (2026)`,
    sampleMotletWeak: `I want to join YSEALI Academic Fellows because I want to visit the United States and meet friends from ASEAN countries to learn leadership.`,
    sampleMotletStrong: `Advancing Inclusive Youth Civic Engagement Across Indonesia and ASEAN

When 400 students from 18 universities gathered at the ASEAN Youth Diplomacy Forum I chaired earlier this year, one gap stood out: rural students rarely have access to the civic literacy spaces urban campuses take for granted. That realization directly connects my two core commitments—leading 68 student organizers on campus and mobilizing 30 volunteers to teach 120 rural youth across three villages in Yogyakarta.

Applying to the YSEALI Academic Fellows Civic Engagement track is a strategic next step to scale this grassroots model across regional boundaries. During the five-week residency in the United States, I want to study how community coalitions bridge urban-rural civic divides and collaborate closely with fellow ASEAN changemakers facing similar educational inequalities.

Upon returning home, I plan to launch an open-source Youth Civic Toolkit with my YSEALI peers and compete for YSEALI Seeds for the Future to expand our village literacy workshops across Central Java. With demonstrated leadership and deep community roots, I am ready to contribute meaningfully to the YSEALI network.`,
  },
  {
    id: 'temasek-learn',
    slug: 'temasek-foundation-learn',
    name: 'Temasek Foundation LEaRN',
    provider: 'Temasek Foundation (Singapura)',
    scope: 'LUAR_NEGERI',
    programType: 'Pertukaran S1 Singapura (1 Semester)',
    image: '/images/scholarships/temasek-learn.svg',
    deadline: '2027-02-28',
    sourceUrl: 'https://www.temasekfoundation.org.sg',
    about:
      'Program Leadership Enrichment and Regional Networking (LEaRN) dari Temasek Foundation yang mendanai mahasiswa S1 unggul Asia Tenggara untuk menjalani 1 semester pertukaran di universitas top Singapura (NUS/NTU/SMU) disertai proyek kepemimpinan.',
    benefitShort: 'Pertukaran 1 semester di NUS/NTU/SMU Singapura + tunjangan penuh',
    benefits: [
      'Pembebasan tuition fee 1 semester di universitas top Singapura (NUS, NTU, atau SMU)',
      'Tunjangan hidup dan akomodasi asrama di Singapura (SGD grant)',
      'Program pengayaan kepemimpinan regional Asia Tenggara & community project',
      'Jejaring alumni pemimpin muda Asia lintas universitas mitra',
    ],
    benefitCategories: ['PERTUKARAN', 'UANG_SAKU', 'PELATIHAN'],
    coreValues: [
      'Keunggulan akademik tinggi di tingkat regional Asia',
      'Kolaborasi pemuda Asia Tenggara',
      'Pengabdian masyarakat lintas batas',
      'Kepemimpinan inovatif dan beretika',
    ],
    requirements: {
      minGpa: 3.5,
      allowedSemesters: [3, 4, 5, 6],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: true,
        minIelts: 6.5,
        minToeflIbt: 85,
        label: 'Wajib IELTS ≥ 6.5 atau TOEFL iBT ≥ 85',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'RISET_PRESTASI',
    },
    mandatoryChecklist: [
      { id: 'tf-1', label: 'Transkrip akademik bahasa Inggris dengan IPK ≥ 3.50', category: 'ADMINISTRASI', detail: 'Wajib dari perguruan tinggi mitra nominasi di Indonesia.' },
      { id: 'tf-2', label: 'Sertifikat IELTS ≥ 6.5 atau TOEFL iBT ≥ 85', category: 'ADMINISTRASI', detail: 'Memenuhi standar kelas akademik NUS/NTU/SMU.' },
      { id: 'tf-3', label: 'Nominasi Kantor Urusan Internasional (KUI) universitas asal', category: 'ADMINISTRASI', detail: 'Seleksi internal kampus dilakukan lebih awal sebelum tenggat Singapura.' },
      { id: 'tf-4', label: 'Statement of Purpose & proposal pengabdian komunitas regional', category: 'ADMINISTRASI', detail: 'Soroti keunggulan akademik sekaligus semangat kolaborasi Asia.' },
    ],
    sampleCvWeak: `NAME: Raka Pratama
ITS Informatics · GPA 3.78 · IELTS 6.5
Interested in exchange to Singapore.`,
    sampleCvStrong: `RAKA PRATAMA
Institut Teknologi Sepuluh Nopember · S1 Informatics Engineering (Sem 5)
GPA: 3.78 / 4.00 · IELTS: 6.5

ACADEMIC EXCELLENCE & REGIONAL IMPACT
- 2nd Place National GEMASTIK Data Mining (2026) & Best Paper Award (2025).
- Research Assistant developing ML drought early-warning analytics (89% accuracy) for East Java farming communities.

COMMUNITY & COLLABORATIVE LEADERSHIP
- Mentored 45 freshmen in weekly technical research circles at Informatics Student Association.
- Trained 18 local MSME owners in digital operations (+24% monthly sales growth).`,
    sampleMotletWeak: `I want to apply for Temasek Foundation LEaRN because Singapore has the best universities in Asia and I want to improve my academic profile.`,
    sampleMotletStrong: `Advancing Ethical Data Innovation for Southeast Asian Resilience through Temasek LEaRN

Across Southeast Asia, coastal and agrarian communities face shared climate pressures that demand regional academic collaboration rather than isolated local fixes. At ITS, my research in applied machine learning for drought early warning (GPA 3.78, IELTS 6.5) and my volunteer work helping 18 Indonesian MSMEs adopt digital tools taught me that excellence in engineering must stay anchored in community resilience.

The Temasek Foundation LEaRN program uniquely combines rigorous academic exchange in Singapore with regional youth networking and community service. Spending one semester at a partner university in Singapore will allow me to deepen my study in AI governance and urban-rural sustainability while partnering with peers from across ASEAN on a joint community enrichment initiative.

I am eager to contribute my Indonesian research perspective, collaborative mentoring experience, and strong academic discipline to the Temasek LEaRN community—building bridges that continue long after the exchange semester concludes.`,
  },
  {
    id: 'gks-exchange',
    slug: 'gks-undergraduate-exchange',
    name: 'GKS Undergraduate Exchange',
    provider: 'NIIED Pemerintah Korea Selatan',
    scope: 'LUAR_NEGERI',
    programType: 'Pertukaran S1 Korea Selatan (1–2 Semester)',
    image: '/images/scholarships/gks-korea.svg',
    deadline: '2027-04-25',
    sourceUrl: 'https://www.studyinkorea.go.kr',
    about:
      'Program dukungan pemerintah Korea Selatan (NIIED) bagi mahasiswa S1 berprestasi dari kampus mitra yang mengikuti pertukaran akademik 1–2 semester di universitas Korea Selatan dengan fokus inovasi teknologi dan pertukaran budaya.',
    benefitShort: 'Tunjangan bulanan KRW + tiket pesawat PP + asuransi di kampus Korea',
    benefits: [
      'Tunjangan hidup bulanan pemerintah Korea Selatan (settlement & monthly stipend)',
      'Tiket pesawat pulang-pergi Indonesia–Korea Selatan',
      'Asuransi kesehatan internasional penuh selama masa pertukaran',
      'Pengalaman kuliah inovasi teknologi & pertukaran budaya Korea–Indonesia',
    ],
    benefitCategories: ['PERTUKARAN', 'UANG_SAKU'],
    coreValues: [
      'Inovasi akademik dan teknologi lintas negara',
      'Saling pengertian budaya Korea–Indonesia',
      'Kemandirian dan prestasi akademik unggul',
      'Rencana studi terstruktur dan jelas',
    ],
    requirements: {
      minGpa: 3.2,
      allowedSemesters: [2, 3, 4, 5, 6],
      allowedClusters: 'SEMUA',
      englishRequirement: {
        required: true,
        minToeflItp: 530,
        minToeflIbt: 72,
        minIelts: 6.0,
        label: 'Wajib bukti kemampuan Bahasa Inggris (IELTS ≥ 6.0 / TOEFL) atau TOPIK',
      },
      financialNeedRequired: 'TERBUKA_UMUM',
      portfolioFocus: 'RISET_PRESTASI',
    },
    mandatoryChecklist: [
      { id: 'gks-1', label: 'Nominasi resmi pertukaran dari universitas asal & LoA kampus mitra Korea', category: 'ADMINISTRASI', detail: 'Pastikan kampus asal memiliki perjanjian MoU dengan universitas Korea tujuan.' },
      { id: 'gks-2', label: 'Transkrip akademik bahasa Inggris (IPK ≥ 3.20 / Top 20%)', category: 'ADMINISTRASI', detail: 'Sertakan konversi skala 4.00 atau persentase.' },
      { id: 'gks-3', label: 'Study Plan & Personal Statement (Bahasa Inggris / Korea)', category: 'ADMINISTRASI', detail: 'Sebutkan mata kuliah spesifik di kampus tujuan dan keterkaitannya dengan riset.' },
      { id: 'gks-4', label: 'Sertifikat Bahasa Inggris (IELTS/TOEFL) atau TOPIK', category: 'ADMINISTRASI', detail: 'Menjamin kesiapan mengikuti perkuliahan di Korea Selatan.' },
    ],
    sampleCvWeak: `NAME: Raka Pratama
Student at ITS Surabaya.
GPA: 3.78. Want to study in South Korea.`,
    sampleCvStrong: `RAKA PRATAMA
Institut Teknologi Sepuluh Nopember · S1 Informatics Engineering (Semester 5)
GPA: 3.78 / 4.00 · IELTS: 6.5

ACADEMIC & TECHNOLOGY RESEARCH
- Research Assistant, Computational Intelligence Lab: ML agricultural monitoring model (89% accuracy, 120k+ records).
- 2nd Place GEMASTIK National Data Mining (2026) & Best Paper Award (2025).

CROSS-CULTURAL & PEER MENTORING
- Led weekly research mentoring for 45 freshman students in HMTI.
- Supported 18 local micro-enterprises in digital adoption (+24% sales).`,
    sampleMotletWeak: `I really like South Korean culture and technology so I want to apply for GKS Exchange to study in Seoul for one semester.`,
    sampleMotletStrong: `Study Plan & Statement of Purpose — GKS Undergraduate Exchange

South Korea's rapid transformation into a global leader in smart agriculture and applied artificial intelligence aligns directly with my undergraduate research trajectory in Indonesia. As a fifth-semester Informatics Engineering student (GPA 3.78, IELTS 6.5) who built a machine learning drought detection prototype for East Java farmers, I aim to bridge Korean smart-systems engineering with Indonesia's agricultural resilience needs.

During my exchange semester under the GKS Undergraduate Exchange program, I plan to enroll in courses on Applied Deep Learning, Smart Sensor Systems, and Korean Society & Innovation. Combining rigorous laboratory coursework with hands-on collaboration among Korean and international students will directly strengthen my upcoming undergraduate thesis.

Beyond academics, I look forward to fostering genuine Indonesia–Korea cultural exchange on campus through student research forums and cultural workshops, returning home as a dedicated ambassador of bilateral academic collaboration.`,
  },
];

export function getScholarshipBySlug(slug: string): Scholarship | undefined {
  return SCHOLARSHIPS.find((s) => s.slug === slug);
}

export function getScholarshipById(id: string): Scholarship | undefined {
  return SCHOLARSHIPS.find((s) => s.id === id);
}
