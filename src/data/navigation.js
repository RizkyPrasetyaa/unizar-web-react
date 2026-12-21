// Navigasi utama — diambil dari mockup v9
// Dipakai di Header (desktop) + MobileDrawer + Footer

export const NAV_LEFT = [
  {
    key: 'profil',
    label: 'Profil',
    labelEn: 'Profile',
    to: '/profil',
    mega: {
      intro: 'Mengenal UNIZAR',
      links: [
        { title: 'Tentang UNIZAR', to: '/profil#tentang' },
        { title: 'Sejarah', to: '/profil#sejarah' },
        { title: 'Pimpinan & Struktur', to: '/profil#struktur' },
        { title: 'UNIZAR dalam Angka', to: '/profil#angka' },
        { title: 'UNIZAR untuk SDGs', to: '/profil/sdgs' },
      ],
      feat: { caption: 'Foto: Kampus UNIZAR', to: '/profil#tentang' },
    },
  },
  {
    key: 'fakultas',
    label: 'Fakultas',
    labelEn: 'Faculties',
    to: '/fakultas',
    mega: {
      intro: 'Tujuh fakultas, dua belas program studi',
      links: [
        { title: 'Kedokteran', to: '/fakultas/kedokteran' },
        { title: 'Teknik', to: '/fakultas#ft' },
        { title: 'Hukum', to: '/fakultas#fh' },
        { title: 'Ekonomi & Bisnis', to: '/fakultas#feb' },
        { title: 'Pertanian', to: '/fakultas#fp' },
        { title: 'MIPA', to: '/fakultas#fmipa' },
        { title: 'Agama Islam', to: '/fakultas#fai' },
      ],
      feat: { caption: 'Foto: Fakultas UNIZAR', to: '/fakultas' },
    },
  },
  {
    key: 'direktori',
    label: 'Direktori',
    labelEn: 'Directory',
    to: '/direktori',
    mega: {
      intro: 'Orang, unit, dan dokumen',
      links: [
        { title: 'Unit kerja', to: '/direktori#unit' },
        { title: 'Dosen & Tendik', to: '/direktori#dosen' },
        { title: 'Pusdatin', to: '/pusdatin' },
        { title: 'Kontak & Peta', to: '/direktori#kontak' },
      ],
      feat: { caption: 'Foto: Unit Kerja UNIZAR', to: '/direktori' },
    },
  },
  {
    key: 'tata-kelola',
    label: 'Tata Kelola',
    labelEn: 'Governance',
    to: '/tata-kelola',
    mega: {
      intro: 'Transparansi & akuntabilitas',
      links: [
        { title: 'Laporan publik', to: '/tata-kelola#laporan' },
        { title: 'Integritas', to: '/tata-kelola#integritas' },
        { title: 'Manajemen risiko', to: '/tata-kelola#risiko' },
        { title: 'PPID', to: '/tata-kelola#ppid' },
      ],
      feat: { caption: 'Foto: Fasilitas UNIZAR', to: '/tata-kelola' },
    },
  },
]

