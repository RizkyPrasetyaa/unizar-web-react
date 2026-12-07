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
  {
    id: 'fas-skills-lab',
    title: 'Skills Lab',
    caption: 'Foto: ruang keterampilan klinis',
    lokasi: '[Gedung]',
    jam: '[Jam]',
    pj: '[Nama]',
    desc: '[Deskripsi fasilitas, kapasitas, dan peralatan utama.]',
  },
  {
    id: 'fas-lab-terpadu',
    title: 'Laboratorium terpadu',
    caption: 'Foto: praktikum anatomi',
    lokasi: '[Gedung]',
    jam: '[Jam]',
    pj: '[Nama]',
    desc: '[Deskripsi fasilitas, kapasitas, dan peralatan utama.]',
  },
  {
    id: 'fas-rs-jejaring',
    title: 'Rumah sakit jejaring',
    caption: 'Foto: kepaniteraan klinik',
    lokasi: '[Gedung]',
    jam: '[Jam]',
    pj: '[Nama]',
    desc: '[Deskripsi fasilitas, kapasitas, dan peralatan utama.]',
  }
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



function PinjamFasilitasDrawer({ fasilitas, onClose }) {
  const closeRef = useRef(null)
  const [step, setStep] = useState(1)
  const [ruang, setRuang] = useState(fasilitas?.title || '')
  const [tanggal, setTanggal] = useState('')
  const [namaKegiatan, setNamaKegiatan] = useState('')
  const [jenis, setJenis] = useState('')
  const [peserta, setPeserta] = useState('')
  const [namaPj, setNamaPj] = useState('')
  const [unit, setUnit] = useState('')
  const [kontak, setKontak] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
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
  }, [onClose])

  function next(e) {
    e.preventDefault()
    if (step === 1) {
      if (!ruang || !tanggal) {
        setMsg('Pilih ruang dan tanggal kegiatan.')
        return
      }
      setMsg('')
      setStep(2)
      return
    }
    if (step === 2) {
      if (!namaKegiatan.trim()) {
        setMsg('Isi nama kegiatan.')
        return
      }
      setMsg('')
      setStep(3)
      return
    }
    if (!namaPj.trim() || !kontak.trim()) {
      setMsg('Lengkapi penanggung jawab dan kontak.')
      return
    }
    setMsg(`Permohonan peminjaman "${ruang}" untuk ${tanggal} telah dikirim. Konfirmasi paling lambat 2 hari kerja.`)
  }

  const stepPill = (n, label) => (
    <span
      key={n}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 14px',
        borderRadius: '999px',
        background: step === n ? 'var(--em-700)' : step > n ? '#e3f1ea' : '#f3f7f5',
        color: step === n ? '#fff' : 'var(--ink)',
        fontWeight: 700,
        fontSize: '13px',
        border: step === n ? 'none' : '1px solid #dce6e0',
      }}
    >
      <span
        style={{
          width: 22,
          height: 22,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: step === n ? 'rgba(255,255,255,0.2)' : '#fff',
          fontSize: '12px',
        }}
      >
        {n}
      </span>
      {label}
    </span>
  )

  const field = {
    padding: '10px 12px',
    border: '1px solid #DCE6E0',
    borderRadius: '14px',
    fontSize: '15px',
    width: '100%',
  }

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="pd" role="dialog" aria-modal="true" aria-label="Peminjaman Ruang & Fasilitas">
        <div className="pd-head">
          <span className="eyebrow" style={{ color: '#f2c230' }}>
            Biro Umum
          </span>
          <h3>Peminjaman Ruang &amp; Fasilitas</h3>
          <button
            ref={closeRef}
            type="button"
            className="pd-close"
            onClick={onClose}
            aria-label="Tutup formulir"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <p className="pd-bio">
            Cek jadwal kosong, pilih jam, lalu isi data kegiatan. Peminjaman terbuka untuk unit,
            organisasi mahasiswa, dan pihak luar.
          </p>
          <p style={{ color: 'var(--em-700)', fontWeight: 600, fontSize: '14px', margin: '10px 0 16px' }}>
            ✓ Konfirmasi paling lambat 2 hari kerja
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
            {stepPill(1, 'Ruang & waktu')}
            {stepPill(2, 'Data kegiatan')}
            {stepPill(3, 'Penanggung jawab')}
          </div>

          <form onSubmit={next} style={{ display: 'grid', gap: '14px' }}>
            {step === 1 && (
              <>
                <h4 style={{ margin: 0 }}>Ruang &amp; waktu</h4>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <label htmlFor="pf-ruang">Ruang / fasilitas</label>
                    <select
                      id="pf-ruang"
                      value={ruang}
                      onChange={(e) => setRuang(e.target.value)}
                      style={field}
                    >
                      <option value="">Pilih…</option>
                      {fasilitas?.title && (
                        <option value={fasilitas.title}>{fasilitas.title}</option>
                      )}
                      <option value="Aula">Aula</option>
                      <option value="Ruang rapat">Ruang rapat</option>
                      <option value="Laboratorium">Laboratorium</option>
                    </select>
                  </div>
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <label htmlFor="pf-tgl">Tanggal kegiatan</label>
                    <input
                      id="pf-tgl"
                      type="date"
                      value={tanggal}
                      onChange={(e) => setTanggal(e.target.value)}
                      style={field}
                    />
                  </div>
                </div>
                <div>
                  <b style={{ fontSize: '14px' }}>Pilih jam (blok yang tersedia)</b>
                  <p className="pd-bio" style={{ marginTop: '6px' }}>
                    Pilih ruang dan tanggal untuk melihat jadwal kosong.
                  </p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h4 style={{ margin: 0 }}>Data kegiatan</h4>
                <div style={{ display: 'grid', gap: '6px' }}>
                  <label htmlFor="pf-nama">Nama kegiatan</label>
                  <input
                    id="pf-nama"
                    value={namaKegiatan}
                    onChange={(e) => setNamaKegiatan(e.target.value)}
                    style={field}
                  />
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <label htmlFor="pf-jenis">Jenis kegiatan</label>
                    <select
                      id="pf-jenis"
                      value={jenis}
                      onChange={(e) => setJenis(e.target.value)}
                      style={field}
                    >
                      <option value="">Pilih…</option>
                      <option value="Rapat">Rapat</option>
                      <option value="Seminar">Seminar</option>
                      <option value="Praktikum">Praktikum</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <label htmlFor="pf-peserta">Perkiraan peserta</label>
                    <input
                      id="pf-peserta"
                      value={peserta}
                      onChange={(e) => setPeserta(e.target.value)}
                      style={field}
                      placeholder="contoh: 50"
                    />
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h4 style={{ margin: 0 }}>Penanggung jawab</h4>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <label htmlFor="pf-pj">Nama</label>
                    <input
                      id="pf-pj"
                      value={namaPj}
                      onChange={(e) => setNamaPj(e.target.value)}
                      style={field}
                    />
                  </div>
                  <div style={{ display: 'grid', gap: '6px' }}>
                    <label htmlFor="pf-unit">Unit / organisasi</label>
                    <input
                      id="pf-unit"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      style={field}
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gap: '6px' }}>
                  <label htmlFor="pf-kontak">Email / WhatsApp</label>
                  <input
                    id="pf-kontak"
                    value={kontak}
                    onChange={(e) => setKontak(e.target.value)}
                    style={field}
                  />
                </div>
              </>
            )}

            <div className="btn-row" style={{ justifyContent: 'flex-end', marginTop: '6px' }}>
              {step > 1 && (
                <Button variant="line" asButton type="button" onClick={() => setStep((s) => s - 1)}>
                  Kembali
                </Button>
              )}
              <Button variant="dark" asButton type="submit">
                {step < 3 ? 'Lanjut' : 'Kirim permohonan'}
              </Button>
            </div>
            {msg && (
              <p className="form-msg" aria-live="polite" style={{ margin: 0, fontSize: '14px' }}>
                {msg}
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  )
}

