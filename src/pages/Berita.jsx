import { useMemo, useState } from 'react'
import PageHero from '../components/layout/PageHero.jsx'
import Subnav from '../components/layout/Subnav.jsx'
import Pill from '../components/ui/Pill.jsx'
import PhotoSlot from '../components/ui/PhotoSlot.jsx'
import SmartLink from '../components/ui/SmartLink.jsx'
import { ArrowRight, CalendarDays, Search } from 'lucide-react'
import StoryDrawer from '../components/home/StoryDrawer.jsx'
import AgendaDrawer from '../components/home/AgendaDrawer.jsx'

const NEWS = [
  {
    id: 'berita-posyandu',
    cat: 'pengabdian',
    label: 'Pengabdian',
    pill: 'Pengabdian',
    title: 'Mahasiswa kedokteran dampingi posyandu di tiga desa binaan',
    date: '12 November 2026',
    dateLabel: '12 November 2026',
    photo: 'Foto: posyandu di desa binaan Lombok Tengah',
    photoCaption: 'Foto: posyandu di desa binaan Lombok Tengah',
    photoVariant: 'default',
    excerpt: 'Program berkelanjutan bersama puskesmas setempat, berfokus pada gizi balita dan kesehatan ibu.',
    penulis: 'Humas UNIZAR',
    isiNote:
      '[Isi berita lengkap. Uraikan kegiatan, lokasi desa binaan, jumlah mahasiswa yang terlibat, dan dampak bagi masyarakat.]',
  },
  {
    id: 'berita-hibah',
    cat: 'penelitian',
    label: 'Penelitian',
    pill: 'Penelitian',
    title: 'Dosen UNIZAR raih hibah riset kolaborasi internasional',
    date: '08 November 2026',
    dateLabel: '08 November 2026',
    photo: 'Foto: laboratorium biologi',
    photoCaption: 'Foto: laboratorium biologi',
    photoVariant: 'sky',
    excerpt: 'Kolaborasi riset lintas negara memperkuat publikasi dan jejaring akademik dosen.',
    penulis: 'Humas UNIZAR',
    isiNote:
      '[Isi berita lengkap. Sebutkan skema hibah, mitra luar negeri, judul riset, dan prodi yang terlibat.]',
  },
  {
    id: 'berita-juara',
    cat: 'prestasi',
    label: 'Prestasi',
    pill: 'Prestasi',
    title: 'Tim mahasiswa juara kompetisi ilmiah tingkat nasional',
    date: '02 November 2026',
    dateLabel: '02 November 2026',
    photo: 'Foto: tim debat di panggung',
    photoCaption: 'Foto: tim debat di panggung',
    photoVariant: 'warm',
    excerpt: 'Mahasiswa UNIZAR meraih prestasi di ajang kompetisi ilmiah nasional.',
    penulis: 'Humas UNIZAR',
    isiNote:
      '[Isi berita lengkap. Nama kompetisi, peringkat, nama mahasiswa, dan prodi.]',
  },
  {
    id: 'berita-ami',
    cat: 'penjaminan-mutu',
    label: 'Penjaminan Mutu',
    pill: 'Penjaminan Mutu',
    title: 'BPM gelar Audit Mutu Internal siklus 2026 di seluruh fakultas',
    date: '28 Oktober 2026',
    dateLabel: '28 Oktober 2026',
    photo: 'Foto: pembukaan audit mutu internal',
    photoCaption: 'Foto: pembukaan audit mutu internal',
    photoVariant: 'red',
    excerpt: 'AMI memastikan siklus PPEPP berjalan di unit kerja akademik dan non-akademik.',
    penulis: 'BPM UNIZAR',
    isiNote:
      '[Isi berita lengkap. Jadwal AMI, unit yang diaudit, dan tindak lanjut hasil audit.]',
  },
  {
    id: 'berita-kuliah-umum',
    cat: 'akademik',
    label: 'Akademik',
    pill: 'Akademik',
    title: 'Kuliah umum kesehatan wisatawan di destinasi super prioritas',
    date: '21 Oktober 2026',
    dateLabel: '21 Oktober 2026',
    photo: 'Foto: kuliah umum di Aula Rektorat',
    photoCaption: 'Foto: kuliah umum di Aula Rektorat',
    photoVariant: 'default',
    excerpt: 'Kuliah umum terbuka membahas kesehatan dan keselamatan wisatawan.',
    penulis: 'Humas UNIZAR',
    isiNote:
      '[Isi berita lengkap. Narasumber, topik, peserta, dan kesimpulan acara.]',
  },
  {
    id: 'berita-expo-umkm',
    cat: 'kemahasiswaan',
    label: 'Kemahasiswaan',
    pill: 'Kemahasiswaan',
    title: 'Expo UMKM halal mahasiswa FAI dan FEB',
    date: '15 Oktober 2026',
    dateLabel: '15 Oktober 2026',
    photo: 'Foto: stan UMKM mahasiswa',
    photoCaption: 'Foto: stan UMKM mahasiswa',
    photoVariant: 'warm',
    excerpt: 'Mahasiswa menampilkan produk halal dan wirausaha kampus.',
    penulis: 'Biro Kemahasiswaan',
    isiNote:
      '[Isi berita lengkap. Jumlah peserta, produk unggulan, dan dukungan inkubasi.]',
  },
]

