import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import PhotoSlot from '../ui/PhotoSlot.jsx'
import Button from '../ui/Button.jsx'

// Form daftar hadir — tampilan seperti screenshot Humas UNIZAR
function DaftarHadirDrawer({ agenda, onClose }) {
  const closeRef = useRef(null)
  const [nama, setNama] = useState('')
  const [instansi, setInstansi] = useState('')
  const [email, setEmail] = useState('')
  const [wa, setWa] = useState('')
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

  function handleSubmit(e) {
    e.preventDefault()
    if (!nama.trim() || !email.trim()) {
      setMsg('Lengkapi nama dan email.')
      return
    }
    setMsg(`Terima kasih, ${nama.trim()}. E-tiket akan dikirim ke ${email.trim()}.`)
    setNama('')
    setInstansi('')
    setEmail('')
    setWa('')
  }

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="pd" role="dialog" aria-modal="true" aria-label="Daftar Hadir Acara">
        <div className="pd-head">
          <span className="eyebrow" style={{ color: '#f2c230' }}>
            Humas UNIZAR
          </span>
          <h3>Daftar Hadir Acara</h3>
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
          <p className="pd-bio" style={{ marginBottom: '6px' }}>
            {agenda?.title ? `Acara: ${agenda.title}` : 'Tempat terbatas. Pendaftaran ditutup H-1.'}
          </p>
          <p className="pd-bio" style={{ color: 'var(--muted)', marginBottom: '12px' }}>
            Tempat terbatas. Pendaftaran ditutup H-1.
          </p>
          <p
            style={{
              color: 'var(--em-700)',
              fontWeight: 600,
              fontSize: '14px',
              marginBottom: '16px',
            }}
          >
            ✓ E-tiket dan pengingat dikirim ke email
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '14px',
              padding: '8px 14px',
              borderRadius: '999px',
              background: 'var(--em-700)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '13px',
            }}
          >
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(255,255,255,0.2)',
                fontSize: '12px',
              }}
            >
              1
            </span>
            Peserta
          </div>

          <h4 style={{ margin: '0 0 12px' }}>Peserta</h4>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '14px',
              }}
            >
              <div style={{ display: 'grid', gap: '6px' }}>
                <label htmlFor="dh-nama">Nama</label>
                <input
                  id="dh-nama"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  style={{
                    padding: '10px 12px',
                    border: '1px solid #DCE6E0',
                    borderRadius: '14px',
                    fontSize: '15px',
                  }}
                />
              </div>
              <div style={{ display: 'grid', gap: '6px' }}>
                <label htmlFor="dh-instansi">Instansi / prodi</label>
                <input
                  id="dh-instansi"
                  value={instansi}
                  onChange={(e) => setInstansi(e.target.value)}
                  style={{
                    padding: '10px 12px',
                    border: '1px solid #DCE6E0',
                    borderRadius: '14px',
                    fontSize: '15px',
                  }}
                />
              </div>
              <div style={{ display: 'grid', gap: '6px' }}>
                <label htmlFor="dh-email">Email</label>
                <input
                  id="dh-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    padding: '10px 12px',
                    border: '1px solid #DCE6E0',
                    borderRadius: '14px',
                    fontSize: '15px',
                  }}
                />
              </div>
              <div style={{ display: 'grid', gap: '6px' }}>
                <label htmlFor="dh-wa">Nomor WhatsApp</label>
                <input
                  id="dh-wa"
                  value={wa}
                  onChange={(e) => setWa(e.target.value)}
                  style={{
                    padding: '10px 12px',
                    border: '1px solid #DCE6E0',
                    borderRadius: '14px',
                    fontSize: '15px',
                  }}
                />
              </div>
            </div>
            <div className="btn-row" style={{ justifyContent: 'flex-end' }}>
              <Button variant="dark" asButton type="submit">
                Kirim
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

// AgendaDrawer — popup detail agenda
export default function AgendaDrawer({ agenda, onClose }) {
  const closeRef = useRef(null)
  const [showDaftar, setShowDaftar] = useState(false)

  useEffect(() => {
    if (!agenda) {
      setShowDaftar(false)
      return
    }
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (showDaftar) setShowDaftar(false)
        else onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [agenda, onClose, showDaftar])

  if (!agenda) return null

  if (showDaftar) {
    return (
      <DaftarHadirDrawer
        agenda={agenda}
        onClose={() => {
          setShowDaftar(false)
        }}
      />
    )
  }

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="pd" role="dialog" aria-modal="true" aria-label={agenda.title}>
        <div className="pd-head">
          <span className="eyebrow">Agenda</span>
          <h3>{agenda.title}</h3>
          <button
            ref={closeRef}
            type="button"
            className="pd-close"
            onClick={onClose}
            aria-label="Tutup agenda"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <PhotoSlot
            caption={agenda.fotoCaption || 'Foto: agenda kampus'}
            className="h-[170px]"
            aria-label={agenda.fotoCaption || 'Foto: agenda kampus'}
          />
          <dl className="pd-meta">
            <div>
              <dt>Tanggal</dt>
              <dd>{agenda.tanggal || `${agenda.day} ${agenda.month}`}</dd>
            </div>
            <div>
              <dt>Tempat &amp; waktu</dt>
              <dd>{agenda.meta}</dd>
            </div>
            <div>
              <dt>Penyelenggara</dt>
              <dd>{agenda.penyelenggara || 'UNIZAR'}</dd>
            </div>
          </dl>
          <p className="pd-note">
            {agenda.deskripsiNote ||
              '[Deskripsi agenda. Tujuan acara, narasumber, dan target peserta.]'}
          </p>
          <div className="pd-sec">
            <h4>Susunan acara</h4>
            <ul className="clean list-none p-0 m-0">
              {(agenda.susunan || ['[Sesi 1]', '[Sesi 2]', '[Sesi 3]']).map((s, i) => (
                <li key={i} className="pd-row">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="btn-row">
            <Button variant="dark" asButton onClick={() => setShowDaftar(true)}>
              Daftar hadir
            </Button>
            <Button variant="line" asButton onClick={() => {}}>
              Tambahkan ke kalender
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
