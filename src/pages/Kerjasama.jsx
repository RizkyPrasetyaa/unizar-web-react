import { useEffect, useMemo, useRef, useState } from 'react'
import PageHero from '../components/layout/PageHero.jsx'
import Subnav from '../components/layout/Subnav.jsx'
import Card from '../components/ui/Card.jsx'
import Pill from '../components/ui/Pill.jsx'
import PhotoSlot from '../components/ui/PhotoSlot.jsx'
import Button from '../components/ui/Button.jsx'
import { ArrowRight, ExternalLink, FileDown, X } from 'lucide-react'

const MITRA = [
  {
    id: 'mitra-0',
    name: '[Universitas mitra, Malaysia]',
    bidang: 'Pendidikan',
    kegiatan: 'Pertukaran mahasiswa',
    realisasi: 'Berjalan',
    variant: 'gold',
    cakupan: 'ln',
    cakupanLabel: 'Luar negeri',
    periode: '2024–2028',
    unit: 'Fakultas & Kantor Urusan Internasional',
    ringkasan: 'Program pertukaran mahasiswa satu semester, transfer kredit, dan kegiatan budaya akademik lintas negara.',
    luaran: ['Pertukaran mahasiswa reguler', 'Transfer kredit MK', 'Kuliah tamu bersama'],
  },
  {
    id: 'mitra-1',
    name: '[Universitas mitra, Jepang]',
    bidang: 'Penelitian',
    kegiatan: 'Riset bersama',
    realisasi: 'Berjalan',
    variant: 'gold',
    cakupan: 'ln',
    cakupanLabel: 'Luar negeri',
    periode: '2025–2029',
    unit: 'LPPM & Fakultas Terkait',
    ringkasan: 'Kolaborasi penelitian terapan, publikasi ilmiah bersama di jurnal bereputasi, dan pendampingan peneliti muda.',
    luaran: ['Joint research', 'Publikasi internasional bersama', 'Seminar ilmiah bersama'],
  },
  {
    id: 'mitra-2',
    name: '[Rumah sakit jejaring]',
    bidang: 'Pendidikan',
    kegiatan: 'Kepaniteraan klinik',
    realisasi: 'Terealisasi',
    variant: 'default',
    cakupan: 'dn',
    cakupanLabel: 'Dalam negeri',
    periode: '2023–2028',
    unit: 'Fakultas Kedokteran',
    ringkasan: 'Wahana pendidikan klinik bagi mahasiswa program profesi dokter untuk stase klinik dan pelayanan kesehatan masyarakat.',
    luaran: ['Kepaniteraan klinik mahasiswa', 'Bimbingan dokter pendidik klinik', 'Riset klinis'],
  },
  {
    id: 'mitra-3',
    name: '[Pemerintah Provinsi NTB]',
    bidang: 'Pengabdian',
    kegiatan: 'Desa binaan',
    realisasi: 'Terealisasi',
    variant: 'default',
    cakupan: 'dn',
    cakupanLabel: 'Dalam negeri',
    periode: '2024–2027',
    unit: 'LPPM & Seluruh Fakultas',
    ringkasan: 'Sinergi program KKN tematik, pemberdayaan UMKM, ketahanan pangan, dan kesehatan masyarakat di desa binaan NTB.',
    luaran: ['KKN tematik dan desa binaan', 'Pendampingan UMKM daerah', 'Kajian kebijakan daerah'],
  },
  {
    id: 'mitra-4',
    name: '[Perusahaan mitra]',
    bidang: 'Magang',
    kegiatan: 'Magang MBKM',
    realisasi: 'Berjalan',
    variant: 'gold',
    cakupan: 'dn',
    cakupanLabel: 'Dalam negeri',
    periode: '2025–2027',
    unit: 'Biro Akademik & Fakultas',
    ringkasan: 'Penempatan mahasiswa magang bersertifikat (MBKM) dengan pembimbingan industri dan konversi SKS.',
    luaran: ['Magang mahasiswa MBKM', 'Proyek industri', 'Rekrutmen lulusan'],
  },
  {
    id: 'mitra-5',
    name: '[Perguruan tinggi nasional]',
    bidang: 'Penelitian',
    kegiatan: 'Hibah kolaborasi',
    realisasi: 'Terealisasi',
    variant: 'default',
    cakupan: 'dn',
    cakupanLabel: 'Dalam negeri',
    periode: '2024–2027',
    unit: 'LPPM',
    ringkasan: 'Konsorsium riset antar-perguruan tinggi nasional untuk skema hibah kompetitif dan pertukaran reviewer.',
    luaran: ['Hibah riset konsorsium', 'Publikasi terindeks', 'Workshop metodologi riset'],
  },
]

