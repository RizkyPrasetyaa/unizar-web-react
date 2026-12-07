import { useEffect, useMemo, useRef, useState } from 'react'
import PageHero from '../components/layout/PageHero.jsx'
import Subnav from '../components/layout/Subnav.jsx'
import Card from '../components/ui/Card.jsx'
import Pill from '../components/ui/Pill.jsx'
import Button from '../components/ui/Button.jsx'
import { ExternalLink, FileDown, Lock, LogIn, X } from 'lucide-react'

const DOC_ROWS = [
  { id: 'doc:statuta-universitas-islam-al-azhar', kind: 'peraturan', title: 'Statuta Universitas Islam Al-Azhar', sub: 'Yayasan · SK [nomor] · v3.0', jenis: 'Peraturan', aksesLabel: 'Lihat →' },
  { id: 'doc:rencana-induk-pengembangan-2025-2045', kind: 'rencana', title: 'Rencana Induk Pengembangan 2025–2045', sub: 'Rektor · SK [nomor] · ringkasan publik', jenis: 'Rencana', aksesLabel: 'Ringkasan →' },
  { id: 'doc:renstra-2025-2029', kind: 'rencana', title: 'Renstra 2025–2029', sub: 'Rektor · SK [nomor] · v1.2', jenis: 'Rencana', aksesLabel: 'Lihat →' },
  { id: 'doc:struktur-organisasi-tata-kerja', kind: 'peraturan', title: 'Struktur Organisasi & Tata Kerja', sub: 'Rektor · SK [nomor] · v2.0', jenis: 'Peraturan', aksesLabel: 'Lihat →' },
  { id: 'doc:kode-etik-dosen-tendik-mahasiswa', kind: 'pedoman', title: 'Kode Etik Dosen, Tendik & Mahasiswa', sub: 'Rektor · SK [nomor]', jenis: 'Pedoman', aksesLabel: 'Lihat →' },
  { id: 'doc:pedoman-pencegahan-penanganan-kekerasan-ppkpt', kind: 'pedoman', title: 'Pedoman Pencegahan & Penanganan Kekerasan (PPKPT)', sub: 'Satgas PPKPT · SK [nomor]', jenis: 'Pedoman', aksesLabel: 'Lihat →' },
  { id: 'doc:pedoman-kurikulum-obe', kind: 'pedoman', title: 'Pedoman Kurikulum OBE', sub: 'WR I · SK [nomor] · v2.1', jenis: 'Pedoman', aksesLabel: 'Lihat →' },
  { id: 'doc:kebijakan-manual-standar-spmi', kind: 'mutu', title: 'Kebijakan, Manual & Standar SPMI', sub: 'BPM · SK [nomor] · v4.0', jenis: 'Mutu', locked: true, aksesLabel: 'Masuk' },
  { id: 'doc:ikhtisar-kebijakan-standar-spmi', kind: 'mutu', title: 'Ikhtisar Kebijakan & Standar SPMI', sub: 'BPM · ringkasan 4 halaman', jenis: 'Mutu', aksesLabel: 'Lihat →' },
  { id: 'doc:laporan-audit-mutu-internal-2025', kind: 'mutu', title: 'Laporan Audit Mutu Internal 2025', sub: 'BPM · siklus 2025', jenis: 'Mutu', locked: true, aksesLabel: 'Masuk' },
  { id: 'doc:laporan-tahunan-2025', kind: 'laporan', title: 'Laporan Tahunan 2025', sub: 'Rektor · ringkasan publik', jenis: 'Laporan', aksesLabel: 'Ringkasan →' },
  { id: 'doc:laporan-keuangan-teraudit-2025', kind: 'laporan', title: 'Laporan Keuangan Teraudit 2025', sub: 'KAP [nama] · opini dan ikhtisar', jenis: 'Laporan', aksesLabel: 'Ringkasan →' },
  { id: 'doc:renstra-penelitian-pkm-2025-2029', kind: 'rencana', title: 'Renstra Penelitian & PkM 2025–2029', sub: 'LPPM · SK [nomor]', jenis: 'Rencana', aksesLabel: 'Lihat →' },
  { id: 'doc:data-pribadi-pegawai', kind: 'laporan', title: 'Data Pribadi Pegawai', sub: 'Biro SDM', jenis: 'Laporan', locked: true, aksesLabel: 'Masuk' },
]

const DOC_CHIPS = [
  { v: 'all', label: 'Semua' },
  { v: 'peraturan', label: 'Peraturan' },
  { v: 'rencana', label: 'Rencana' },
  { v: 'pedoman', label: 'Pedoman' },
  { v: 'mutu', label: 'Mutu' },
  { v: 'laporan', label: 'Laporan' },
]

