import { useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { AGENDA } from '../../data/content.js'
import { toHref } from '../../lib/router.js'
import AgendaDrawer from './AgendaDrawer.jsx'

const MONTH_MAP = {
  JAN: 0,
  FEB: 1,
  MAR: 2,
  APR: 3,
  MEI: 4,
  JUN: 5,
  JUL: 6,
  AGU: 7,
  AGS: 7,
  SEP: 8,
  OKT: 9,
  NOV: 10,
  DES: 11,
}

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

const DAY_LABELS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

function parseAgendaDate(a) {
  const day = parseInt(a.day, 10) || 1
  const monthKey = (a.month || '').trim().toUpperCase()
  const month = MONTH_MAP[monthKey] ?? 10
  const yearMatch = (a.tanggal || '').match(/\b(20\d{2})\b/)
  const year = yearMatch ? parseInt(yearMatch[1], 10) : 2026
  return { year, month, day, key: `${year}-${month}-${day}` }
}

// AgendaSection — list agenda + CTA PMB 2027 + kalender event tersinkron.
// Klik baris agenda atau tanggal event membuka popup detail agenda (AgendaDrawer).
export default function AgendaSection() {
  const [detail, setDetail] = useState(null)

  const parsedEvents = useMemo(
    () => AGENDA.map((a) => ({ ...a, dateInfo: parseAgendaDate(a) })),
    [],
  )

  const initial = parsedEvents[0]?.dateInfo || { year: 2026, month: 10, day: 20 }
  const [viewYear, setViewYear] = useState(initial.year)
  const [viewMonth, setViewMonth] = useState(initial.month)
  const [selectedDayKey, setSelectedDayKey] = useState(initial.key)

  const eventsByDay = useMemo(() => {
    const map = new Map()
    for (const ev of parsedEvents) {
      const list = map.get(ev.dateInfo.key) || []
      list.push(ev)
      map.set(ev.dateInfo.key, list)
    }
    return map
  }, [parsedEvents])

  const monthEvents = useMemo(
    () => parsedEvents.filter((ev) => ev.dateInfo.year === viewYear && ev.dateInfo.month === viewMonth),
    [parsedEvents, viewYear, viewMonth],
  )

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay() // 0=Sun..6=Sat
    const offset = (firstDay + 6) % 7 // Monday=0..Sunday=6
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
    const cells = []
    for (let i = 0; i < offset; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)
    return cells
  }, [viewYear, viewMonth])

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1)
      setViewMonth(11)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1)
      setViewMonth(0)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  const openAgenda = (a) => {
    const info = parseAgendaDate(a)
    setViewYear(info.year)
    setViewMonth(info.month)
    setSelectedDayKey(info.key)
    setDetail(a)
  }

  const selectedDayEvents = eventsByDay.get(selectedDayKey) || []
  const displayEvents = selectedDayEvents.length > 0 ? selectedDayEvents : monthEvents

  return (
    <section className="sec bg-white">
      <div className="wrap split">
        <div>
          <div className="sec-h">
            <div>
              <span className="eyebrow">Agenda</span>
              <h2>Segera di kampus</h2>
            </div>
          </div>
          <ul className="clean list-none p-0 m-0 grid">
            {AGENDA.map((a, i) => (
              <li
                key={i}
                className="grid items-center gap-4 py-3.5 border-b border-line cursor-pointer transition-colors hover:bg-em-50"
                style={{ gridTemplateColumns: '64px minmax(0,1fr)' }}
                onClick={() => openAgenda(a)}
              >
                <span className="d bg-em-50 rounded-card text-center py-2 font-extrabold text-em-800 leading-[1.1]">
                  {a.day}
                  <small className="block text-[11px] tracking-[0.08em] text-em-700">
                    {a.month}
                  </small>
                </span>
                <div>
                  <button
                    type="button"
                    className="text-left font-[inherit] bg-transparent border-0 p-0 no-underline text-ink hover:text-em-700 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation()
                      openAgenda(a)
                    }}
                  >
                    <b>{a.title}</b>
                  </button>
                  <div className="text-muted text-sm">{a.meta}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="band self-stretch bg-em-800 text-white rounded-panel p-9 flex flex-wrap gap-6 items-center justify-between relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: 'var(--pattern)', opacity: 0.7 }}
            aria-hidden="true"
          />
          <div className="relative min-w-0 flex-1 basis-[200px]">
            <span className="eyebrow text-gold">PMB 2027</span>
            <h2 className="text-white text-[28px]">Mulai perjalananmu di UNIZAR</h2>
            <p className="text-[#D3EBDF] mt-2">
              Lima jalur masuk, beasiswa KIP-Kuliah dan beasiswa internal, serta pendaftaran
              sepenuhnya daring.
            </p>
          </div>
          <a href={toHref('/pendidikan#penerimaan')} className="btn btn-pri relative shrink-0">
            Lihat jalur masuk
            <ArrowRight size={18} strokeWidth={1.9} />
          </a>
        </div>
      </div>

      {/* === Kalender Event Tersinkron === */}
      <div className="wrap mt-8">
        <div className="border border-line rounded-panel bg-paper p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-card bg-em-800 text-white grid place-items-center shrink-0">
                <CalendarDays size={18} strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-[17px] font-extrabold text-em-900 leading-tight">
                  Kalender Event Kampus
                </h3>
                <p className="text-xs text-muted">
                  Klik tanggal bertanda untuk melihat detail agenda
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevMonth}
                aria-label="Bulan sebelumnya"
                className="w-9 h-9 rounded-card border border-line bg-white text-em-800 grid place-items-center hover:bg-em-50 transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="min-w-[130px] text-center font-extrabold text-sm text-em-900">
                {MONTH_NAMES[viewMonth]} {viewYear}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                aria-label="Bulan berikutnya"
                className="w-9 h-9 rounded-card border border-line bg-white text-em-800 grid place-items-center hover:bg-em-50 transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] gap-6 items-start">
            {/* Grid Kalender */}
            <div className="bg-white border border-line rounded-card p-4">
              <div className="grid grid-cols-7 gap-1 mb-2">
                {DAY_LABELS.map((d) => (
                  <div
                    key={d}
                    className="text-center text-[11px] font-bold uppercase tracking-wider text-muted py-1"
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map((day, idx) => {
                  if (!day) return <div key={`empty-${idx}`} className="h-9 sm:h-10" />
                  const key = `${viewYear}-${viewMonth}-${day}`
                  const dayEvents = eventsByDay.get(key) || []
                  const hasEvent = dayEvents.length > 0
                  const isSelected = selectedDayKey === key

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setSelectedDayKey(key)
                        if (dayEvents.length === 1) {
                          setDetail(dayEvents[0])
                        }
                      }}
                      aria-label={
                        hasEvent
                          ? `${day} ${MONTH_NAMES[viewMonth]}: ${dayEvents.map((e) => e.title).join(', ')}`
                          : `${day} ${MONTH_NAMES[viewMonth]}`
                      }
                      className={`relative h-9 sm:h-10 rounded-card text-sm font-bold flex flex-col items-center justify-center transition-colors cursor-pointer border ${
                        isSelected && hasEvent
                          ? 'bg-em-800 text-white border-em-800'
                          : hasEvent
                            ? 'bg-em-50 text-em-900 border-em-700/30 hover:bg-em-100'
                            : isSelected
                              ? 'bg-white text-em-900 border-em-800'
                              : 'bg-transparent text-ink border-transparent hover:bg-paper'
                      }`}
                    >
                      <span>{day}</span>
                      {hasEvent && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                            isSelected ? 'bg-gold' : 'bg-em-700'
                          }`}
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Daftar Event Tersinkron */}
            <div className="grid gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-em-700">
                  {selectedDayEvents.length > 0
                    ? `Agenda ${selectedDayEvents[0].tanggal}`
                    : `Agenda Bulan ${MONTH_NAMES[viewMonth]} ${viewYear}`}
                </span>
                {selectedDayEvents.length > 0 && monthEvents.length > selectedDayEvents.length && (
                  <button
                    type="button"
                    onClick={() => setSelectedDayKey('')}
                    className="text-xs font-bold text-em-700 hover:underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Lihat semua bulan ini
                  </button>
                )}
              </div>

              {displayEvents.length > 0 ? (
                <div className="grid gap-2.5">
                  {displayEvents.map((ev, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => openAgenda(ev)}
                      className="w-full text-left bg-white border border-line rounded-card p-4 flex items-start sm:items-center gap-4 hover:border-em-700/50 hover:shadow-sm transition-all cursor-pointer"
                    >
                      <div className="w-14 shrink-0 bg-em-50 rounded-card py-2 text-center">
                        <b className="block text-lg leading-none text-em-800">{ev.day}</b>
                        <small className="text-[10.5px] font-bold tracking-wider text-em-700">
                          {ev.month}
                        </small>
                      </div>
                      <div className="min-w-0 flex-1">
                        <b className="block text-[15px] text-ink leading-snug">{ev.title}</b>
                        <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                          <MapPin size={13} className="shrink-0 text-em-700" />
                          <span className="truncate">{ev.meta}</span>
                        </span>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-em-700 shrink-0">
                        Detail <ArrowRight size={14} />
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-line rounded-card p-5 text-sm text-muted">
                  Belum ada agenda terjadwal pada bulan {MONTH_NAMES[viewMonth]} {viewYear}.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AgendaDrawer agenda={detail} onClose={() => setDetail(null)} />
    </section>
  )
}
