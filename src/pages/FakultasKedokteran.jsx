import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/layout/PageHero.jsx'
import Subnav from '../components/layout/Subnav.jsx'
import Card from '../components/ui/Card.jsx'
import Pill from '../components/ui/Pill.jsx'
import PhotoSlot from '../components/ui/PhotoSlot.jsx'
import Button from '../components/ui/Button.jsx'
import { ExternalLink, X } from 'lucide-react'

const PRODI_CARDS = [
  { pill: 'Sarjana', title: 'Pendidikan Dokter (S1)', desc: 'Tahap akademik 7 semester, berbasis blok dan OBE. Gelar S.Ked.', to: '/prodi/pendidikan-dokter' },
  { pill: 'Profesi', title: 'Profesi Dokter', desc: 'Kepaniteraan klinik di rumah sakit pendidikan dan jejaring. Gelar dr.', to: '/prodi/profesi-dokter' },
]

const FASILITAS = [
  { id: 'fas-skills-lab', title: 'Skills Lab', caption: 'Foto: ruang keterampilan klinis' },
  { id: 'fas-lab-terpadu', title: 'Laboratorium terpadu', caption: 'Foto: praktikum anatomi' },
  { id: 'fas-rs-jejaring', title: 'Rumah sakit jejaring', caption: 'Foto: kepaniteraan klinik' },
]

const KABAR = [
  {
    id: 'berita-kuliah-umum',
    pill: 'Akademik',
    title: '[Judul berita fakultas]',
    excerpt: '[Ringkasan satu kalimat]',
    date: '[tanggal]',
    photoCaption: 'Foto: kegiatan akademik fakultas',
    body: '[Isi berita akademik fakultas. Uraian kegiatan, narasumber, dan manfaat bagi mahasiswa.]',
  },
  {
    id: 'berita-hibah',
    pill: 'Riset',
    title: '[Judul berita fakultas]',
    excerpt: '[Ringkasan satu kalimat]',
    date: '[tanggal]',
    photoCaption: 'Foto: kegiatan riset fakultas',
    body: '[Isi berita riset fakultas. Judul hibah, tim peneliti, dan mitra kolaborasi.]',
  },
  {
    id: 'berita-pengabdian',
    pill: 'Pengabdian',
    title: '[Judul berita fakultas]',
    excerpt: '[Ringkasan satu kalimat]',
    date: '[tanggal]',
    photoCaption: 'Foto: kegiatan pengabdian fakultas',
    body: '[Isi berita pengabdian fakultas. Lokasi, sasaran, dan dampak program bagi masyarakat.]',
  },
]


function KabarDrawer({ item, onClose, fakultasLabel }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!item) return
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="pd" role="dialog" aria-modal="true" aria-label={item.title}>
        <div className="pd-head">
          <span className="eyebrow" style={{ color: '#f2c230' }}>
            Kabar fakultas · {fakultasLabel}
          </span>
          <h3>{item.title}</h3>
          <button
            ref={closeRef}
            type="button"
            className="pd-close"
            onClick={onClose}
            aria-label="Tutup kabar"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <PhotoSlot
            caption={item.photoCaption || 'Foto: kegiatan fakultas'}
            aria-label={item.photoCaption || 'Foto: kegiatan fakultas'}
            style={{ height: '210px' }}
          />
          <dl className="pd-meta">
            <div>
              <dt>Kategori</dt>
              <dd>{item.pill}</dd>
            </div>
            <div>
              <dt>Tanggal</dt>
              <dd>{item.date || '[tanggal]'}</dd>
            </div>
          </dl>
          <p className="pd-bio">{item.excerpt}</p>
          <p className="pd-bio" style={{ marginTop: '10px' }}>
            {item.body ||
              '[Isi berita fakultas. Ringkasan kegiatan, pihak yang terlibat, dan dampak bagi sivitas atau masyarakat.]'}
          </p>
        </div>
      </div>
    </>
  )
}

