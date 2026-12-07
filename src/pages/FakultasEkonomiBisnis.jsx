import { useEffect, useRef, useState } from 'react'
import PageHero from '../components/layout/PageHero.jsx'
import Subnav from '../components/layout/Subnav.jsx'
import Card from '../components/ui/Card.jsx'
import Pill from '../components/ui/Pill.jsx'
import PhotoSlot from '../components/ui/PhotoSlot.jsx'
import Button from '../components/ui/Button.jsx'
import { ExternalLink, X } from 'lucide-react'

const PRODI_CARDS = [
  { pill: 'Sarjana', title: 'Akuntansi (S1)', desc: 'Akuntansi keuangan, manajemen, dan audit yang relevan dengan kebutuhan dunia usaha. Gelar S.Ak.', to: '/prodi/akuntansi' },
  { pill: 'Sarjana', title: 'Ekonomi Pembangunan (S1)', desc: 'Analisis pembangunan ekonomi daerah dan kebijakan publik. Gelar S.E.', to: '/prodi/ekonomi-pembangunan' },
]

const FASILITAS = [
  { id: 'fas-lab-akuntansi', title: 'Laboratorium Akuntansi', caption: 'Foto: praktikum akuntansi' },
  { id: 'fas-lab-ekonomi', title: 'Laboratorium Ekonomi', caption: 'Foto: ruang simulasi ekonomi' },
  { id: 'fas-inkubator', title: 'Inkubator bisnis', caption: 'Foto: ruang inkubasi UMKM' },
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

export default function FakultasEkonomiBisnis() {
  const [kabarDetail, setKabarDetail] = useState(null)

  return (
    <div className="page animate-fade">
      <PageHero
        title="Fakultas Ekonomi & Bisnis"
        description="Contoh pola halaman fakultas: satu halaman yang bercerita, dengan dua program studi di dalamnya."
        crumbs={[
          { label: 'Beranda', to: '/beranda' },
          { label: 'Fakultas', to: '/fakultas' },
          { label: 'Ekonomi & Bisnis' },
        ]}
        photoCaption="Foto: mahasiswa di laboratorium akuntansi"
        extra={
          <Button
            variant="ghost"
            href="#"
            title="Alamat website menyusul"
          >
            Website Fakultas Ekonomi & Bisnis{' '}
            <ExternalLink style={{ width: 16, height: 16 }} aria-hidden="true" />
          </Button>
        }
      />
      <Subnav
        items={[
          { id: 'fakultas-ekonomi-bisnis--tentang', label: 'Tentang' },
          { id: 'fakultas-ekonomi-bisnis--prodi', label: 'Program studi' },
          { id: 'fakultas-ekonomi-bisnis--fasilitas', label: 'Fasilitas' },
          { id: 'fakultas-ekonomi-bisnis--kabar', label: 'Kabar' },
        ]}
      />

      <section className="sec" id="fakultas-ekonomi-bisnis--tentang" data-t="Tentang">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Tentang fakultas</span>
              <h2>Ekonom dan akuntan siap membangun ekonomi NTB</h2>
            </div>
          </div>
          <div className="split">
            <div style={{ display: 'grid', gap: '14px', maxWidth: '64ch' }}>
              <p className="lead">
                [Ringkasan keunggulan fakultas: fokus ekonomi daerah, kewirausahaan, dan akuntabilitas keuangan untuk pembangunan NTB.]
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

      <section className="sec" id="fakultas-ekonomi-bisnis--prodi" data-t="Program studi">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Program studi</span>
              <h2>Dua program studi ekonomi & bisnis</h2>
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

      <section className="sec" id="fakultas-ekonomi-bisnis--fasilitas" data-t="Fasilitas">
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

      <section className="sec" id="fakultas-ekonomi-bisnis--kabar" data-t="Kabar">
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
        fakultasLabel="Ekonomi & Bisnis"
      />
    </div>
  )
}