const AGENDA = [
  {
    id: 'agenda-kuliah-umum',
    day: '20',
    month: 'NOV',
    title: 'Kuliah umum: Kesehatan wisatawan di destinasi super prioritas',
    meta: 'Aula Rektorat · 09.00–12.00 WITA · terbuka untuk umum',
    tanggal: '20 November 2026',
    fotoCaption: 'Foto: kuliah umum di Aula Rektorat',
    penyelenggara: 'Fakultas Kedokteran & Biro Humas',
    deskripsiNote:
      '[Deskripsi agenda. Tujuan acara, narasumber, dan target peserta.]',
    susunan: [
      '08.30 Registrasi peserta',
      '09.00 Pembukaan',
      '09.20 Materi utama',
      '11.00 Diskusi & tanya jawab',
      '12.00 Penutup',
    ],
  },
  {
    id: 'agenda-expo',
    day: '28',
    month: 'NOV',
    title: 'Expo UMKM halal mahasiswa FAI & FEB',
    meta: 'Halaman kampus · 08.00–16.00 WITA',
    tanggal: '28 November 2026',
    fotoCaption: 'Foto: expo UMKM di halaman kampus',
    penyelenggara: 'Biro Kemahasiswaan',
    deskripsiNote:
      '[Deskripsi agenda. Rangkaian expo, stand peserta, dan jadwal hiburan.]',
    susunan: [
      '08.00 Buka stand',
      '09.00 Sambutan pimpinan',
      '10.00–15.00 Expo & demo produk',
      '15.30 Penutupan',
    ],
  },
  {
    id: 'agenda-wisuda',
    day: '05',
    month: 'DES',
    title: 'Wisuda Periode II 2026',
    meta: 'Gedung Serbaguna · siaran langsung di kanal YouTube UNIZAR',
    tanggal: '05 Desember 2026',
    fotoCaption: 'Foto: prosesi wisuda',
    penyelenggara: 'Biro Akademik',
    deskripsiNote:
      '[Deskripsi agenda. Sesi wisuda, protokol undangan, dan siaran langsung.]',
    susunan: [
      '07.30 Registrasi wisudawan',
      '09.00 Prosesi wisuda',
      '11.30 Foto bersama',
      '12.30 Selesai',
    ],
  },
]

const CATEGORIES = [
  { v: 'all', label: 'Semua' },
  { v: 'pengabdian', label: 'Pengabdian' },
  { v: 'penelitian', label: 'Penelitian' },
  { v: 'prestasi', label: 'Prestasi' },
  { v: 'penjaminan-mutu', label: 'Penjaminan Mutu' },
  { v: 'akademik', label: 'Akademik' },
  { v: 'kemahasiswaan', label: 'Kemahasiswaan' },
]

function chipStyle(pressed) {
  return {
    border: `1px solid ${pressed ? '#064e3b' : '#dce6e0'}`,
    background: pressed ? '#064e3b' : '#fff',
    color: pressed ? '#fff' : '#4a5e55',
    borderRadius: '999px',
    padding: '7px 14px',
    fontSize: '13.5px',
    fontWeight: 700,
    cursor: 'pointer',
  }
}