function FasilitasDrawer({ item, onClose, onPinjam }) {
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
            Fasilitas
          </span>
          <h3>{item.title}</h3>
          <button
            ref={closeRef}
            type="button"
            className="pd-close"
            onClick={onClose}
            aria-label="Tutup fasilitas"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <PhotoSlot
            caption={item.caption}
            aria-label={item.caption}
            style={{ height: '200px' }}
          />
          <dl className="pd-meta">
            <div>
              <dt>Lokasi</dt>
              <dd>{item.lokasi || '[Gedung]'}</dd>
            </div>
            <div>
              <dt>Jam operasional</dt>
              <dd>{item.jam || '[Jam]'}</dd>
            </div>
            <div>
              <dt>Penanggung jawab</dt>
              <dd>{item.pj || '[Nama]'}</dd>
            </div>
          </dl>
          <p className="pd-bio">
            {item.desc ||
              '[Deskripsi fasilitas, kapasitas, dan peralatan utama.]'}
          </p>
          <div className="btn-row" style={{ marginTop: '16px' }}>
            <Button
              variant="dark"
              asButton
              onClick={() => {
                onPinjam?.(item)
              }}
            >
              Pinjam fasilitas
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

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
  const [fasilitasDetail, setFasilitasDetail] = useState(null)
  const [pinjamFasilitas, setPinjamFasilitas] = useState(null)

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
              <button
                key={f.id}
                type="button"
                className="card"
                onClick={() => setFasilitasDetail(f)}
                aria-haspopup="dialog"
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  textAlign: 'left',
                  cursor: 'pointer',
                  width: '100%',
                  border: '1px solid var(--line)',
                  background: '#fff',
                }}
              >
                <PhotoSlot
                  caption={f.caption}
                  aria-label={`Tempat foto: ${f.caption}`}
                  style={{ height: '160px', borderRadius: 0 }}
                />
                <div style={{ padding: '16px 18px' }}>
                  <h3 style={{ fontSize: '17px' }}>{f.title}</h3>
                  <span className="more">Detail fasilitas →</span>
                </div>
              </button>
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
      <FasilitasDrawer
        item={fasilitasDetail}
        onClose={() => setFasilitasDetail(null)}
        onPinjam={(f) => {
          setFasilitasDetail(null)
          setPinjamFasilitas(f)
        }}
      />
      {pinjamFasilitas && (
        <PinjamFasilitasDrawer
          fasilitas={pinjamFasilitas}
          onClose={() => setPinjamFasilitas(null)}
        />
      )}
      <KabarDrawer
        item={kabarDetail}
        onClose={() => setKabarDetail(null)}
        fakultasLabel="Kedokteran"
      />
    </div>
  )
}

