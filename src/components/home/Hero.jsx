import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import PhotoSlot from '../ui/PhotoSlot.jsx'
import { toHref } from '../../lib/router.js'

const SLIDES = [
  {
    kicker: 'UNIVERSITAS ISLAM AL-AZHAR',
    titleBefore: 'Selamat Datang di Kampus ',
    titleHighlight: 'Rahmatan lil ‘Alamin',
    lead: 'Universitas Islam di jantung Kota Mataram yang tumbuh bersama masyarakat Nusa Tenggara Barat sejak 1981.',
    primary: { label: 'Daftar Sekarang', to: '/pendidikan#penerimaan' },
    secondary: { label: 'Kenali UNIZAR', to: '/profil' },
    photo: {
      caption: 'Foto: Kampus Universitas Islam Al-Azhar Mataram',
      variant: 'default',
    },
  },
  {
    kicker: 'PENERIMAAN MAHASISWA BARU 2027',
    titleBefore: 'Mulai Perjalananmu di ',
    titleHighlight: 'PMB UNIZAR 2027',
    lead: 'Tersedia 5 jalur masuk (Reguler, Prestasi, KIP-Kuliah, RPL, dan Pindahan) untuk 7 Fakultas dan 12 Program Studi.',
    primary: { label: 'Daftar PMB Sekarang', to: '/pendidikan#penerimaan' },
    secondary: { label: 'Lihat Fakultas', to: '/fakultas' },
    badge: {
      eyebrow: 'PMB 2027 Dibuka',
      title: 'Pendaftaran Sepenuhnya Daring',
      items: [
        'Jalur Reguler, Prestasi, KIP-Kuliah, RPL & Pindahan',
        'Peluang beasiswa internal & KIP-Kuliah',
        'Simulasi biaya studi transparan per prodi',
      ],
    },
  },
  {
    kicker: 'PRESTASI MAHASISWA UNIZAR',
    titleBefore: 'Tim Mahasiswa Juara ',
    titleHighlight: 'Kompetisi Ilmiah Nasional',
    lead: 'Mahasiswa UNIZAR terus menorehkan prestasi di tingkat regional hingga nasional melalui karya ilmiah, debat, dan inovasi.',
    primary: { label: 'Lihat Prestasi', to: '/mahasiswa-alumni#prestasi' },
    secondary: { label: 'Kabar Kampus', to: '/berita' },
    photo: {
      caption: 'Foto: tim mahasiswa juara di atas panggung',
      variant: 'warm',
    },
  },
  {
    kicker: 'PRESTASI & INOVASI UNIZAR',
    titleBefore: 'Riset & Pengabdian ',
    titleHighlight: 'Berdampak untuk NTB',
    lead: 'Dosen dan mahasiswa UNIZAR aktif meraih hibah penelitian kolaborasi internasional serta mendampingi desa binaan di NTB.',
    primary: { label: 'Jelajahi Riset', to: '/penelitian' },
    secondary: { label: 'Lihat Pengabdian', to: '/pengabdian' },
    photo: {
      caption: 'Foto: kegiatan riset & pengabdian UNIZAR',
      variant: 'sky',
    },
  },
]

// Hero — slider/carousel utama beranda (PMB & Prestasi UNIZAR)
export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)

  const total = SLIDES.length
  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % total)
    }, 5000)
    return () => clearInterval(id)
  }, [paused, total, index])

  const slide = SLIDES[index]

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const diff = touchStartX.current - endX
    if (Math.abs(diff) > 45) {
      if (diff > 0) next()
      else prev()
    }
    touchStartX.current = null
  }

  return (
    <section
      className="hero relative bg-em-900 text-white overflow-hidden"
      data-hero-media="emerald"
      aria-roledescription="carousel"
      aria-label="Sorotan PMB dan Prestasi UNIZAR"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(115deg, rgba(3,41,31,0.96) 0%, rgba(5,59,44,0.82) 45%, rgba(10,107,79,0.35) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="wrap relative z-10 pt-14 pb-12 sm:pt-16 sm:pb-14 lg:pt-[84px] lg:pb-[72px]">
        <div
          key={index}
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] items-center gap-8 lg:gap-10 min-h-[520px] sm:min-h-[500px] lg:min-h-0 lg:h-[400px] animate-fade"
        >
          <div>
            <p className="hero-kicker text-[#9CC9B3] mb-3">{slide.kicker}</p>
            <h1
              className="text-white font-extrabold leading-[1.04] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(34px, 4.8vw, 64px)' }}
            >
              {slide.titleBefore}
              <em className="not-italic text-gold">{slide.titleHighlight}</em>
            </h1>
            <p className="lead text-[#D3EBDF] mt-[18px] max-w-[60ch]">{slide.lead}</p>
            <div className="btn-row mt-7">
              <a href={toHref(slide.primary.to)} className="btn btn-pri">
                <span>{slide.primary.label}</span>
                <ArrowRight size={18} strokeWidth={1.9} />
              </a>
              <a href={toHref(slide.secondary.to)} className="btn btn-ghost">
                <span>{slide.secondary.label}</span>
              </a>
            </div>
          </div>

          {/* Sisi kanan: Foto Prestasi / Kampus atau Card Info PMB (tinggi seragam) */}
          {slide.photo ? (
            <div className="rounded-panel overflow-hidden border border-white/15 shadow-card h-[240px] sm:h-[260px] lg:h-[300px]">
              <PhotoSlot
                variant={slide.photo.variant}
                caption={slide.photo.caption}
                className="w-full h-full"
              />
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-panel p-6 sm:p-7 h-[240px] sm:h-[260px] lg:h-[300px] flex flex-col justify-center">
              <span className="eyebrow text-gold">{slide.badge.eyebrow}</span>
              <h2 className="text-white text-xl font-extrabold mt-1 mb-3 leading-snug">
                {slide.badge.title}
              </h2>
              <ul className="clean grid gap-2.5 text-sm text-[#D3EBDF]">
                {slide.badge.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Kontrol Carousel: Dots + Prev/Next */}
        <div className="flex items-center justify-between gap-4 mt-8 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2" role="tablist" aria-label="Pilih slide">
            {SLIDES.map((s, i) => (
              <button
                key={s.kicker}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}: ${s.kicker}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all border-0 cursor-pointer ${
                  i === index ? 'w-8 bg-gold' : 'w-2.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#9CC9B3] mr-1 tabular-nums">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Slide sebelumnya"
              className="w-9 h-9 rounded-card border border-white/20 bg-white/10 text-white grid place-items-center hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Slide berikutnya"
              className="w-9 h-9 rounded-card border border-white/20 bg-white/10 text-white grid place-items-center hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