const CAKUPAN_CHIPS = [
  { v: 'all', label: 'Semua' },
  { v: 'dn', label: 'Dalam negeri' },
  { v: 'ln', label: 'Luar negeri' },
]

const INTERNASIONAL = [
  {
    pill: 'Mahasiswa',
    title: 'Mobilitas mahasiswa',
    desc: 'Pertukaran pelajar, summer course, dan magang luar negeri.',
    sasaran: 'Mahasiswa aktif S1 UNIZAR (minimal semester 4)',
    periode: 'Pendaftaran tiap semester (Ganjil & Genap)',
    ringkasan: 'Program mobilitas internasional memberi kesempatan mahasiswa mengikuti perkuliahan singkat, pertukaran pelajar, maupun magang di mitra luar negeri dengan pengakuan SKS.',
    poin: ['Pertukaran mahasiswa 1 semester (credit transfer)', 'Summer course & program budaya internasional', 'Magang luar negeri & pendampingan berkas'],
  },
  {
    pill: 'Dosen',
    title: 'Mobilitas dosen',
    desc: 'Visiting lecturer, riset bersama, dan konferensi.',
    sasaran: 'Dosen tetap UNIZAR lintas fakultas',
    periode: 'Sepanjang tahun akademik',
    ringkasan: 'Dukungan bagi dosen untuk mengajar sebagai visiting lecturer, melaksanakan riset kolaborasi internasional, dan mempresentasikan karya di konferensi bereputasi.',
    poin: ['Visiting lecturer di universitas mitra', 'Joint research & co-authorship internasional', 'Bantuan diseminasi seminar internasional'],
  },
  {
    pill: 'Pendaftar',
    title: 'Mahasiswa internasional',
    desc: 'Informasi pendaftaran, visa, dan pendampingan.',
    sasaran: 'Calon mahasiswa warga negara asing (WNA)',
    periode: 'Penerimaan tahunan',
    ringkasan: 'Layanan terpadu bagi mahasiswa asing mulai dari pendaftaran program studi, pengurusan surat izin belajar dan visa, hingga orientasi kehidupan kampus di Mataram.',
    poin: ['Panduan pendaftaran & seleksi berkas WNA', 'Pendampingan izin belajar & keimigrasian', 'Program bahasa Indonesia & adaptasi budaya'],
  },
]

const PEDOMAN_KERJASAMA_DOC = {
  title: 'Pedoman Kerja Sama UNIZAR',
  eyebrow: 'Pusdatin · Publik',
  keterangan: 'Biro Kerja Sama · pedoman pelaksanaan kerja sama',
  nomor: 'SK [nomor]',
  tanggal: '[tanggal]',
  versi: '[v]',
  status: 'Berlaku',
  akses: 'Publik',
  riwayat: [
    { versi: '[v terbaru]', desc: 'Berlaku sejak [tanggal]' },
    { versi: '[v sebelumnya]', desc: 'Diganti setelah evaluasi dan RTM' },
  ],
}