export default function Berita() {
  const [cat, setCat] = useState('all')
  const [query, setQuery] = useState('')
  const [newsDetail, setNewsDetail] = useState(null)
  const [agendaDetail, setAgendaDetail] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return NEWS.filter((n) => {
      const matchCat = cat === 'all' || n.cat === cat
      const matchText =
        !q || n.title.toLowerCase().includes(q) || n.label.toLowerCase().includes(q)
      return matchCat && matchText
    })
  }, [cat, query])

  return (
    <div className="page animate-fade">
      <PageHero
        title="Berita & Agenda"
        description="Kabar terbaru dari kampus dan acara yang akan datang."
        crumbs={[{ label: 'Beranda', to: '/beranda' }, { label: 'Berita & Agenda' }]}
        photoCaption="Foto: liputan kegiatan kampus"
      />
      <Subnav
        items={[
          { id: 'berita--berita', label: 'Berita' },
          { id: 'berita--agenda', label: 'Agenda' },
        ]}
      />

      {/* === Berita === */}
      <section className="sec" id="berita--berita" data-t="Berita">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Berita</span>
              <h2>Berita terbaru</h2>
            </div>
          </div>

          <div data-filter>
            <div
              className="field"
              style={{
                position: 'relative',
                maxWidth: '420px',
                marginBottom: '14px',
              }}
            >
              <label
                htmlFor="b-q"
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#4a5e55',
                  display: 'block',
                  marginBottom: '6px',
                }}
              >
                Cari berita
              </label>
              <div style={{ position: 'relative' }}>
                <Search
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 16,
                    height: 16,
                    color: '#7a8f85',
                    pointerEvents: 'none',
                  }}
                  aria-hidden="true"
                />
                <input
                  id="b-q"
                  type="search"
                  placeholder="Cari judul atau kategori berita"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 38px',
                    border: '1px solid #dce6e0',
                    borderRadius: '12px',
                    fontSize: '15px',
                    background: '#fff',
                  }}
                />
              </div>
            </div>

            <div
              className="chips"
              role="group"
              aria-label="Kategori berita"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '18px',
              }}
            >
              {CATEGORIES.map((c) => (
                <button
                  key={c.v}
                  type="button"
                  aria-pressed={cat === c.v}
                  onClick={() => setCat(c.v)}
                  style={chipStyle(cat === c.v)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="grid g3">
              {filtered.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className="card"
                  onClick={() => setNewsDetail(n)}
                  aria-haspopup="dialog"
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    width: '100%',
                    border: '1px solid var(--line)',
                    background: '#fff',
                    padding: 0,
                    overflow: 'hidden',
                  }}
                >
                  <PhotoSlot
                    variant={n.photoVariant || 'default'}
                    caption={n.photo}
                    aria-label={n.photo}
                    style={{ height: '160px', borderRadius: 0 }}
                  />
                  <div style={{ padding: '16px 18px' }}>
                    <Pill>{n.label}</Pill>
                    <h3 style={{ fontSize: '17px', marginTop: '8px' }}>{n.title}</h3>
                    <small className="muted" style={{ display: 'block', marginTop: '8px' }}>
                      {n.date}
                    </small>
                  </div>
                </button>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="muted" style={{ marginTop: '16px' }}>
                Tidak ada berita pada filter ini.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* === Agenda === */}
      <section className="sec" id="berita--agenda" data-t="Agenda">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Agenda</span>
              <h2>Agenda kampus</h2>
            </div>
            <div className="btn-row">
              <SmartLink
                to="/pendidikan#pendidikan--kalender"
                className="text-em-700"
                ariaLabel="Lihat kalender akademik lengkap"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '14px' }}>
                  <CalendarDays style={{ width: 14, height: 14 }} aria-hidden="true" />
                  Kalender akademik
                </span>
              </SmartLink>
            </div>
          </div>

          <ul className="clean" style={{ display: 'grid', gap: '12px', listStyle: 'none', padding: 0 }}>
            {AGENDA.map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => setAgendaDetail(a)}
                  aria-haspopup="dialog"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '76px minmax(0, 1fr)',
                    gap: '18px',
                    alignItems: 'center',
                    padding: '18px 20px',
                    border: '1px solid #dce6e0',
                    borderRadius: '14px',
                    background: '#fff',
                    width: '100%',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    className="d"
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      background: '#e3f1ea',
                      color: '#064e3b',
                      borderRadius: '14px',
                      padding: '10px 6px',
                      fontWeight: 800,
                      lineHeight: 1.1,
                      fontSize: '22px',
                      textAlign: 'center',
                    }}
                  >
                    {a.day}
                    <small
                      style={{
                        display: 'block',
                        fontSize: '11px',
                        letterSpacing: '0.08em',
                        color: '#064e3b',
                        marginTop: '2px',
                      }}
                    >
                      {a.month}
                    </small>
                  </span>
                  <div>
                    <b style={{ fontSize: '16px', color: 'var(--ink)' }}>{a.title}</b>
                    <div className="muted" style={{ fontSize: '14px', marginTop: '4px' }}>
                      {a.meta}
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginTop: '8px',
                        fontWeight: 700,
                        fontSize: '13.5px',
                        color: 'var(--em-700)',
                      }}
                    >
                      Detail agenda
                      <ArrowRight style={{ width: 14, height: 14 }} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StoryDrawer story={newsDetail} onClose={() => setNewsDetail(null)} />
      <AgendaDrawer agenda={agendaDetail} onClose={() => setAgendaDetail(null)} />
    </div>
  )
}
