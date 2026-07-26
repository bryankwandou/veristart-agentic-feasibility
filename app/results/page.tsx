'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import InstrumentDial from '@/components/InstrumentDial'
import WeightedFeasibilityBar from '@/components/WeightedFeasibilityBar'
import InkModeToggle from '@/components/InkModeToggle'

const DEMO_SCORES = [78, 64, 52, 71, 60, 73, 81]

const SCORE_DETAILS = [
  { code: 'MKT', name: 'Validasi Pasar', weight: 20, score: 78, zone: 'GO', desc: 'Ukuran pasar memadai dengan laju pertumbuhan tahunan (CAGR) positif di atas rata-rata industri.' },
  { code: 'BM', name: 'Model Bisnis (BMC)', weight: 18, score: 64, zone: 'CONDITIONAL', desc: 'Struktur pendapatan membutuhkan diversifikasi saluran agar tidak terikat pada satu platform tunggal.' },
  { code: 'RSK', name: 'Profil Risiko', weight: 17, score: 52, zone: 'REVISI', desc: 'Risiko operasional dan regulasi cukup signifikan; diperlukan prosedur mitigasi dan pencatatan kepatuhan hukum.' },
  { code: 'CA', name: 'Posisi Kompetitif', weight: 15, score: 71, zone: 'CONDITIONAL', desc: 'Diferensiasi fitur terdefinisi dengan jelas, namun mudah direplikasi oleh kompetitor besar dalam 6-12 bulan.' },
  { code: 'FIN', name: 'Keberlanjutan Finansial', weight: 12, score: 60, zone: 'CONDITIONAL', desc: 'Prospek arus kas positif pada bulan ke-14; kebutuhan modal awal mendekati batas atas anggaran pengembang.' },
  { code: 'DEM', name: 'Validasi Demand', weight: 10, score: 73, zone: 'CONDITIONAL', desc: 'Analisis sentimen pada diskusi publik menunjukkan tingkat percakapan tinggi terkait masalah yang dipecahkan.' },
  { code: 'REG', name: 'Kelayakan Regulasi', weight: 8, score: 81, zone: 'GO', desc: 'Tidak ada larangan hukum secara eksplisit; kepatuhan terhadap undang-undang perlindungan data pribadi terpenuhi.' },
]

const BMC_RESULT = [
  {
    key: 'vp',
    label: 'Value Propositions',
    col: 'col-span-2',
    items: [
      'Sistem otomatisasi analisis kelayakan startup berbasis 9 agen kecerdasan buatan.',
      'Efisiensi waktu evaluasi dari minggu menjadi hitungan detik dengan akurasi terkalibrasi akademis.',
      'Output terstruktur dalam format Business Model Canvas dan indikator mitigasi risiko.'
    ]
  },
  {
    key: 'cs',
    label: 'Customer Segments',
    col: '',
    items: [
      'Calon pendiri startup dan mahasiswa kewirausahaan.',
      'Inkubator bisnis kampus dan akselerator tahap awal.',
      'Komite penilai kreativitas dan inovasi perguruan tinggi.'
    ]
  },
  {
    key: 'rs',
    label: 'Revenue Streams',
    col: '',
    items: [
      'Model lisensi institusional untuk perguruan tinggi dan inkubator (B2B).',
      'Akses gratis untuk fitur dasar analisis mandiri.',
      'Layanan konsultasi lanjutan berbasis laporan kelayakan teknis.'
    ]
  },
  {
    key: 'ch',
    label: 'Channels',
    col: '',
    items: [
      'Aplikasi berbasis web yang dapat diakses langsung oleh penguji dan pengguna.',
      'Integrasi dengan kurikulum kewirausahaan dan mata kuliah inkubasi digital.',
      'Publikasi jurnal penelitian dan seminar presentasi ilmiah.'
    ]
  },
  {
    key: 'kr',
    label: 'Key Resources',
    col: '',
    items: [
      'Arsitektur prompt dan kalibrasi bobot matematika pada 9 agen AI.',
      'Infrastruktur server serverless dengan latensi pemrosesan minimum.',
      'Metodologi penelitian saintifik yang tervalidasi pakar domain (CVI > 0,8).'
    ]
  },
]

