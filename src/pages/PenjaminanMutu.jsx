import { useEffect, useRef, useState } from "react";
import PageHero from "../components/layout/PageHero.jsx";
import Subnav from "../components/layout/Subnav.jsx";
import Card from "../components/ui/Card.jsx";
import Pill from "../components/ui/Pill.jsx";
import Button from "../components/ui/Button.jsx";
import SmartLink from "../components/ui/SmartLink.jsx";
import {
  ExternalLink,
  Lock,
  LogIn,
  ChevronDown,
  FileText,
  FileDown,
  X,
} from "lucide-react";

// === PPEPP cycle ===
const PPEPP_STEPS = [
  {
    letter: "P",
    label: "Penetapan",
    bg: "#053B2C",
    detail:
      "Menetapkan dan merevisi standar SPMI berdasarkan evaluasi tahun sebelumnya, regulasi, dan masukan pemangku kepentingan.",
    kegiatan: [
      "Revisi dokumen standar",
      "Sosialisasi standar baru",
      "Penetapan SK standar",
    ],
  },
  {
    letter: "P",
    label: "Pelaksanaan",
    bg: "#0A6B4F",
    detail:
      "Seluruh unit kerja menjalankan kegiatan akademik dan non-akademik sesuai standar yang telah ditetapkan.",
    kegiatan: [
      "Implementasi di fakultas & prodi",
      "Monitoring rutin",
      "Pendampingan unit",
    ],
  },
  {
    letter: "E",
    label: "Evaluasi",
    bg: "#8A6A10",
    detail:
      "Evaluasi pelaksanaan standar melalui monev internal dan Audit Mutu Internal (AMI) untuk mengukur capaian.",
    kegiatan: ["Monev tengah tahun", "AMI", "Analisis temuan"],
  },
  {
    letter: "P",
    label: "Pengendalian",
    bg: "#8E1B20",
    detail:
      "Rapat Tinjauan Manajemen (RTM) memutuskan tindakan korektif dan Rencana Tindak Lanjut (RTL) atas temuan evaluasi.",
    kegiatan: [
      "RTM tingkat universitas",
      "Penyusunan RTL",
      "Penugasan penanggung jawab",
    ],
  },
  {
    letter: "P",
    label: "Peningkatan",
    bg: "#064E3B",
    detail:
      "Standar dinaikkan berdasarkan hasil pengendalian agar mutu terus meningkat secara berkelanjutan.",
    kegiatan: [
      "Rekomendasi peningkatan",
      "Target tahun berikutnya",
      "Penyusunan kalender mutu baru",
    ],
  },
];

// === Dokumen SPMI ===
const DOKUMEN_MUTU = [
  {
    title: "Ikhtisar Kebijakan & Standar SPMI",
    small: "Ringkasan publik · 4 halaman",
    label: "Lihat dokumen →",
    locked: false,
  },
  {
    title: "Kebijakan, Manual & Standar SPMI",
    small: "SK [nomor] · v4.0",
    label: "Masuk untuk membuka",
    locked: true,
  },
  {
    title: "Formulir & pendokumentasian",
    small: "Template unit kerja",
    label: "Masuk untuk membuka",
    locked: true,
  },
  {
    title: "Laporan Monev & AMI 2025",
    small: "Akademik dan non-akademik",
    label: "Masuk untuk membuka",
    locked: true,
  },
  {
    title: "Laporan RTM & RTL 2025",
    small: "Keputusan dan status tindak lanjut",
    label: "Masuk untuk membuka",
    locked: true,
  },
  {
    title: "Pedoman AMI & daftar auditor",
    small: "SK penugasan 2026",
    label: "Masuk untuk membuka",
    locked: true,
  },
];