function MitraDrawer({ mitra, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!mitra) return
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
  }, [mitra, onClose])

  if (!mitra) return null

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="pd" role="dialog" aria-modal="true" aria-label={mitra.name}>
        <div className="pd-head">
          <span className="eyebrow" style={{ color: '#f2c230' }}>
            Mitra · {mitra.cakupanLabel}
          </span>
          <h3>{mitra.name}</h3>
          <button ref={closeRef} type="button" className="pd-close" onClick={onClose} aria-label="Tutup detail mitra">
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <PhotoSlot caption="Foto: kegiatan bersama mitra" className="h-[170px]" />
          <dl className="pd-meta" style={{ marginTop: '14px' }}>
            <div><dt>Bidang</dt><dd>{mitra.bidang}</dd></div>
            <div><dt>Kegiatan</dt><dd>{mitra.kegiatan}</dd></div>
            <div><dt>Cakupan</dt><dd>{mitra.cakupanLabel}</dd></div>
            <div><dt>Periode</dt><dd>{mitra.periode}</dd></div>
            <div><dt>Unit pelaksana</dt><dd>{mitra.unit}</dd></div>
            <div><dt>Status</dt><dd>{mitra.realisasi}</dd></div>
          </dl>
          <p className="pd-bio" style={{ marginTop: '14px' }}>{mitra.ringkasan}</p>
          <div className="pd-sec" style={{ marginTop: '14px' }}>
            <h4>Realisasi &amp; luaran</h4>
            <ul className="clean" style={{ display: 'grid', gap: '8px', marginTop: '8px' }}>
              {mitra.luaran.map((item) => (
                <li key={item} className="pd-row">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

function IntlDrawer({ item, onClose }) {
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
            Peluang Internasional · {item.pill}
          </span>
          <h3>{item.title}</h3>
          <button ref={closeRef} type="button" className="pd-close" onClick={onClose} aria-label="Tutup detail peluang">
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <dl className="pd-meta">
            <div><dt>Sasaran</dt><dd>{item.sasaran}</dd></div>
            <div><dt>Periode</dt><dd>{item.periode}</dd></div>
          </dl>
          <p className="pd-bio" style={{ marginTop: '14px' }}>{item.ringkasan}</p>
          <div className="pd-sec" style={{ marginTop: '14px' }}>
            <h4>Cakupan program</h4>
            <ul className="clean" style={{ display: 'grid', gap: '8px', marginTop: '8px' }}>
              {item.poin.map((p) => (
                <li key={p} className="pd-row">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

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
            {doc.eyebrow || 'Pusdatin · Publik'}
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
                <div><dt>Keterangan</dt><dd>{doc.keterangan}</dd></div>
                <div><dt>Nomor</dt><dd>{doc.nomor}</dd></div>
                <div><dt>Tanggal penetapan</dt><dd>{doc.tanggal}</dd></div>
                <div><dt>Versi</dt><dd>{doc.versi}</dd></div>
                <div><dt>Status</dt><dd>{doc.status}</dd></div>
                <div><dt>Akses</dt><dd>{doc.akses}</dd></div>
              </dl>
              <div className="pd-sec">
                <h4>Riwayat versi</h4>
                <ul className="clean">
                  {(doc.riwayat || []).map((r, i) => (
                    <li key={i} className="pd-row pd-versi">
                      <b>{r.versi}</b> {r.desc}
                    </li>
                  ))}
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

export default function Kerjasama() {
  const [cakupan, setCakupan] = useState('all')
  const [mitraDetail, setMitraDetail] = useState(null)
  const [intlDetail, setIntlDetail] = useState(null)
  const [docDetail, setDocDetail] = useState(null)

  const filteredMitra = useMemo(() => {
    return MITRA.filter((m) => cakupan === 'all' || m.cakupan === cakupan)
  }, [cakupan])

  return (
    <div className="page animate-fade">
      <PageHero
        title="Kerjasama & Internasional"
        description="Setiap kerja sama ditampilkan bersama kegiatannya, karena yang penting adalah hasilnya."
        crumbs={[{ label: 'Beranda', to: '/beranda' }, { label: 'Kerjasama & Internasional' }]}
        photoCaption="Foto: penandatanganan kerja sama"
      />
      <Subnav
        items={[
          { id: 'kerjasama--mitra', label: 'Mitra' },
          { id: 'kerjasama--internasional', label: 'Internasional' },
          { id: 'kerjasama--ajukan', label: 'Ajukan Kerja Sama' },
        ]}
      />

      {/* === Mitra === */}
      <section className="sec" id="kerjasama--mitra" data-t="Mitra">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Mitra</span>
              <h2>Mitra kerja sama</h2>
            </div>
          </div>

          <div data-filter>
            <div
              className="chips"
              role="group"
              aria-label="Cakupan"
              style={{ marginBottom: '16px' }}
            >
              {CAKUPAN_CHIPS.map((c) => (
                <button
                  key={c.v}
                  type="button"
                  aria-pressed={cakupan === c.v}
                  onClick={() => setCakupan(c.v)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="tbl-wrap" style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '640px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--em-800)', textAlign: 'left' }}>
                    <th style={{ padding: '12px 14px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--em-800)' }}>Mitra</th>
                    <th style={{ padding: '12px 14px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--em-800)' }}>Bidang</th>
                    <th style={{ padding: '12px 14px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--em-800)' }}>Kegiatan</th>
                    <th style={{ padding: '12px 14px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--em-800)' }}>Realisasi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMitra.map((m) => (
                    <tr key={m.id} style={{ borderBottom: '1px solid var(--line)' }}>
                      <td style={{ padding: '14px' }}>
                        <button
                          type="button"
                          onClick={() => setMitraDetail(m)}
                          className="text-em-700 font-bold"
                          style={{
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                            cursor: 'pointer',
                            font: 'inherit',
                            color: '#0a6b4f',
                            textAlign: 'left',
                          }}
                        >
                          {m.name}
                        </button>
                      </td>
                      <td style={{ padding: '14px', color: 'var(--ink)' }}>{m.bidang}</td>
                      <td style={{ padding: '14px', color: 'var(--ink)' }}>{m.kegiatan}</td>
                      <td style={{ padding: '14px' }}>
                        <Pill variant={m.variant}>{m.realisasi}</Pill>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredMitra.length === 0 && (
              <p className="muted" style={{ marginTop: '16px' }}>
                Tidak ada mitra pada cakupan ini.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* === Internasional === */}
      <section className="sec" id="kerjasama--internasional" data-t="Internasional">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Internasional</span>
              <h2>Peluang internasional</h2>
            </div>
          </div>

          <div className="grid g3">
            {INTERNASIONAL.map((p) => (
              <Card
                key={p.title}
                to="#"
                onClick={(e) => {
                  e.preventDefault()
                  setIntlDetail(p)
                }}
              >
                <Pill>{p.pill}</Pill>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="more">Selengkapnya →</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* === Ajukan kerja sama === */}
      <section className="sec" id="kerjasama--ajukan" data-t="Ajukan kerja sama">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Bermitra</span>
              <h2>Ingin bermitra dengan UNIZAR?</h2>
            </div>
          </div>

          <div
            className="band"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <h2>Ajukan kerja sama</h2>
              <p style={{ color: '#DCEFE5', marginTop: '6px' }}>
                Pendidikan, penelitian, pengabdian, atau magang. Tim kerja sama merespons dalam 5
                hari kerja.
              </p>
            </div>
            <div className="btn-row">
              <Button variant="pri" href="#">
                Ajukan kerja sama{' '}
                <ArrowRight style={{ width: 16, height: 16 }} aria-hidden="true" />
              </Button>
              <Button variant="ghost" asButton onClick={() => setDocDetail(PEDOMAN_KERJASAMA_DOC)}>
                Pedoman kerja sama{' '}
                <ExternalLink style={{ width: 16, height: 16 }} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <MitraDrawer mitra={mitraDetail} onClose={() => setMitraDetail(null)} />
      <IntlDrawer item={intlDetail} onClose={() => setIntlDetail(null)} />
      <DocDrawer doc={docDetail} onClose={() => setDocDetail(null)} />
    </div>
  )
}