const COMPETITORS = [
  { name: 'Konsultasi Konvensional', threat: 'Rendah', model: 'Jasa Advisory Luring', diff: 'Biaya tinggi (Rp15-50 juta), durasi analisis membutuhkan waktu 2 hingga 4 minggu kerja.' },
  { name: 'Template Generator Statis', threat: 'Sedang', model: 'Formulir Digital Tanpa Verifikasi', diff: 'Tidak memiliki validasi silang antar parameter bisnis; skor hanya berupa kalkulasi aritmatika sederhana.' },
  { name: 'Asisten AI Umum (Chatbots)', threat: 'Tinggi', model: 'Percakapan Teks Bebas', diff: 'Output cenderung tidak terstruktur, mengalami halusinasi data pasar, dan tidak terkalibrasi dengan formula penelitian ilmiah.' },
]

const RISKS = [
  { category: 'Operasional', name: 'Ketergantungan pada stabilitas API model kecerdasan buatan', prob: 'Sedang', impact: 'Tinggi', mitigasi: 'Menerapkan sistem fallback dengan beberapa penyedia model serta arsitektur pemrosesan lokal.' },
  { category: 'Pasar', name: 'Tingkat adopsi dari kalangan inkubator dan perguruan tinggi yang lambat', prob: 'Tinggi', impact: 'Sedang', mitigasi: 'Menyediakan program uji coba institusional secara gratis pada semester pertama pelaksanaan riset.' },
  { category: 'Finansial', name: 'Lonjakan biaya komputasi saat jumlah pemantapan laporan meningkat tajam', prob: 'Sedang', impact: 'Sedang', mitigasi: 'Optimalisasi kuota permintaan melalui sistem antrean dan penyimpanan sementara (caching) hasil riset publik.' },
]

const RECOMMENDATIONS = [
  { step: '01', title: 'Perkuat Mitigasi Risiko Operasional', desc: 'Segera susun protokol kelangsungan layanan dan dokumentasi teknis yang menjelaskan prosedur perbaikan ketika API utama mengalami kelonggaran latensi.' },
  { step: '02', title: 'Lakukan Validasi Silang pada Calon Pengguna Alpha', desc: 'Sebelum mengalokasikan anggaran untuk integrasi sistem pembayaran, lakukan presentasi uji kelayakan langsung kepada minimal lima pengelola inkubator kampus.' },
  { step: '03', title: 'Pertahankan Batas Anggaran Efisien (Lean Bootstrap)', desc: 'Dengan struktur keuangan yang terindikasi pada batas conditional, gunakan infrastruktur serverless berbiaya terukur hingga tercapai 1.000 laporan tervalidasi.' },
]