export default function FakultasKedokteran() {
  const [kabarDetail, setKabarDetail] = useState(null)

  return (
    <div className="page animate-fade">
      <PageHero
        title="Fakultas Kedokteran"
        description="Contoh pola halaman fakultas: satu halaman yang bercerita, dengan dua program studi di dalamnya."
        crumbs={[
          { label: 'Beranda', to: '/beranda' },
          { label: 'Fakultas', to: '/fakultas' },
          { label: 'Kedokteran' },
        ]}
        photoCaption="Foto: mahasiswa di skills lab"
        extra={
          <Button
            variant="ghost"
            href="#"
            title="Alamat website menyusul"
          >
            Website Fakultas Kedokteran{' '}
            <ExternalLink style={{ width: 16, height: 16 }} aria-hidden="true" />
          </Button>
        }
      />
      <Subnav
        items={[
          { id: 'fakultas-kedokteran--tentang', label: 'Tentang' },
          { id: 'fakultas-kedokteran--prodi', label: 'Program studi' },
          { id: 'fakultas-kedokteran--fasilitas', label: 'Fasilitas' },
          { id: 'fakultas-kedokteran--kabar', label: 'Kabar' },
        ]}
      />

      {/* === Tentang === */}
      <section className="sec" id="fakultas-kedokteran--tentang" data-t="Tentang">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Tentang fakultas</span>
              <h2>Dokter yang siap melayani NTB</h2>
            </div>
          </div>
          <div className="split">
            <div style={{ display: 'grid', gap: '14px', maxWidth: '64ch' }}>
              <p className="lead">
                [Ringkasan keunggulan fakultas: fokus kesehatan pariwisata dan pariwisata kesehatan, jejaring rumah sakit pendidikan, dan kedokteran berbasis komunitas.]
              </p>
              <p className="muted">
                Halaman fakultas memakai templat yang sama dengan universitas sehingga tim fakultas cukup mengisi teks, foto, dan berita.
              </p>
            </div>
            <PhotoSlot
              caption="Foto: Dekan bersama mahasiswa"
              aria-label="Tempat foto: Dekan bersama mahasiswa"
              style={{ height: '260px' }}
            />
          </div>
        </div>
      </section>

      {/* === Program studi === */}
      <section className="sec" id="fakultas-kedokteran--prodi" data-t="Program studi">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Program studi</span>
              <h2>Dua tahap menjadi dokter</h2>
            </div>
          </div>
          <div className="grid g2">
            {PRODI_CARDS.map((p) => (
              <Card key={p.title} to={p.to}>
                <Pill>{p.pill}</Pill>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="more">Selengkapnya →</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* === Fasilitas === */}
      <section className="sec" id="fakultas-kedokteran--fasilitas" data-t="Fasilitas">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Fasilitas</span>
              <h2>Tempat belajar</h2>
            </div>
          </div>
          <div className="grid g3">
            {FASILITAS.map((f) => (
              <Card key={f.id} to="#" style={{ padding: 0, overflow: 'hidden' }}>
                <PhotoSlot
                  caption={f.caption}
                  aria-label={`Tempat foto: ${f.caption}`}
                  style={{ height: '160px', borderRadius: 0 }}
                />
                <div style={{ padding: '16px 18px' }}>
                  <h3 style={{ fontSize: '17px' }}>{f.title}</h3>
                  <span className="more">Detail fasilitas →</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* === Kabar === */}
      <section className="sec" id="fakultas-kedokteran--kabar" data-t="Kabar">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Kabar fakultas</span>
              <h2>Berita terbaru</h2>
            </div>
          </div>
                    <div className="grid g3">
            {KABAR.map((k) => (
              <button
                key={k.id}
                type="button"
                className="card"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  width: '100%',
                  border: '1px solid var(--line)',
                  background: '#fff',
                }}
                onClick={() => setKabarDetail(k)}
                aria-haspopup="dialog"
              >
                <Pill>{k.pill}</Pill>
                <h3>{k.title}</h3>
                <p>{k.excerpt}</p>
                <span className="more">Selengkapnya →</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <KabarDrawer
        item={kabarDetail}
        onClose={() => setKabarDetail(null)}
        fakultasLabel="Kedokteran"
      />
    </div>
  )
}

