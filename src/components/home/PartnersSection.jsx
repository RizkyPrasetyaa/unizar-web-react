import { ArrowRight } from 'lucide-react'
import Pill from '../ui/Pill.jsx'
import PhotoSlot from '../ui/PhotoSlot.jsx'
import { toHref } from '../../lib/router.js'

// Prestasi unggulan di beranda (ganti mitra logo)
const PRESTASI_HOME = [
  {
    key: 'prestasi-utama',
    size: 'lg',
    pill: 'Prestasi',
    pillVariant: 'gold',
    photoCaption: 'Foto: apresiasi prestasi mahasiswa UNIZAR',
    title: 'Mahasiswa UNIZAR juara kompetisi ilmiah tingkat nasional',
    excerpt:
      'Tim lintas prodi meraih medali emas pada kompetisi ilmiah mahasiswa tingkat nasional.',
    dateLabel: '[tanggal]',
    to: '/mahasiswa-alumni#mahasiswa-alumni--prestasi',
  },
  {
    key: 'prestasi-internasional',
    size: 'sm',
    pill: 'Internasional',
    pillVariant: 'default',
    photoCaption: 'Foto: delegasi mahasiswa di forum internasional',
    photoVariant: 'sky',
    title: 'Delegasi mahasiswa hadir di forum akademik internasional',
    dateLabel: '[tanggal]',
    to: '/mahasiswa-alumni#mahasiswa-alumni--prestasi',
  },
  {
    key: 'prestasi-olahraga',
    size: 'sm',
    pill: 'Olahraga',
    pillVariant: 'red',
    photoCaption: 'Foto: tim olahraga kampus',
    photoVariant: 'warm',
    title: 'Tim olahraga UNIZAR juara turnamen antarperguruan tinggi',
    dateLabel: '[tanggal]',
    to: '/mahasiswa-alumni#mahasiswa-alumni--prestasi',
  },
]

// PartnersSection — sekarang menampilkan Prestasi UNIZAR
export default function PartnersSection() {
  const big = PRESTASI_HOME.find((s) => s.size === 'lg')
  const smalls = PRESTASI_HOME.filter((s) => s.size === 'sm')

  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-h">
          <div>
            <span className="eyebrow">Prestasi</span>
            <h2>Prestasi UNIZAR</h2>
          </div>
          <a
            href={toHref('/mahasiswa-alumni#mahasiswa-alumni--prestasi')}
            className="btn btn-line"
          >
            Semua prestasi
            <ArrowRight size={18} strokeWidth={1.9} />
          </a>
        </div>

        <div className="stories">
          <a
            href={toHref(big.to)}
            className="story flex flex-col bg-white border border-line rounded-card overflow-hidden no-underline text-ink hover:shadow-card transition-shadow card-link"
          >
            <PhotoSlot
              variant={big.photoVariant || 'default'}
              caption={big.photoCaption}
              className="h-[300px] rounded-none"
              aria-label={big.photoCaption}
            />
            <div className="t p-5 pb-6 flex flex-col gap-2">
              <Pill variant={big.pillVariant}>{big.pill}</Pill>
              <h3 className="text-[22px]">{big.title}</h3>
              <p className="text-muted">{big.excerpt}</p>
              <small className="text-muted">{big.dateLabel}</small>
            </div>
          </a>

          <div className="story-stack">
            {smalls.map((s) => (
              <a
                key={s.key}
                href={toHref(s.to)}
                className="story sm flex flex-row bg-white border border-line rounded-card overflow-hidden no-underline text-ink hover:shadow-card transition-shadow card-link"
              >
                <PhotoSlot
                  variant={s.photoVariant || 'default'}
                  caption={s.photoCaption}
                  className="w-[42%] min-h-[150px] rounded-none flex-none"
                  aria-label={s.photoCaption}
                />
                <div className="t p-5 flex flex-col gap-2">
                  <Pill variant={s.pillVariant}>{s.pill}</Pill>
                  <h3 className="text-[17px]">{s.title}</h3>
                  <small className="text-muted">{s.dateLabel}</small>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="slim mt-7">
          <p className="text-muted text-[15px]">
            <b className="text-ink">Mencari dokumen mutu atau bukti akreditasi?</b>{' '}
            Semua tersedia di Penjaminan Mutu dan Pusdatin.
          </p>
          <div className="btn-row">
            <a href={toHref('/peta-bukti')} className="btn btn-line">
              Peta Bukti BAN-PT
            </a>
            <a href={toHref('/pusdatin')} className="btn btn-line">
              Pusdatin
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