export default function ResultsPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeTab, setActiveTab] = useState('ringkasan')

  useEffect(() => {
    let gsapInstance: any
    let ScrollTrigger: any

    const initGSAP = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger: ST } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ST)
      gsapInstance = gsap
      ScrollTrigger = ST

      if (containerRef.current) {
        const sections = containerRef.current.querySelectorAll('[data-section]')
        sections.forEach((sec) => {
          ST.create({
            trigger: sec,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(sec,
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
              )
            },
            once: true,
          })
        })
      }
    }

    initGSAP()
    return () => { ScrollTrigger?.getAll().forEach((t: any) => t.kill()) }
  }, [])

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  return (
    <div style={{ background: 'var(--paper)', minHeight: '100vh', color: 'var(--ink-900)' }}>
      {/* ═══ TOP NAVBAR ═══ */}
      <nav style={{
        position: 'sticky',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        background: 'var(--paper)',
        borderBottom: '1px solid var(--line-hairline)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link href="/" style={{ textDecoration: 'none', color: 'var(--ink-900)', display: 'flex', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.9375rem', letterSpacing: '0.02em' }}>
              VERISTART
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: 'var(--ink-300)', marginLeft: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Laporan Analisis
            </span>
          </Link>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <InkModeToggle />
          <button onClick={handlePrint} className="btn btn-secondary btn-sm" type="button">
            Unduh Ringkasan (PDF)
          </button>
          <Link href="/form" className="btn btn-primary btn-sm">
            Uji Parameter Baru
          </Link>
        </div>
      </nav>

      <div ref={containerRef} style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 120px' }}>
        
        {/* ═══ SECTION: HERO DIAL & VERDICT ═══ */}
        <section data-section style={{ marginBottom: 64, padding: '40px 32px', border: '1px solid var(--line-hairline)', borderRadius: 'var(--radius-card)', background: 'var(--card-fill)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32, alignItems: 'center' }}>
            
            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <p className="eyebrow" style={{ marginBottom: 12 }}>SKOR KELAYAKAN KESELURUHAN</p>
              <InstrumentDial score={68} animate={true} size={300} mode="result" />
              <div style={{ marginTop: 16 }}>
                <span className="badge badge-conditional" style={{ fontSize: '0.875rem', padding: '8px 16px' }}>
                  VERDIK: LAYAK DENGAN SYARAT (CONDITIONAL GO)
                </span>
              </div>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>RINGKASAN EKSEKUTIF ORCHESTRATOR</p>
              <h1 className="display-m" style={{ marginBottom: 16, fontSize: '1.875rem' }}>
                Ide memiliki fondasi pasar yang sah, namun memerlukan penyesuaian pada profil risiko operasional.
              </h1>
              <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 24, lineHeight: 1.65 }}>
                Berdasarkan eksekusi 9 agen terhadap rumusan Business Model Canvas dan perbandingannya dengan dinamika industri nyata, proyeksi usaha menunjukkan daya tarik pasar yang valid. Nilai akumulatif 68 berada pada rentang 60–74, menempatkan inisiatif ini pada kelayakan bersyarat. Pelaksanaan disarankan dengan penerapan tiga rekomendasi mitigasi kritis sebelum peluncuran penuh.
              </p>
              
              <div style={{ borderTop: '1px solid var(--line-hairline)', paddingTop: 20 }}>
                <p className="eyebrow" style={{ marginBottom: 12 }}>PROPORSI BOBOT 7 DIMENSI PENILAIAN</p>
                <WeightedFeasibilityBar scores={DEMO_SCORES} mode="full" />
              </div>
            </div>

          </div>
        </section>

        {/* ═══ SECTION: 7 DIMENSION BREAKDOWN ═══ */}
        <section data-section style={{ marginBottom: 64 }}>
          <div style={{ borderBottom: '1px solid var(--line-hairline)', paddingBottom: 16, marginBottom: 32 }}>
            <p className="eyebrow">§01 — RINCIAN NILAI TERBOBOT</p>
            <h2 className="display-m" style={{ fontSize: '1.75rem' }}>Dekomposisi Skor per Agen Analisis</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {SCORE_DETAILS.map((item) => {
              const zoneClass = item.zone === 'GO' ? 'badge-go' : item.zone === 'CONDITIONAL' ? 'badge-conditional' : 'badge-revision'
              const zoneColor = item.zone === 'GO' ? 'var(--signal-teal)' : item.zone === 'CONDITIONAL' ? 'var(--signal-amber)' : 'var(--signal-clay)'
              
              return (
                <div key={item.code} className="card-3d" style={{
                  padding: '20px 24px',
                  border: '1px solid var(--line-hairline)',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--card-fill)',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(220px, 1fr) 2fr 120px',
                  gap: 24,
                  alignItems: 'center',
                }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-300)', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                      [{item.code}] · BOBOT {item.weight}%
                    </span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', fontWeight: 600, color: 'var(--ink-900)' }}>
                      {item.name}
                    </span>
                  </div>

                  <div>
                    <div style={{ height: 6, background: 'var(--line-hairline)', borderRadius: 3, overflow: 'hidden', marginBottom: 10 }}>
                      <div style={{ height: '100%', width: `${item.score}%`, background: zoneColor, borderRadius: 3, transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)' }} />
                    </div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink-600)', lineHeight: 1.5 }}>
                      {item.desc}
                    </p>
                  </div>

                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: zoneColor }}>
                      {item.score}
                    </span>
                    <span className={`badge ${zoneClass}`} style={{ fontSize: '0.6875rem', padding: '3px 8px' }}>
                      {item.zone}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* ═══ SECTION: BUSINESS MODEL CANVAS 5-BLOCK ═══ */}
        <section data-section style={{ marginBottom: 64 }}>
          <div style={{ borderBottom: '1px solid var(--line-hairline)', paddingBottom: 16, marginBottom: 32 }}>
            <p className="eyebrow">§02 — GENERASI BUSINESS MODEL CANVAS</p>
            <h2 className="display-m" style={{ fontSize: '1.75rem' }}>5 Blok Inti Penilai Kelayakan</h2>
            <p className="body" style={{ color: 'var(--ink-600)', marginTop: 8 }}>
              Disusun secara otomatis oleh BMC Agent berdasarkan rumusan parameter dan konteks ide usaha Anda.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {BMC_RESULT.map((blk) => (
              <div key={blk.key} className={`card-3d ${blk.col}`} style={{
                padding: '24px',
                border: '1px solid var(--line-hairline-strong)',
                borderRadius: 'var(--radius-card)',
                background: 'var(--card-fill)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--agentic)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 12 }}>
                    {blk.label}
                  </span>
                  <ul style={{ paddingLeft: 16, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {blk.items.map((item, idx) => (
                      <li key={idx} style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink-900)', lineHeight: 1.5 }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ marginTop: 20, borderTop: '1px dashed var(--line-hairline)', paddingTop: 10, textAlign: 'right' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--ink-300)' }}>
                    Tervalidasi BMC Agent
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ SECTION: MARKET RESEARCH & COMPETITORS ═══ */}
        <section data-section style={{ marginBottom: 64 }}>
          <div style={{ borderBottom: '1px solid var(--line-hairline)', paddingBottom: 16, marginBottom: 32 }}>
            <p className="eyebrow">§03 — RISET PASAR & INTELIJEN KOMPETITIF</p>
            <h2 className="display-m" style={{ fontSize: '1.75rem' }}>Analisis Ukuran Pasar & Pemetaan Pesaing</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 32 }}>
            {/* TAM SAM SOM */}
            <div style={{ padding: '28px', border: '1px solid var(--line-hairline)', borderRadius: 'var(--radius-card)', background: 'var(--card-fill)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <p className="eyebrow" style={{ marginBottom: 16 }}>ESTIMASI KAPITALISASI PASAR</p>
                
                <div style={{ marginBottom: 24, paddingBottom: 16, borderBottom: '1px solid var(--line-hairline)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-300)', display: 'block', marginBottom: 4 }}>
                    TAM (Total Addressable Market)
                  </span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, color: 'var(--ink-900)' }}>
                    Rp 4,2 Triliun
                  </span>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-600)', marginTop: 4 }}>
                    Pasar perangkat lunak analisis dan produktivitas nasional.
                  </p>
                </div>

                <div style={{ marginBottom: 24, paddingBottom: 16, borderBottom: '1px solid var(--line-hairline)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-300)', display: 'block', marginBottom: 4 }}>
                    SAM (Serviceable Addressable Market)
                  </span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, color: 'var(--signal-teal)' }}>
                    Rp 620 Miliar
                  </span>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-600)', marginTop: 4 }}>
                    Segmen perguruan tinggi, inkubator, dan ekosistem pembinaan startup.
                  </p>
                </div>

                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-300)', display: 'block', marginBottom: 4 }}>
                    SOM (Serviceable Obtainable Market)
                  </span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 600, color: 'var(--agentic)' }}>
                    Rp 48 Miliar
                  </span>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-600)', marginTop: 4 }}>
                    Target penetrasi tahun pertama pada 50 lembaga perguruan tinggi terkemuka.
                  </p>
                </div>
              </div>

              <div style={{ marginTop: 24, fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--ink-300)' }}>
                Kalkulasi Market Research Agent berdasarkan 14 sumber literatur ekonomi digital.
              </div>
            </div>

            {/* Competitor Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p className="eyebrow" style={{ marginBottom: 0 }}>PEMETAAN KOMPETITOR SERUPA</p>
              {COMPETITORS.map((comp, idx) => (
                <div key={idx} className="card-3d" style={{
                  padding: '20px',
                  border: '1px solid var(--line-hairline)',
                  borderRadius: 'var(--radius-card)',
                  background: 'transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', fontWeight: 600, color: 'var(--ink-900)' }}>
                        {comp.name}
                      </h3>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-600)' }}>
                        Model: {comp.model}
                      </span>
                    </div>
                    <span className={`badge ${comp.threat === 'Rendah' ? 'badge-go' : comp.threat === 'Sedang' ? 'badge-conditional' : 'badge-nogo'}`} style={{ fontSize: '0.6875rem' }}>
                      Ancaman: {comp.threat}
                    </span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink-600)', margin: 0, lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--ink-900)' }}>Keunggulan Veristart: </strong>{comp.diff}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ SECTION: RISK ANALYSIS MATRIX ═══ */}
        <section data-section style={{ marginBottom: 64 }}>
          <div style={{ borderBottom: '1px solid var(--line-hairline)', paddingBottom: 16, marginBottom: 32 }}>
            <p className="eyebrow">§04 — MATRIKS RISIKO & REGULASI</p>
            <h2 className="display-m" style={{ fontSize: '1.75rem' }}>Evaluasi Kerentanan & Strategi Mitigasi</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {RISKS.map((risk, idx) => (
              <div key={idx} style={{
                padding: '20px 24px',
                border: '1px solid var(--line-hairline)',
                borderLeft: `4px solid ${risk.impact === 'Tinggi' ? 'var(--signal-rust)' : 'var(--signal-amber)'}`,
                borderRadius: 'var(--radius-card)',
                background: 'var(--card-fill)',
                display: 'grid',
                gridTemplateColumns: 'minmax(200px, 1fr) 2fr',
                gap: 24,
                alignItems: 'center',
              }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-300)', display: 'block', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {risk.category}
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 600, color: 'var(--ink-900)', margin: 0, marginBottom: 12, lineHeight: 1.4 }}>
                    {risk.name}
                  </h4>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', padding: '3px 8px', borderRadius: 4, border: '1px solid var(--line-hairline-strong)', color: 'var(--ink-600)' }}>
                      Probabilitas: {risk.prob}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', padding: '3px 8px', borderRadius: 4, border: '1px solid var(--line-hairline-strong)', color: 'var(--ink-600)' }}>
                      Dampak: {risk.impact}
                    </span>
                  </div>
                </div>

                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--agentic)', fontWeight: 600, display: 'block', marginBottom: 6 }}>
                    PROSEDUR MITIGASI DIREKOMENDASIKAN:
                  </span>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink-600)', margin: 0, lineHeight: 1.6 }}>
                    {risk.mitigasi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ SECTION: STRATEGIC RECOMMENDATIONS ═══ */}
        <section data-section style={{ marginBottom: 64 }}>
          <div style={{ borderBottom: '1px solid var(--line-hairline)', paddingBottom: 16, marginBottom: 32 }}>
            <p className="eyebrow">§05 — RENCANA TINDAKAN STRATEGIS</p>
            <h2 className="display-m" style={{ fontSize: '1.75rem' }}>Langkah Prioritas Sebelum Peluncuran</h2>
            <p className="body" style={{ color: 'var(--ink-600)', marginTop: 8 }}>
              Rekomendasi taktis yang diekstrak oleh Recommendation Agent untuk meningkatkan skor kelayakan ke tingkat GO (≥75).
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {RECOMMENDATIONS.map((rec) => (
              <div key={rec.step} className="card-3d" style={{
                padding: '28px 24px',
                border: '1px solid var(--ink-900)',
                borderRadius: 'var(--radius-card)',
                background: 'var(--paper)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--signal-teal)' }}>
                      {rec.step}
                    </span>
                    <span style={{ width: 32, height: 1, background: 'var(--ink-900)' }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '1.125rem', fontWeight: 600, color: 'var(--ink-900)', marginBottom: 12, lineHeight: 1.4 }}>
                    {rec.title}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink-600)', lineHeight: 1.6, margin: 0 }}>
                    {rec.desc}
                  </p>
                </div>
                <div style={{ marginTop: 24, borderTop: '1px solid var(--line-hairline)', paddingTop: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--agentic)', fontWeight: 600 }}>
                    Target Dampak: +4 poin skor kelayakan
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ BOTTOM ACTION BAR ═══ */}
        <div style={{ padding: '40px', border: '1px solid var(--line-hairline)', borderRadius: 'var(--radius-card)', background: 'var(--card-fill)', textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: 12 }}>EKSEKUSI PROTOTIPE TUGAS AKHIR SELESAI</p>
          <h3 className="display-m" style={{ fontSize: '1.5rem', marginBottom: 16 }}>
            Siap untuk mempresentasikan hasil analisis kelayakan Anda?
          </h3>
          <p className="body" style={{ color: 'var(--ink-600)', maxWidth: 560, margin: '0 auto 32px' }}>
            Anda dapat mengunduh seluruh presentasi data ini dalam berkas ringkasan atau menguji ulang dengan parameter baru untuk mensimulasikan skenario alternatif.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={handlePrint} type="button" className="btn btn-secondary" style={{ padding: '14px 28px' }}>
              Unduh Ringkasan (PDF)
            </button>
            <Link href="/form" className="btn btn-primary" style={{ padding: '14px 28px' }}>
              Uji Parameter Baru
            </Link>
          </div>
        </div>

      </div>

      {/* ═══ FOOTER ═══ */}
      <footer style={{
        borderTop: '1px solid var(--line-hairline)',
        padding: '24px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <span style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.875rem', color: 'var(--ink-900)' }}>
            VERISTART
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--ink-300)', marginLeft: 8 }}>
            Agentic Feasibility Engine — Prototipe Tugas Akhir v1.0
          </span>
        </div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--ink-300)', textAlign: 'center' }}>
          Program Studi Teknik Informatika · Fakultas Teknologi Informasi · Universitas Atma Jaya Makassar · 2026
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--ink-300)' }}>
          Prototipe penelitian — bukan nasihat investasi atau hukum
        </div>
      </footer>
    </div>
  )
}