// === Akreditasi institusi & prodi ===
const PRODI_AKR = [
  {
    name: "Pendidikan Dokter",
    jenjang: "S1",
    lembaga: "LAM-PTKes",
    records: [
      {
        from: 2004,
        to: 2008,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 2008,
        to: 2013,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2013,
        to: 2018,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2018,
        to: 2023,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2023,
        to: 2028,
        jenis: "Akreditasi",
        lembaga: "LAM-PTKes",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Profesi Dokter",
    jenjang: "Profesi",
    lembaga: "LAM-PTKes",
    records: [
      {
        from: 2010,
        to: 2014,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 2014,
        to: 2019,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2019,
        to: 2024,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2024,
        to: 2029,
        jenis: "Akreditasi",
        lembaga: "LAM-PTKes",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Teknik Sipil",
    jenjang: "S1",
    lembaga: "LAM Teknik",
    records: [
      {
        from: 1981,
        to: 1998,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 1998,
        to: 2003,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2003,
        to: 2008,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2008,
        to: 2013,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2013,
        to: 2018,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2018,
        to: 2023,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2023,
        to: 2028,
        jenis: "Akreditasi",
        lembaga: "LAM Teknik",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Ilmu Komputer",
    jenjang: "S1",
    lembaga: "LAM INFOKOM",
    records: [
      {
        from: 2022,
        to: 2026,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 2026,
        to: 2031,
        jenis: "Akreditasi",
        lembaga: "LAM INFOKOM",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Ilmu Hukum",
    jenjang: "S1",
    lembaga: "BAN-PT",
    records: [
      {
        from: 1981,
        to: 1998,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 1998,
        to: 2003,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2003,
        to: 2008,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2008,
        to: 2013,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2013,
        to: 2018,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2018,
        to: 2023,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2023,
        to: 2028,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Akuntansi",
    jenjang: "S1",
    lembaga: "LAMEMBA",
    records: [
      {
        from: 2016,
        to: 2020,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 2020,
        to: 2025,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2025,
        to: 2030,
        jenis: "Akreditasi",
        lembaga: "LAMEMBA",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Ekonomi Pembangunan",
    jenjang: "S1",
    lembaga: "LAMEMBA",
    records: [
      {
        from: 1981,
        to: 1998,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 1998,
        to: 2003,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2003,
        to: 2008,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2008,
        to: 2013,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2013,
        to: 2018,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2018,
        to: 2023,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2023,
        to: 2028,
        jenis: "Akreditasi",
        lembaga: "LAMEMBA",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Agribisnis",
    jenjang: "S1",
    lembaga: "BAN-PT",
    records: [
      {
        from: 1981,
        to: 1998,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 1998,
        to: 2003,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2003,
        to: 2008,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2008,
        to: 2013,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2013,
        to: 2018,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2018,
        to: 2023,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2023,
        to: 2028,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Agroekoteknologi",
    jenjang: "S1",
    lembaga: "BAN-PT",
    records: [
      {
        from: 2020,
        to: 2024,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 2024,
        to: 2029,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Biologi",
    jenjang: "S1",
    lembaga: "LAMSAMA",
    records: [
      {
        from: 1992,
        to: 1998,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
      {
        from: 1998,
        to: 2003,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2003,
        to: 2008,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2008,
        to: 2013,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2013,
        to: 2018,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2018,
        to: 2023,
        jenis: "Akreditasi",
        lembaga: "BAN-PT",
        status: "[peringkat]",
      },
      {
        from: 2023,
        to: 2028,
        jenis: "Akreditasi",
        lembaga: "LAMSAMA",
        status: "[peringkat]",
      },
    ],
  },
  {
    name: "Ekonomi Syariah",
    jenjang: "S1",
    lembaga: "LAMEMBA",
    records: [
      {
        from: 2023,
        to: 2030,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
    ],
  },
  {
    name: "Manajemen Bisnis Syariah",
    jenjang: "S1",
    lembaga: "LAMEMBA",
    records: [
      {
        from: 2023,
        to: 2030,
        jenis: "Izin / status terdaftar",
        lembaga: "Kementerian",
        status: "SK izin",
      },
    ],
  },
];

const INSTITUSI_AKR = [
  {
    from: 1981,
    to: 1984,
    jenis: "Pendirian",
    lembaga: "Yayasan",
    status: "SK 01/YPLA/1981",
  },
  {
    from: 1984,
    to: 2013,
    jenis: "Status terdaftar",
    lembaga: "Mendikbud",
    status: "SK 0378/0/1984",
  },
  {
    from: 2013,
    to: 2018,
    jenis: "Akreditasi institusi",
    lembaga: "BAN-PT",
    status: "[peringkat]",
  },
  {
    from: 2018,
    to: 2023,
    jenis: "Akreditasi institusi",
    lembaga: "BAN-PT",
    status: "[peringkat]",
  },
  {
    from: 2023,
    to: 2028,
    jenis: "Akreditasi institusi",
    lembaga: "BAN-PT",
    status: "[peringkat]",
  },
];

function PpeppDrawer({ step, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!step) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [step, onClose]);

  if (!step) return null;

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="pd"
        role="dialog"
        aria-modal="true"
        aria-label={`${step.letter} · ${step.label}`}
      >
        <div className="pd-head" style={{ background: step.bg }}>
          <span className="eyebrow" style={{ color: "#f2c230" }}>
            Siklus PPEPP
          </span>
          <h3>
            {step.letter} · {step.label}
          </h3>
          <button
            ref={closeRef}
            type="button"
            className="pd-close"
            onClick={onClose}
            aria-label="Tutup detail PPEPP"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <p className="pd-bio">{step.detail}</p>
          <p
            style={{
              marginTop: "10px",
              color: "var(--muted)",
              fontSize: "14px",
            }}
          >
            {step.small}
          </p>
          <div className="pd-sec" style={{ marginTop: "18px" }}>
            <h4>Kegiatan</h4>
            <ul
              className="clean"
              style={{ display: "grid", gap: "8px", marginTop: "8px" }}
            >
              {(step.kegiatan || []).map((k) => (
                <li
                  key={k}
                  style={{
                    padding: "12px 14px",
                    background: "#f1f7f3",
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  {k}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function DocDrawer({ doc, onClose }) {
  const closeRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!doc) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const salinTautan = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const riwayat = doc.riwayat || [];

  return (
    <>
      <div className="pd-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="pd pd--wide"
        role="dialog"
        aria-modal="true"
        aria-label={doc.title}
      >
        <div className="pd-head">
          <span className="eyebrow" style={{ color: "#f2c230" }}>
            {doc.eyebrow || "Akreditasi · Publik"}
          </span>
          <h3>{doc.title}</h3>
          <button
            ref={closeRef}
            type="button"
            className="pd-close"
            onClick={onClose}
            aria-label="Tutup dokumen"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>
        <div className="pd-body">
          <div className="pd-doc-grid">
            <div className="pd-doc">
              <img src="/logo.png" alt="Logo UNIZAR" />
              <b>{doc.title}</b>
              <div className="pd-doc-lines" aria-hidden="true">
                <span style={{ width: "88%" }} />
                <span style={{ width: "72%" }} />
                <span style={{ width: "80%" }} />
                <span style={{ width: "62%" }} />
              </div>
              <small>Pratinjau dokumen</small>
            </div>
            <div>
              <dl className="pd-meta">
                {doc.meta ? (
                  doc.meta.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))
                ) : (
                  <>
                    <div>
                      <dt>Keterangan</dt>
                      <dd>{doc.keterangan}</dd>
                    </div>
                    <div>
                      <dt>Nomor SK</dt>
                      <dd>{doc.nomor}</dd>
                    </div>
                    <div>
                      <dt>Masa berlaku</dt>
                      <dd>{doc.berlaku}</dd>
                    </div>
                    <div>
                      <dt>Peringkat</dt>
                      <dd>{doc.peringkat}</dd>
                    </div>
                    <div>
                      <dt>Status</dt>
                      <dd>{doc.status}</dd>
                    </div>
                    <div>
                      <dt>Akses</dt>
                      <dd>{doc.akses}</dd>
                    </div>
                  </>
                )}
              </dl>
              <div className="pd-sec">
                <h4>{doc.riwayatTitle || "Riwayat sertifikat"}</h4>
                <ul className="clean">
                  {riwayat.map((r, i) => (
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
                  {copied ? "Tautan disalin ✓" : "Salin tautan"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function LoginPopup({ onClose }) {
  const closeRef = useRef(null);
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="pop-root">
      <div className="pop-backdrop" onClick={onClose} />
      <aside
        className="pop"
        role="dialog"
        aria-modal="true"
        aria-label="Masuk untuk membuka dokumen"
      >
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
              background: "#f1f7f3",
              borderRadius: "12px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "linear-gradient(140deg, #0a6b4f, #064e3b)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Lock size={22} color="#f2c230" />
            </div>
            <div>
              <b style={{ fontSize: "16px", color: "var(--ink)" }}>
                Dokumen inti SPMI &amp; audit terbatas
              </b>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "14px",
                  marginTop: "4px",
                }}
              >
                Dokumen ini hanya dapat diakses oleh sivitas, pimpinan, dan
                asesor yang berwenang.
              </p>
            </div>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div>
              <label
                htmlFor="pm-login-id"
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--ink)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                NIP / Username
              </label>
              <input
                id="pm-login-id"
                type="text"
                placeholder="Masukkan NIP atau username"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  border: "1.5px solid var(--line)",
                  borderRadius: "10px",
                  fontSize: "15px",
                  fontFamily: "inherit",
                  outline: "none",
                }}
              />
            </div>
            <div>
              <label
                htmlFor="pm-login-pwd"
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--ink)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Kata sandi
              </label>
              <input
                id="pm-login-pwd"
                type="password"
                placeholder="Masukkan kata sandi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  border: "1.5px solid var(--line)",
                  borderRadius: "10px",
                  fontSize: "15px",
                  fontFamily: "inherit",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <button
            type="button"
            className="btn btn-dark"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={() =>
              alert(
                "Fitur login belum tersedia. Hubungi administrator untuk informasi lebih lanjut.",
              )
            }
          >
            <LogIn size={18} />
            Masuk
          </button>
        </div>
      </aside>
    </div>
  );
}

export default function PenjaminanMutu() {
  const [ppeppDetail, setPpeppDetail] = useState(null);
  const [docDetail, setDocDetail] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const openMutuDoc = (d) => {
    if (d.locked) {
      setShowLogin(true);
      return;
    }
    setDocDetail({
      title: d.title,
      eyebrow: "BPM · Publik",
      riwayatTitle: "Riwayat versi",
      meta: [
        ["Unit", "Badan Penjaminan Mutu (BPM)"],
        ["Keterangan", d.small],
        ["Nomor", "SK [nomor]"],
        ["Tanggal penetapan", "[tanggal]"],
        ["Status", "Berlaku"],
        ["Akses", "Publik"],
      ],
      riwayat: [
        { versi: "[v terbaru]", desc: "Berlaku sejak [tanggal]" },
        { versi: "[v sebelumnya]", desc: "Diganti setelah evaluasi dan RTM" },
      ],
    });
  };

  const openInstitusiCert = () => {
    setDocDetail({
      title: "Sertifikat Akreditasi Institusi UNIZAR",
      eyebrow: "BAN-PT · Publik",
      keterangan: "Akreditasi Perguruan Tinggi (APT) · BAN-PT",
      nomor: "SK [nomor]",
      berlaku: "Sampai [tanggal]",
      peringkat: "[status sesuai SK BAN-PT]",
      status: "Berlaku",
      akses: "Publik",
      riwayat: [
        { versi: "[SK terbaru]", desc: "Berlaku sampai [tanggal]" },
        { versi: "[SK sebelumnya]", desc: "Periode akreditasi sebelumnya" },
      ],
    });
  };

  const openProdiCert = (p, latest) => {
    setDocDetail({
      title: `Sertifikat Akreditasi ${p.name}`,
      eyebrow: `${p.lembaga} · Publik`,
      keterangan: `Program Studi ${p.name} (${p.jenjang}) · ${p.lembaga}`,
      nomor: "SK [nomor]",
      berlaku: `${latest.from} – ${latest.to}`,
      peringkat: latest.status,
      status: "Berlaku",
      akses: "Publik",
      riwayat: p.records
        .slice()
        .reverse()
        .map((r) => ({
          versi: `${r.from}–${r.to}`,
          desc: `${r.lembaga} · ${r.status}`,
        })),
    });
  };

  const openArchiveDoc = (label, record, recordsList) => {
    const list = recordsList || [record];
    setDocDetail({
      title: `Sertifikat ${record.jenis} — ${label}`,
      eyebrow: `${record.lembaga} · Arsip`,
      keterangan: `${label} · ${record.jenis} (${record.lembaga})`,
      nomor: "SK [nomor]",
      berlaku: `${record.from} – ${record.to}`,
      peringkat: record.status,
      status: record.to >= 2026 ? "Berlaku" : "Arsip",
      akses: "Publik",
      riwayat: list
        .slice()
        .reverse()
        .map((r) => ({
          versi: `${r.from}–${r.to}`,
          desc: `${r.lembaga} · ${r.status}`,
        })),
    });
  };

  // === Arsip form state ===
  const ARCHIVE_GROUPS = [
    { name: "Institusi (Perguruan Tinggi)", records: INSTITUSI_AKR },
    ...PRODI_AKR,
  ];

  const findArchiveResult = (prodiName, year) => {
    const group = ARCHIVE_GROUPS.find((p) => p.name === prodiName);
    if (!group || !year) return null;
    const record = group.records
      .slice()
      .reverse()
      .find((r) => year >= r.from && year <= r.to);
    if (!record) {
      return {
        prodi: group.name,
        year,
        notFound: true,
        records: group.records,
      };
    }
    return { prodi: group.name, year, record, records: group.records };
  };

  const [akrProdi, setAkrProdi] = useState(PRODI_AKR[0].name);
  const [akrYear, setAkrYear] = useState(2015);
  const [akrResult, setAkrResult] = useState(() =>
    findArchiveResult(PRODI_AKR[0].name, 2015),
  );

  const handleAkrProdiChange = (nextProdi) => {
    setAkrProdi(nextProdi);
    setAkrResult(findArchiveResult(nextProdi, akrYear));
  };

  const handleAkrYearChange = (val) => {
    const num = Number(val) || 0;
    setAkrYear(num);
    if (num >= 1981) {
      setAkrResult(findArchiveResult(akrProdi, num));
    } else {
      setAkrResult(null);
    }
  };

  function handleAkrSubmit(e) {
    e.preventDefault();
    const res = findArchiveResult(akrProdi, akrYear);
    setAkrResult(res);
    if (res && !res.notFound) {
      openArchiveDoc(res.prodi, res.record, res.records);
    }
  }

  return (
    <div className="page animate-fade">
      <PageHero
        title="Penjaminan Mutu"
        description="Sistem mutu yang berjalan sepanjang tahun: menetapkan, melaksanakan, mengevaluasi, mengendalikan, dan meningkatkan."
        crumbs={[
          { label: "Beranda", to: "/beranda" },
          { label: "Penjaminan Mutu" },
        ]}
        photoCaption="Foto: rapat tinjauan manajemen"
        extra={
          <Button variant="ghost" href="#" title="Alamat website menyusul">
            Website BPM{" "}
            <ExternalLink
              style={{ width: 16, height: 16 }}
              aria-hidden="true"
            />
          </Button>
        }
      />
      <Subnav
        items={[
          { id: "penjaminan-mutu--tentang", label: "Kalender Mutu" },
          { id: "penjaminan-mutu--dokumen", label: "Dokumen & Audit" },
          { id: "penjaminan-mutu--akreditasi", label: "Akreditasi" },
          { id: "penjaminan-mutu--bukti", label: "Peta Bukti" },
        ]}
      />

      {/* === Kalender Mutu (PPEPP) === */}
      <section
        className="sec"
        id="penjaminan-mutu--tentang"
        data-t="Kalender Mutu"
      >
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Siklus PPEPP</span>
              <h2>Kalender mutu 2026</h2>
              <p>Setiap tahap tercatat waktunya dan hasilnya dapat dilihat.</p>
            </div>
          </div>

          <div
            className="ppepp"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: "14px",
            }}
          >
            {PPEPP_STEPS.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPpeppDetail(s)}
                aria-haspopup="dialog"
                aria-label={`Detail ${s.label}`}
                style={{
                  background: s.bg,
                  color: "#fff",
                  borderRadius: "14px",
                  padding: "18px 20px",
                  display: "grid",
                  gap: "4px",
                  textAlign: "left",
                  cursor: "pointer",
                  border: "2px solid transparent",
                }}
              >
                <b style={{ fontSize: "28px", lineHeight: 1 }}>{s.letter}</b>
                <span style={{ fontWeight: 800, fontSize: "16px" }}>
                  {s.label}
                </span>
                <small style={{ color: "#DCEFE5", fontSize: "13px" }}>
                  {s.small}
                </small>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* === Dokumen SPMI & Audit === */}
      <section
        className="sec"
        id="penjaminan-mutu--dokumen"
        data-t="Dokumen & Audit"
      >
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Dokumen mutu</span>
              <h2>Dokumen SPMI &amp; hasil audit</h2>
              <p>
                Dokumen inti dapat dibuka oleh sivitas dan asesor setelah masuk.
                Publik dapat membaca ikhtisarnya.
              </p>
            </div>
          </div>

          <ul
            className="clean"
            style={{
              display: "grid",
              gap: "0",
              background: "#fff",
              border: "1px solid #DCE6E0",
              borderRadius: "14px",
              overflow: "hidden",
            }}
          >
            {DOKUMEN_MUTU.map((d, i) => (
              <li
                key={d.title}
                className="doc"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "14px",
                  padding: "16px 22px",
                  borderBottom:
                    i < DOKUMEN_MUTU.length - 1 ? "1px solid #E8EFEB" : "none",
                }}
              >
                <div style={{ display: "grid", gap: "2px" }}>
                  <b style={{ color: "#13231c" }}>{d.title}</b>
                  <small style={{ color: "#4A5E55" }}>{d.small}</small>
                </div>
                {d.locked ? (
                  <button
                    type="button"
                    onClick={() => openMutuDoc(d)}
                    className="lock inline-flex items-center gap-1 text-muted text-sm font-bold"
                    aria-label={`${d.label} (perlu masuk)`}
                    style={{
                      background: "transparent",
                      border: 0,
                      padding: 0,
                      cursor: "pointer",
                      font: "inherit",
                      color: "var(--red-ink)",
                    }}
                  >
                    <Lock
                      style={{ width: 14, height: 14 }}
                      aria-hidden="true"
                    />{" "}
                    {d.label}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openMutuDoc(d)}
                    className="text-em-700 text-sm font-bold"
                    style={{
                      background: "transparent",
                      border: 0,
                      padding: 0,
                      cursor: "pointer",
                      font: "inherit",
                      color: "#0a6b4f",
                    }}
                  >
                    {d.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* === Akreditasi === */}
      <section
        className="sec"
        id="penjaminan-mutu--akreditasi"
        data-t="Akreditasi"
      >
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Akreditasi</span>
              <h2>Akreditasi institusi &amp; program studi</h2>
              <p>
                Diambil dari BAN-PT, LAM, dan PD Dikti. Setiap baris menampilkan
                nomor SK, masa berlaku, dan sertifikat.
              </p>
            </div>
          </div>

          {/* Institusi */}
          <div
            className="slim"
            style={{
              marginBottom: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              flexWrap: "wrap",
              background: "#F1F7F3",
              borderRadius: "14px",
              padding: "16px 22px",
            }}
          >
            <p style={{ margin: 0 }}>
              <b style={{ color: "#13231c" }}>Akreditasi institusi:</b> [status
              sesuai SK BAN-PT] · SK [nomor] · berlaku sampai [tanggal]
            </p>
            <Button variant="line" asButton onClick={openInstitusiCert}>
              Sertifikat{" "}
              <FileText style={{ width: 16, height: 16 }} aria-hidden="true" />
            </Button>
          </div>

          {/* Tabel akreditasi prodi terkini */}
          <div
            className="tbl-wrap"
            style={{
              border: "1px solid #DCE6E0",
              borderRadius: "14px",
              overflow: "hidden",
              overflowX: "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "15px",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#fff",
                    color: "#064E3B",
                    textAlign: "left",
                  }}
                >
                  {[
                    "Program studi",
                    "Jenjang",
                    "Lembaga",
                    "Peringkat",
                    "Berlaku sampai",
                    "Sertifikat",
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "12px 14px",
                        fontSize: "13px",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "#064E3B",
                        background: "#fff",
                        borderBottom: "2px solid #DCE6E0",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRODI_AKR.map((p) => {
                  const latest = p.records[p.records.length - 1];
                  return (
                    <tr
                      key={p.name}
                      style={{
                        borderBottom: "1px solid #E8EFEB",
                        color: "#13231c",
                      }}
                    >
                      <td style={{ padding: "12px 14px" }}>
                        <b>{p.name}</b>
                      </td>
                      <td style={{ padding: "12px 14px" }}>{p.jenjang}</td>
                      <td style={{ padding: "12px 14px" }}>{p.lembaga}</td>
                      <td style={{ padding: "12px 14px" }}>{latest.status}</td>
                      <td style={{ padding: "12px 14px" }}>{latest.to}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <button
                          type="button"
                          onClick={() => openProdiCert(p, latest)}
                          className="text-em-700 font-bold"
                          style={{
                            background: "transparent",
                            border: 0,
                            padding: 0,
                            cursor: "pointer",
                            font: "inherit",
                            color: "#0a6b4f",
                          }}
                        >
                          Lihat →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="note" style={{ marginTop: "12px" }}>
            Nama lembaga akreditasi pada tabel ini masih contoh. Isi sesuai SK
            yang berlaku untuk tiap prodi.
          </p>

          {/* Arsip sertifikat akreditasi */}
          <div
            id="penjaminan-mutu--arsip"
            style={{ marginTop: "44px", scrollMarginTop: "150px" }}
          >
            <span className="eyebrow">Arsip</span>
            <h3 style={{ fontSize: "26px", margin: "6px 0 8px" }}>
              Arsip sertifikat akreditasi
            </h3>
            <p className="muted" style={{ maxWidth: "64ch" }}>
              Seluruh sertifikat sejak UNIZAR berdiri. Alumni dapat langsung
              mengunduh sertifikat yang berlaku saat mereka lulus.
            </p>

            {/* Form pencarian */}
            <form
              className="card akr-find"
              onSubmit={handleAkrSubmit}
              style={{
                marginTop: "18px",
                display: "grid",
                gap: "14px",
              }}
            >
              <h3>Cari sertifikat berdasarkan tahun lulus</h3>
              <div
                className="toolbar"
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  alignItems: "flex-end",
                  margin: 0,
                }}
              >
                <div
                  className="field"
                  style={{ display: "grid", gap: "6px", flex: "1 1 220px" }}
                >
                  <label htmlFor="akr-p">Program studi</label>
                  <select
                    id="akr-p"
                    value={akrProdi}
                    onChange={(e) => handleAkrProdiChange(e.target.value)}
                    style={{
                      padding: "10px 12px",
                      border: "1px solid #DCE6E0",
                      borderRadius: "14px",
                      fontSize: "15px",
                      background: "#fff",
                      color: "#13231c",
                    }}
                  >
                    {ARCHIVE_GROUPS.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div
                  className="field"
                  style={{ display: "grid", gap: "6px", flex: "0 1 180px" }}
                >
                  <label htmlFor="akr-y">Tahun lulus</label>
                  <input
                    id="akr-y"
                    type="number"
                    min={1981}
                    max={2029}
                    value={akrYear || ""}
                    onChange={(e) => handleAkrYearChange(e.target.value)}
                    inputMode="numeric"
                    style={{
                      padding: "10px 12px",
                      border: "1px solid #DCE6E0",
                      borderRadius: "14px",
                      fontSize: "15px",
                      background: "#fff",
                      color: "#13231c",
                    }}
                  />
                </div>
                <Button variant="dark" asButton type="submit">
                  Tampilkan sertifikat
                </Button>
              </div>

              {/* Hasil pencarian */}
              <div className="akr-result" aria-live="polite">
                {akrResult === null ? (
                  <span className="muted" style={{ fontSize: "14px" }}>
                    Pilih program studi dan tahun lulus, lalu tekan tombol di
                    atas.
                  </span>
                ) : akrResult.notFound ? (
                  <span
                    style={{
                      fontSize: "14px",
                      color: "#8E1B20",
                      fontWeight: 700,
                    }}
                  >
                    Tidak ada sertifikat untuk <b>{akrResult.prodi}</b> pada
                    tahun lulus <b>{akrResult.year}</b>. Periksa kembali tahun
                    yang dimasukkan.
                  </span>
                ) : (
                  <>
                    <div style={{ display: "grid", gap: "2px" }}>
                      <b style={{ color: "#13231c", fontSize: "15px" }}>
                        {akrResult.prodi} · lulus {akrResult.year}
                      </b>
                      <span style={{ color: "#4A5E55", fontSize: "14px" }}>
                        Berlaku {akrResult.record.from}–{akrResult.record.to} ·{" "}
                        {akrResult.record.jenis} · {akrResult.record.lembaga} ·{" "}
                        {akrResult.record.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openArchiveDoc(
                          akrResult.prodi,
                          akrResult.record,
                          akrResult.records,
                        )
                      }
                      className="text-em-800 font-extrabold text-sm inline-flex items-center gap-1"
                      style={{
                        background: "transparent",
                        border: 0,
                        padding: 0,
                        cursor: "pointer",
                        font: "inherit",
                        color: "#064E3B",
                      }}
                    >
                      Unduh sertifikat →
                    </button>
                  </>
                )}
              </div>
            </form>

            {/* Daftar arsip per kategori */}
            <div style={{ marginTop: "20px", display: "grid", gap: "10px" }}>
              {/* Institusi */}
              <details
                className="crit"
                style={{
                  border: "1px solid #DCE6E0",
                  borderRadius: "14px",
                  background: "#fff",
                  overflow: "hidden",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    listStyle: "none",
                    padding: "16px 22px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "14px",
                  }}
                >
                  <span>
                    <b>Institusi (Perguruan Tinggi)</b>
                    <br />
                    <small style={{ color: "#4A5E55" }}>
                      {INSTITUSI_AKR.length} dokumen · sejak{" "}
                      {INSTITUSI_AKR[0].from}
                    </small>
                  </span>
                  <ChevronDown
                    style={{ width: 18, height: 18, color: "#4A5E55" }}
                    aria-hidden="true"
                  />
                </summary>
                <div
                  className="tbl-wrap"
                  style={{
                    border: "0",
                    borderTop: "1px solid #DCE6E0",
                    borderRadius: "0",
                    overflowX: "auto",
                  }}
                >
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "14.5px",
                    }}
                  >
                    <thead>
                      <tr style={{ background: "#F1F7F3", textAlign: "left" }}>
                        {[
                          "Periode",
                          "Jenis",
                          "Lembaga",
                          "Status",
                          "Nomor SK",
                          "Sertifikat",
                        ].map((h) => (
                          <th
                            key={h}
                            style={{
                              padding: "10px 12px",
                              fontSize: "12px",
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                              color: "#4A5E55",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {INSTITUSI_AKR.map((r, i) => {
                        const isLatest = i === INSTITUSI_AKR.length - 1;
                        return (
                          <tr
                            key={i}
                            style={{
                              borderBottom: "1px solid #E8EFEB",
                              color: "#13231c",
                            }}
                          >
                            <td style={{ padding: "10px 12px" }}>
                              {r.from}–{r.to}{" "}
                              {isLatest && (
                                <Pill className="ml-2 text-[10.5px]">
                                  Terkini
                                </Pill>
                              )}
                            </td>
                            <td style={{ padding: "10px 12px" }}>{r.jenis}</td>
                            <td style={{ padding: "10px 12px" }}>
                              {r.lembaga}
                            </td>
                            <td style={{ padding: "10px 12px" }}>{r.status}</td>
                            <td style={{ padding: "10px 12px" }}>SK [nomor]</td>
                            <td style={{ padding: "10px 12px" }}>
                              <button
                                type="button"
                                onClick={() =>
                                  openArchiveDoc(
                                    "Institusi (Perguruan Tinggi)",
                                    r,
                                    INSTITUSI_AKR,
                                  )
                                }
                                className="text-em-700 font-bold"
                                style={{
                                  background: "transparent",
                                  border: 0,
                                  padding: 0,
                                  cursor: "pointer",
                                  font: "inherit",
                                  color: "#0a6b4f",
                                }}
                              >
                                Lihat →
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </details>

              {/* Tiap prodi */}
              {PRODI_AKR.map((p) => (
                <details
                  key={p.name}
                  className="crit"
                  style={{
                    border: "1px solid #DCE6E0",
                    borderRadius: "14px",
                    background: "#fff",
                    overflow: "hidden",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      listStyle: "none",
                      padding: "16px 22px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "14px",
                    }}
                  >
                    <span>
                      <b>{p.name}</b>
                      <br />
                      <small style={{ color: "#4A5E55" }}>
                        {p.records.length} dokumen · sejak {p.records[0].from}
                      </small>
                    </span>
                    <ChevronDown
                      style={{ width: 18, height: 18, color: "#4A5E55" }}
                      aria-hidden="true"
                    />
                  </summary>
                  <div
                    className="tbl-wrap"
                    style={{
                      border: "0",
                      borderTop: "1px solid #DCE6E0",
                      borderRadius: "0",
                      overflowX: "auto",
                    }}
                  >
                    <table
                      style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        fontSize: "14.5px",
                      }}
                    >
                      <thead>
                        <tr
                          style={{ background: "#F1F7F3", textAlign: "left" }}
                        >
                          {[
                            "Periode",
                            "Jenis",
                            "Lembaga",
                            "Status",
                            "Nomor SK",
                            "Sertifikat",
                          ].map((h) => (
                            <th
                              key={h}
                              style={{
                                padding: "10px 12px",
                                fontSize: "12px",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                color: "#4A5E55",
                              }}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {p.records.map((r, i) => {
                          const isLatest = i === p.records.length - 1;
                          return (
                            <tr
                              key={i}
                              style={{
                                borderBottom: "1px solid #E8EFEB",
                                color: "#13231c",
                              }}
                            >
                              <td style={{ padding: "10px 12px" }}>
                                {r.from}–{r.to}{" "}
                                {isLatest && (
                                  <Pill className="text-[10.5px]">Terkini</Pill>
                                )}
                              </td>
                              <td style={{ padding: "10px 12px" }}>
                                {r.jenis}
                              </td>
                              <td style={{ padding: "10px 12px" }}>
                                {r.lembaga}
                              </td>
                              <td style={{ padding: "10px 12px" }}>
                                {r.status}
                              </td>
                              <td style={{ padding: "10px 12px" }}>
                                SK [nomor]
                              </td>
                              <td style={{ padding: "10px 12px" }}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openArchiveDoc(
                                      `${p.name} (${p.jenjang})`,
                                      r,
                                      p.records,
                                    )
                                  }
                                  className="text-em-700 font-bold"
                                  style={{
                                    background: "transparent",
                                    border: 0,
                                    padding: 0,
                                    cursor: "pointer",
                                    font: "inherit",
                                    color: "#0a6b4f",
                                  }}
                                >
                                  Lihat →
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </details>
              ))}
            </div>
          </div>

          <p className="note" style={{ marginTop: "12px" }}>
            Periode pada arsip ini masih contoh untuk memperlihatkan pola.
            BAN-PT berdiri tahun 1994, sehingga dokumen sebelum masa itu berupa
            SK pendirian atau status terdaftar.
          </p>
        </div>
      </section>

      {/* === Peta Bukti BAN-PT (link) === */}
      <section className="sec" id="penjaminan-mutu--bukti" data-t="Peta Bukti">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <span className="eyebrow">Untuk asesor</span>
              <h2>Peta Bukti BAN-PT</h2>
            </div>
          </div>

          <div
            className="band"
            style={{
              padding: "32px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h2 style={{ color: "#fff" }}>
                39 indikator IAPT 4.1, satu halaman
              </h2>
              <p style={{ color: "#DCEFE5", marginTop: "6px" }}>
                Setiap indikator menautkan langsung ke bagian website atau
                dokumen yang menjadi buktinya.
              </p>
            </div>
            <Button variant="pri" href="/peta-bukti">
              Buka Peta Bukti →
            </Button>
          </div>
        </div>
      </section>
      <PpeppDrawer step={ppeppDetail} onClose={() => setPpeppDetail(null)} />
      <DocDrawer doc={docDetail} onClose={() => setDocDetail(null)} />
      {showLogin && <LoginPopup onClose={() => setShowLogin(false)} />}
    </div>
  );
}