const DATA_CARDS = [
  { id: 'data-angka', pill: 'Ringkasan', title: 'UNIZAR dalam Angka', desc: 'Ringkasan fakta universitas yang selalu mutakhir.', to: '/profil#angka' },
  { id: 'data-mhs', pill: 'Tabel', title: 'Mahasiswa per prodi', desc: 'Jumlah mahasiswa aktif, baru, dan lulusan per tahun akademik.', to: '#' },
  { id: 'data-dosen', pill: 'Tabel', title: 'Dosen & tenaga kependidikan', desc: 'Jumlah, kualifikasi, dan jabatan akademik per prodi.', to: '#' },
  { id: 'data-akreditasi', pill: 'Akreditasi', title: 'Akreditasi', desc: 'Status akreditasi terkini dan arsip sertifikat.', to: '#' },
  { id: 'data-riset', pill: 'Tabel', title: 'Penelitian & pengabdian', desc: 'Judul, pendanaan, dan luaran per tahun.', to: '#' },
  { id: 'data-permintaan', pill: 'Layanan', title: 'Permintaan data', desc: 'Ajukan permintaan data untuk riset atau keperluan resmi.', to: '#' },
]

function DocDrawer({ doc, onClose }) {
  const closeRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!doc) return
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
  }, [doc, onClose])

  if (!doc) return null

  const salinTautan = () => {
    try {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="pd pd--wide" role="dialog" aria-modal="true" aria-label={doc.title}>
        <div className="pd-head">
          <span className="eyebrow" style={{ color: '#f2c230' }}>
            Pusdatin · Publik
          </span>
          <h3>{doc.title}</h3>
          <button ref={closeRef} type="button" className="pd-close" onClick={onClose} aria-label="Tutup dokumen">
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <div className="pd-doc-grid">
            <div className="pd-doc">
              <img src="/logo.png" alt="Logo UNIZAR" />
              <b>{doc.title}</b>
              <div className="pd-doc-lines" aria-hidden="true">
                <span style={{ width: '88%' }} />
                <span style={{ width: '72%' }} />
                <span style={{ width: '80%' }} />
                <span style={{ width: '62%' }} />
              </div>
              <small>Pratinjau dokumen</small>
            </div>
            <div>
              <dl className="pd-meta">
                <div><dt>Jenis</dt><dd>{doc.jenis}</dd></div>
                <div><dt>Keterangan</dt><dd>{doc.sub}</dd></div>
                <div><dt>Nomor</dt><dd>SK [nomor]</dd></div>
                <div><dt>Tanggal penetapan</dt><dd>[tanggal]</dd></div>
                <div><dt>Status</dt><dd>Berlaku</dd></div>
                <div><dt>Akses</dt><dd>Publik</dd></div>
              </dl>
              <div className="pd-sec">
                <h4>Riwayat versi</h4>
                <ul className="clean">
                  <li className="pd-row pd-versi">
                    <b>[v terbaru]</b> Berlaku sejak [tanggal]
                  </li>
                  <li className="pd-row pd-versi">
                    <b>[v sebelumnya]</b> Diganti setelah evaluasi dan RTM
                  </li>
                </ul>
              </div>
              <div className="btn-row">
                <Button variant="dark" asButton onClick={() => {}}>
                  <FileDown size={17} strokeWidth={1.9} /> Unduh PDF
                </Button>
                <Button variant="line" asButton onClick={salinTautan}>
                  {copied ? 'Tautan disalin ✓' : 'Salin tautan'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function LoginPopup({ onClose }) {
  const closeRef = useRef(null)
  const [nim, setNim] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="pop-root">
      <div className="pop-backdrop" onClick={onClose} />
      <aside className="pop" role="dialog" aria-modal="true" aria-label="Masuk untuk membuka dokumen">
        <header className="pop-hd">
          <span className="eyebrow">Akses terbatas</span>
          <h3>Masuk untuk membuka dokumen</h3>
          <button
            ref={closeRef}
            type="button"
            className="pop-x"
            onClick={onClose}
            aria-label="Tutup panel"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </header>

        <div className="pop-bd">
          <div
            style={{
              background: '#f1f7f3',
              borderRadius: '12px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(140deg, #0a6b4f, #064e3b)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Lock size={22} color="#f2c230" />
            </div>
            <div>
              <b style={{ fontSize: '16px', color: 'var(--ink)' }}>Dokumen terbatas</b>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginTop: '4px' }}>
                Dokumen ini hanya dapat diakses oleh sivitas, pimpinan, dan asesor yang berwenang.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label
                htmlFor="pd-login-id"
                style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink)', display: 'block', marginBottom: '6px' }}
              >
                NIP / Username
              </label>
              <input
                id="pd-login-id"
                type="text"
                placeholder="Masukkan NIP atau username"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  border: '1.5px solid var(--line)',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
            </div>
            <div>
              <label
                htmlFor="pd-login-pwd"
                style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink)', display: 'block', marginBottom: '6px' }}
              >
                Kata sandi
              </label>
              <input
                id="pd-login-pwd"
                type="password"
                placeholder="Masukkan kata sandi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  border: '1.5px solid var(--line)',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <button
            type="button"
            className="btn btn-dark"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => alert('Fitur login belum tersedia. Hubungi administrator untuk informasi lebih lanjut.')}
          >
            <LogIn size={18} />
            Masuk
          </button>
        </div>
      </aside>
    </div>
  )
}