export const NAV_RIGHT = [
  {
    key: 'pendidikan',
    label: 'Pendidikan',
    labelEn: 'Education',
    to: '/pendidikan',
    mega: {
      intro: 'Belajar di UNIZAR',
      links: [
        { title: 'Penerimaan mahasiswa baru', to: '/pendidikan#penerimaan' },
        { title: 'Kurikulum & pembelajaran', to: '/pendidikan#kurikulum' },
        { title: 'Kalender akademik', to: '/pendidikan#kalender' },
        { title: 'Akademik & kemahasiswaan', to: '/pendidikan#akademik' },
      ],
      feat: { caption: 'Foto: Fasilitas UNIZAR', to: '/pendidikan' },
    },
  },
  {
    key: 'penelitian',
    label: 'Penelitian',
    labelEn: 'Research',
    to: '/penelitian',
    mega: {
      intro: 'Riset & inovasi',
      links: [
        { title: 'Grafik penelitian', to: '/penelitian#penelitian--grafik' },
        { title: 'Riset unggulan', to: '/penelitian#unggulan' },
        { title: 'Publikasi & inovasi', to: '/publikasi-inovasi' },
        { title: 'Etik penelitian', to: '/penelitian#etik' },
      ],
      feat: { caption: 'Foto: Penelitian UNIZAR', to: '/penelitian' },
    },
  },
  {
    key: 'pengabdian',
    label: 'Pengabdian',
    labelEn: 'Community Service',
    to: '/pengabdian',
    mega: {
      intro: 'Mengabdi pada masyarakat',
      links: [
        { title: 'Grafik pengabdian', to: '/pengabdian#pengabdian--grafik' },
        { title: 'Program unggulan', to: '/pengabdian#program' },
        { title: 'Kolaborasi pakar', to: '/pengabdian#kolaborasi' },
        { title: 'Cerita dampak', to: '/pengabdian#dampak' },
      ],
      feat: { caption: 'Foto: Pengabdian UNIZAR', to: '/pengabdian' },
    },
  },
  {
    key: 'penjaminan-mutu',
    label: 'Penjaminan Mutu',
    labelEn: 'Quality Assurance',
    to: '/penjaminan-mutu',
    mega: {
      intro: 'Siklus mutu sepanjang tahun',
      links: [
        { title: 'Siklus PPEPP', to: '/penjaminan-mutu#ppepp' },
        { title: 'SPMI & AMI', to: '/penjaminan-mutu#spmi' },
        { title: 'Akreditasi', to: '/penjaminan-mutu#akreditasi' },
        { title: 'Peta Bukti BAN-PT', to: '/peta-bukti' },
      ],
      feat: { caption: 'Foto: Kegiatan UNIZAR', to: '/penjaminan-mutu' },
    },
  },
]

export const ALL_MENUS = [...NAV_LEFT, ...NAV_RIGHT]

export const RAIL_LINKS = [
  { to: '/masuk', label: 'Masuk', labelEn: 'Sign in', variant: 'login' },
  { to: '/layanan', label: 'Layanan', labelEn: 'Services' },
  { to: '/kerjasama', label: 'Kerjasama & Internasional', labelEn: 'Partnerships' },
  { to: '/mahasiswa-alumni', label: 'Mahasiswa & Alumni', labelEn: 'Students & Alumni' },
]

export const FOOTER_GROUPS = [
  {
    title: 'Universitas',
    titleEn: 'University',
    links: [
      { label: 'Profil', to: '/profil' },
      { label: 'Fakultas', to: '/fakultas' },
      { label: 'Direktori', to: '/direktori' },
      { label: 'Tata Kelola', to: '/tata-kelola' },
    ],
  },
  {
    title: 'Akademik',
    titleEn: 'Academics',
    links: [
      { label: 'Pendidikan', to: '/pendidikan' },
      { label: 'Penelitian', to: '/penelitian' },
      { label: 'Pengabdian', to: '/pengabdian' },
      { label: 'Penjaminan Mutu', to: '/penjaminan-mutu' },
    ],
  },
  {
    title: 'Akses cepat',
    titleEn: 'Quick access',
    links: [
      { label: 'Layanan', to: '/layanan' },
      { label: 'Kerjasama', to: '/kerjasama' },
      { label: 'Mahasiswa & Alumni', to: '/mahasiswa-alumni' },
      { label: 'Pusdatin', to: '/pusdatin' },
      { label: 'JDIH UNIZAR ↗', to: '/pusdatin#jdih', external: true },
    ],
  },
  {
    title: 'Sistem nasional',
    titleEn: 'National systems',
    links: [
      { label: 'PD Dikti ↗', to: 'https://pddikti.kemdikbud.go.id', external: true },
      { label: 'SINTA ↗', to: 'https://sinta.kemdikbud.go.id', external: true },
      { label: 'SPADA ↗', to: 'https://spada.kemdikbud.go.id', external: true },
      { label: 'SIERRA (RPL) ↗', to: '#', external: true },
    ],
  },
]