export default function Pusdatin() {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('all')
  const [docDetail, setDocDetail] = useState(null)
  const [showLogin, setShowLogin] = useState(false)

  const openDoc = (d) => {
    if (d.locked) {
      setShowLogin(true)
      return
    }
    setDocDetail(d)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return DOC_ROWS.filter((d) => {
      const matchKind = kind === 'all' || d.kind === kind
      const matchText =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.sub.toLowerCase().includes(q) ||
        d.jenis.toLowerCase().includes(q)
      return matchKind && matchText
    })
  }, [query, kind])

  return (
    <div className="page animate-fade">
      <PageHero
        title="Pusat Data dan Informasi"
        description="Dokumen resmi, data, dan statistik universitas di satu tempat. Dokumen bertanda gembok dapat dibuka oleh sivitas dan asesor setelah masuk."
        crumbs={[
          { label: 'Beranda', to: '/beranda' },
          { label: 'Direktori', to: '/direktori' },
          { label: 'Pusdatin' },
        ]}
        photoCaption="Foto: arsip dokumen"
      />
      <Subnav
        items={[
          { id: 'pusdatin--daftar', label: 'Daftar dokumen' },
          { id: 'pusdatin--data', label: 'Data & statistik' },
          { id: 'pusdatin--jdih', label: 'JDIH' },
        ]}
      />

      {/* === Daftar dokumen === */}
      <section className="sec" id="pusdatin--daftar" data-t="Daftar dokumen">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Cari dokumen</span>
              <h2>Temukan dokumen resmi</h2>
            </div>
          </div>

          <div data-filter>
            <div className="toolbar">
              <div className="field">
                <label htmlFor="pd-q">Judul, nomor SK, atau unit</label>
                <input
                  id="pd-q"
                  placeholder="mis. Statuta, SPMI, keuangan"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="chips" role="group" aria-label="Jenis dokumen">
                {DOC_CHIPS.map((c) => (
                  <button
                    key={c.v}
                    type="button"
                    aria-pressed={kind === c.v}
                    onClick={() => setKind(c.v)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="muted" style={{ marginBottom: '10px' }}>
              Menampilkan <b>{filtered.length}</b> dokumen
            </p>

            <div className="tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Dokumen</th>
                    <th>Jenis</th>
                    <th>Akses</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((d) => (
                    <tr key={d.id}>
                      <td>
                        <button
                          type="button"
                          onClick={() => openDoc(d)}
                          className="card-link"
                          style={{
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                            textAlign: 'left',
                            cursor: 'pointer',
                            color: 'inherit',
                            font: 'inherit',
                          }}
                        >
                          <b>{d.title}</b>
                        </button>
                        <span className="sub">{d.sub}</span>
                      </td>
                      <td>{d.jenis}</td>
                      <td>
                        {d.locked ? (
                          <button
                            type="button"
                            className="lock"
                            onClick={() => openDoc(d)}
                            style={{
                              background: 'transparent',
                              border: 0,
                              padding: 0,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontWeight: 700,
                              color: 'var(--red-ink)',
                              cursor: 'pointer',
                              font: 'inherit',
                            }}
                          >
                            <Lock style={{ width: 14, height: 14 }} aria-hidden="true" /> {d.aksesLabel}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openDoc(d)}
                            style={{
                              background: 'transparent',
                              border: 0,
                              padding: 0,
                              color: '#0a6b4f',
                              fontWeight: 700,
                              cursor: 'pointer',
                              font: 'inherit',
                            }}
                          >
                            {d.aksesLabel}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={3} className="muted" style={{ padding: '14px' }}>
                        Tidak ada dokumen yang cocok dengan pencarian Anda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* === Data & statistik === */}
      <section className="sec" id="pusdatin--data" data-t="Data & statistik">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Data</span>
              <h2>Data &amp; statistik universitas</h2>
              <p>
                Data utama yang sering diminta, diperbarui dari PD Dikti dan sistem internal.
                Setiap tabel dapat diunduh.
              </p>
            </div>
          </div>
          <div className="grid g3">
            {DATA_CARDS.map((d) => (
              <Card key={d.id} to={d.to}>
                <Pill>{d.pill}</Pill>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
                <span className="more">Selengkapnya →</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* === JDIH === */}
      <section className="sec" id="pusdatin--jdih" data-t="JDIH">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Produk hukum</span>
              <h2>Jaringan Dokumentasi dan Informasi Hukum</h2>
            </div>
          </div>
          <div className="slim jdih" style={{ marginTop: '22px' }}>
            <div>
              <span className="eyebrow">JDIH UNIZAR</span>
              <p style={{ marginTop: '4px' }}>
                <b style={{ color: 'var(--ink)' }}>
                  Jaringan Dokumentasi dan Informasi Hukum.
                </b>{' '}
                Statuta, peraturan rektor, keputusan, dan produk hukum lain dikelola di website
                JDIH.
              </p>
            </div>
            <Button variant="dark" href="#">
              Buka JDIH UNIZAR{' '}
              <ExternalLink style={{ width: 16, height: 16 }} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
      <DocDrawer doc={docDetail} onClose={() => setDocDetail(null)} />
      {showLogin && <LoginPopup onClose={() => setShowLogin(false)} />}
    </div>
  )
}
