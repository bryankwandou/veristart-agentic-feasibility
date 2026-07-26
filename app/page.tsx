'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import InstrumentDial from '@/components/InstrumentDial'
import WeightedFeasibilityBar from '@/components/WeightedFeasibilityBar'
import InkModeToggle from '@/components/InkModeToggle'

// GSAP will be loaded dynamically to avoid SSR issues
const AGENTS = [
  { code: 'ORC', label: '01 Orchestrator', phase: 1 },
  { code: 'BMC', label: '02 BMC Agent', phase: 2 },
  { code: 'MKT', label: '03 Market Research', phase: 3 },
  { code: 'CMP', label: '04 Competitor Analysis', phase: 3 },
  { code: 'SNT', label: '05 Sentiment & Social', phase: 3 },
  { code: 'RSK', label: '06 Risk Analysis', phase: 4 },
  { code: 'REG', label: '07 Regulatory Intelligence', phase: 4 },
  { code: 'FIN', label: '08 Financial Modeling', phase: 5 },
  { code: 'REC', label: '09 Recommendation', phase: 6 },
]

const PROBLEM_STATS = [
  { pct: 42, label: 'tidak ada kebutuhan pasar nyata', color: 'var(--signal-rust)' },
  { pct: 29, label: 'kehabisan modal terlalu cepat', color: 'var(--signal-clay)' },
  { pct: 16, label: 'kesalahan harga dan biaya operasional', color: 'var(--signal-amber)' },
  { pct: 14, label: 'waktu peluncuran kurang tepat', color: 'var(--ink-300)' },
]

const PHASES = [
  { num: 1, label: 'Inisialisasi Strategis', agents: ['Orchestrator'] },
  { num: 2, label: 'Penyusunan BMC', agents: ['BMC Agent'] },
  { num: 3, label: 'Riset & Intelijen Pasar', agents: ['Market Research', 'Competitor Analysis', 'Sentiment & Social'] },
  { num: 4, label: 'Analisis Risiko', agents: ['Risk Analysis', 'Regulatory Intelligence'] },
  { num: 5, label: 'Proyeksi Finansial', agents: ['Financial Modeling'] },
  { num: 6, label: 'Rekomendasi & Skor', agents: ['Recommendation'] },
]

const BMC_BLOCKS = [
  { key: 'vp', label: 'Value Propositions', active: true, col: 'col-span-2', desc: 'Nilai unik yang ditawarkan kepada pelanggan' },
  { key: 'cs', label: 'Customer Segments', active: true, col: '', desc: 'Siapa yang dilayani oleh bisnis ini' },
  { key: 'rs', label: 'Revenue Streams', active: true, col: '', desc: 'Cara bisnis menghasilkan pendapatan' },
  { key: 'ch', label: 'Channels', active: true, col: '', desc: 'Jalur penyampaian nilai kepada pelanggan' },
  { key: 'kr', label: 'Key Resources', active: true, col: '', desc: 'Sumber daya utama yang diperlukan' },
  { key: 'ka', label: 'Key Activities', active: false, col: '', desc: '' },
  { key: 'kp', label: 'Key Partnerships', active: false, col: '', desc: '' },
  { key: 'cr', label: 'Customer Relationships', active: false, col: '', desc: '' },
  { key: 'co', label: 'Cost Structure', active: false, col: '', desc: '' },
]

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const archRef = useRef<HTMLDivElement>(null)
  const formulaRef = useRef<HTMLDivElement>(null)
  const bmcRef = useRef<HTMLDivElement>(null)

  // GSAP scroll-triggered animations
  useEffect(() => {
    let gsapInstance: any
    let ScrollTrigger: any

    const initGSAP = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger: ST } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ST)
      gsapInstance = gsap
      ScrollTrigger = ST

      // Hero entrance sequence
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll('[data-reveal]')
        gsap.fromTo(els,
          { opacity: 0, y: 16 },
          {
            opacity: 1, y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
          }
        )
      }

      // Stats bars animate on scroll
      if (statsRef.current) {
        const bars = statsRef.current.querySelectorAll('[data-bar]')
        ST.create({
          trigger: statsRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(bars,
              { scaleX: 0, transformOrigin: 'left center' },
              { scaleX: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
            )
          },
          once: true,
        })
      }

      // Architecture cards stagger in
      if (archRef.current) {
        const cards = archRef.current.querySelectorAll('[data-phase]')
        ST.create({
          trigger: archRef.current,
          start: 'top 75%',
          onEnter: () => {
            gsap.fromTo(cards,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.55, stagger: 0.09, ease: 'power2.out' }
            )
          },
          once: true,
        })
      }

      // Formula bar reveal
      if (formulaRef.current) {
        ST.create({
          trigger: formulaRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(formulaRef.current,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
            )
          },
          once: true,
        })
      }

      // BMC cards
      if (bmcRef.current) {
        const cards = bmcRef.current.querySelectorAll('[data-bmc]')
        ST.create({
          trigger: bmcRef.current,
          start: 'top 78%',
          onEnter: () => {
            gsap.fromTo(cards,
              { opacity: 0, scale: 0.96 },
              { opacity: 1, scale: 1, duration: 0.5, stagger: 0.07, ease: 'back.out(1.4)' }
            )
          },
          once: true,
        })
      }
    }

    initGSAP()
    return () => { ScrollTrigger?.getAll().forEach((t: any) => t.kill()) }
  }, [])

  return (
    <div style={{ background: 'var(--paper)', minHeight: '100vh', color: 'var(--ink-900)' }}>
      {/* ═══ NAVBAR ═══ */}
      <NavBar />

      {/* ═══ HERO ═══ */}
      <section
        ref={heroRef}
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '120px 24px 80px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Calibration grid bg */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(var(--line-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--line-hairline) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.5,
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto' }}>
          <p className="eyebrow" data-reveal style={{ marginBottom: 20 }}>
            SISTEM AGENTIC AI — 9 AGEN OTONOM · BMC · MARKET RESEARCH OTOMATIS
          </p>

          <h1
            data-reveal
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
              fontWeight: 300,
              lineHeight: 1.07,
              letterSpacing: '-0.02em',
              color: 'var(--ink-900)',
              marginBottom: 24,
            }}
          >
            Validasi ide startup Anda<br />
            <span style={{ fontStyle: 'italic' }}>sebelum pasar yang melakukannya.</span>
          </h1>

          <p
            data-reveal
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.0625rem',
              color: 'var(--ink-600)',
              maxWidth: 620,
              margin: '0 auto 36px',
              lineHeight: 1.65,
            }}
          >
            Sembilan agen AI otonom menyusun Business Model Canvas, riset pasar
            real-time, analisis kompetitor, dan proyeksi finansial — kemudian
            menghitung skor kelayakan 0–100 berdasarkan tujuh dimensi terbobot
            yang dikalibrasi secara akademis.
          </p>

          <div data-reveal style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            <Link href="/form" className="btn btn-primary" style={{ fontSize: '0.9375rem' }}>
              Mulai Analisis Kelayakan
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 7h8M8 4l3 3-3 3" />
              </svg>
            </Link>
            <a href="#arsitektur" className="btn btn-secondary">
              Lihat cara kerja
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M7 3v8M4 8l3 3 3-3" />
              </svg>
            </a>
          </div>

          {/* Dial preview */}
          <div data-reveal style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
            <InstrumentDial score={50} size={220} mode="static" />
          </div>

          {/* Agent strip */}
          <div data-reveal style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px 20px',
            borderTop: '1px solid var(--line-hairline)',
            paddingTop: 20,
          }}>
            {AGENTS.map(a => (
              <span key={a.code} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                color: 'var(--ink-300)',
                letterSpacing: '0.04em',
              }}>
                {a.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <hr className="hairline" />

      {/* ═══ MASALAH ═══ */}
      <section
        ref={statsRef}
        id="masalah"
        style={{ padding: '96px 24px', maxWidth: 1200, margin: '0 auto' }}
      >
        <p className="eyebrow" style={{ marginBottom: 16 }}>§01 — KONTEKS MASALAH</p>
        <h2 className="display-m" style={{ marginBottom: 12, maxWidth: 620 }}>
          Startup jarang gagal karena produk.<br />Mereka gagal karena validasi yang terlewat.
        </h2>
        <p className="body-l" style={{ color: 'var(--ink-600)', marginBottom: 48, maxWidth: 560 }}>
          Data CB Insights (2024) terhadap lebih dari 1.100 startup yang gulung tikar
          menunjukkan empat penyebab dominan yang sebenarnya bisa dideteksi lebih awal.
        </p>

        {/* Hero numbers row */}
        <div style={{ display: 'flex', gap: 0, borderTop: '1px solid var(--line-hairline)', borderBottom: '1px solid var(--line-hairline)', marginBottom: 48 }}>
          {[
            { num: '9/10', sub: 'startup gagal\ndalam 5 tahun' },
            { num: '42%', sub: 'tidak ada\nkebutuhan pasar' },
            { num: '29%', sub: 'kehabisan\nmodal awal' },
            { num: '<90s', sub: 'waktu penguji\nmenilai prototype' },
          ].map((item, i) => (
            <div key={i} style={{
              flex: 1,
              padding: '24px 20px',
              borderRight: i < 3 ? '1px solid var(--line-hairline)' : 'none',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                fontWeight: 600,
                color: 'var(--ink-900)',
                letterSpacing: '-0.02em',
                marginBottom: 6,
              }}>
                {item.num}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-600)', lineHeight: 1.4, whiteSpace: 'pre-line' }}>
                {item.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div style={{ maxWidth: 640 }}>
          {PROBLEM_STATS.map((s, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--ink-600)' }}>
                  {s.label}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--ink-900)' }}>
                  {s.pct}%
                </span>
              </div>
              <div style={{ height: 8, background: 'var(--line-hairline)', borderRadius: 4, overflow: 'hidden' }}>
                <div
                  data-bar
                  style={{
                    height: '100%',
                    width: `${s.pct}%`,
                    background: s.color,
                    borderRadius: 4,
                  }}
                />
              </div>
            </div>
          ))}
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--ink-300)', marginTop: 12 }}>
            Sumber: CB Insights (2024), Databoks (2023)
          </p>
        </div>
      </section>

      <hr className="hairline" />

      {/* ═══ ARSITEKTUR ═══ */}
      <section
        ref={archRef}
        id="arsitektur"
        style={{ padding: '96px 24px', maxWidth: 1200, margin: '0 auto' }}
      >
        <p className="eyebrow" style={{ marginBottom: 16 }}>§02 — ARSITEKTUR SISTEM</p>
        <h2 className="display-m" style={{ marginBottom: 12 }}>
          Satu formulir. Enam fase. Sembilan agen bekerja paralel.
        </h2>
        <p className="body-l" style={{ color: 'var(--ink-600)', marginBottom: 48, maxWidth: 560 }}>
          Setiap fase dieksekusi secara berurutan; fase 3 dan 4 menjalankan
          beberapa agen secara paralel untuk mempersingkat total waktu analisis.
        </p>

        {/* Phase cards */}
        <div style={{ display: 'flex', gap: 0, overflowX: 'auto', paddingBottom: 8 }}>
          {PHASES.map((ph, i) => (
            <div
              key={ph.num}
              data-phase
              style={{
                flex: '0 0 auto',
                minWidth: 160,
                padding: '20px 16px',
                borderRight: i < PHASES.length - 1 ? '1px solid var(--line-hairline)' : 'none',
                borderTop: '2px solid var(--signal-teal)',
              }}
            >
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.625rem',
                letterSpacing: '0.1em',
                color: 'var(--ink-300)',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                FASE {ph.num}
              </div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--ink-900)',
                marginBottom: 14,
                lineHeight: 1.3,
              }}>
                {ph.label}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {ph.agents.map(a => (
                  <div key={a} style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    color: 'var(--signal-teal)',
                    padding: '4px 8px',
                    border: '1px solid var(--signal-teal-tint, rgba(31,110,92,0.2))',
                    borderRadius: 4,
                    background: 'var(--signal-teal-tint, rgba(31,110,92,0.05))',
                  }}>
                    {a}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="hairline" />

      {/* ═══ FORMULA ═══ */}
      <section
        ref={formulaRef}
        id="formula"
        style={{ padding: '96px 24px', maxWidth: 1200, margin: '0 auto' }}
      >
        <p className="eyebrow" style={{ marginBottom: 16 }}>§03 — FORMULA PENILAIAN</p>
        <h2 className="display-m" style={{ marginBottom: 12, maxWidth: 660 }}>
          Skor bukan tebakan. Tujuh angka,
          dijumlahkan dengan bobot yang bisa dipertanggungjawabkan.
        </h2>
        <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 40, maxWidth: 540 }}>
          Setiap analisis yang Anda jalankan akan mengisi bilah berikut
          dengan skor sebenarnya — dari nol hingga seratus, per dimensi.
        </p>

        <WeightedFeasibilityBar mode="skeletal" />

        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8125rem',
          color: 'var(--ink-300)',
          marginTop: 20,
          textAlign: 'center',
        }}>
          Skor = (Market×0,20) + (BM×0,18) + (Risk×0,17) + (CA×0,15) + (Fin×0,12) + (Demand×0,10) + (Reg×0,08)
        </p>

        {/* Classification thresholds */}
        <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
          {[
            { range: '≥75', label: 'Sangat Layak', verdict: 'GO', color: 'var(--signal-teal)' },
            { range: '60–74', label: 'Layak dengan Syarat', verdict: 'CONDITIONAL GO', color: 'var(--signal-amber)' },
            { range: '45–59', label: 'Perlu Revisi Major', verdict: 'REVISI', color: 'var(--signal-clay)' },
            { range: '<45', label: 'Tidak Layak', verdict: 'NO-GO', color: 'var(--signal-rust)' },
          ].map(c => (
            <div key={c.verdict} style={{
              padding: '12px 16px',
              border: `1px solid ${c.color}`,
              borderRadius: 'var(--radius-card)',
              display: 'flex',
              gap: 10,
              alignItems: 'center',
              background: `${c.color}10`,
            }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: c.color }}>
                {c.range}
              </span>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', fontWeight: 600, color: c.color, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  {c.verdict}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-600)' }}>
                  {c.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="hairline" />

      {/* ═══ BMC ═══ */}
      <section
        ref={bmcRef}
        style={{ padding: '96px 24px', maxWidth: 1200, margin: '0 auto' }}
      >
        <p className="eyebrow" style={{ marginBottom: 16 }}>§04 — BUSINESS MODEL CANVAS</p>
        <h2 className="display-m" style={{ marginBottom: 12 }}>
          Fokus pada lima blok yang paling menentukan kelayakan awal.
        </h2>
        <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 40, maxWidth: 540 }}>
          BMC klasik memiliki sembilan blok. Sistem ini menganalisis lima
          blok inti yang paling berpengaruh pada keputusan GO atau NO-GO.
          Empat blok di luar cakupan fase ini ditampilkan sebagai referensi.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          maxWidth: 720,
        }}>
          {BMC_BLOCKS.map((b) => (
            <div
              key={b.key}
              data-bmc
              className={`card-3d ${b.col}`}
              style={{
                padding: '16px',
                border: `1px ${b.active ? 'solid' : 'dashed'} ${b.active ? 'var(--ink-900)' : 'var(--line-hairline)'}`,
                borderRadius: 'var(--radius-card)',
                background: b.active ? 'var(--card-fill)' : 'transparent',
                opacity: b.active ? 1 : 0.45,
                minHeight: 90,
              }}
            >
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: b.active ? 'var(--ink-900)' : 'var(--ink-300)',
                marginBottom: 6,
              }}>
                {b.label}
              </div>
              {b.active && b.desc && (
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--ink-600)', lineHeight: 1.45 }}>
                  {b.desc}
                </p>
              )}
              {!b.active && (
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--ink-300)', letterSpacing: '0.04em' }}>
                  di luar cakupan fase ini
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <hr className="hairline" />

      {/* ═══ VALIDITAS METODOLOGI ═══ */}
      <section style={{ padding: '96px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <p className="eyebrow" style={{ marginBottom: 16 }}>§05 — VALIDITAS METODOLOGI</p>
        <h2 className="display-m" style={{ marginBottom: 40 }}>
          Dibangun di atas standar penelitian yang terukur.
        </h2>

        <div style={{ display: 'flex', gap: 0 }}>
          {[
            { val: 'CVI > 0,8', name: 'Content Validity Index', note: 'validasi 3 pakar domain' },
            { val: 'F1 ≥ 0,75', name: 'F1-Score Klasifikasi', note: 'akurasi sistem kelayakan' },
            { val: 'SUS > 68', name: 'System Usability Scale', note: '20 responden, skala 0–100' },
          ].map((m, i) => (
            <div key={m.name} style={{
              flex: 1,
              padding: '32px 28px',
              borderRight: i < 2 ? '1px solid var(--line-hairline)' : 'none',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.25rem',
                fontWeight: 300,
                color: 'var(--signal-teal)',
                marginBottom: 8,
                letterSpacing: '-0.02em',
              }}>
                {m.val}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--ink-900)', marginBottom: 4 }}>
                {m.name}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-600)' }}>
                {m.note}
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-300)', marginTop: 24 }}>
          Metode: Research &amp; Development dengan model Prototyping (Sugiyono, 2019).
          Teknik Informatika, Universitas Atma Jaya Makassar.
        </p>
      </section>

      <hr className="hairline" />

      {/* ═══ CTA PENUTUP ═══ */}
      <section style={{ padding: '96px 24px', textAlign: 'center', maxWidth: 1200, margin: '0 auto' }}>
        <h2 className="display-m" style={{ marginBottom: 16, maxWidth: 560, margin: '0 auto 16px' }}>
          Ide Anda layak divalidasi sebelum mengalokasikan sumber daya.
        </h2>
        <p className="body-l" style={{ color: 'var(--ink-600)', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>
          Jalankan analisis lengkap sekarang — gratis, tanpa perlu masuk atau membuat akun.
        </p>
        <Link href="/form" className="btn btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }}>
          Mulai Analisis Kelayakan
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </section>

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

function NavBar() {
  return (
    <nav style={{
      position: 'fixed',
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
      <div>
        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.9375rem', letterSpacing: '0.02em', color: 'var(--ink-900)' }}>
          VERISTART
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: 'var(--ink-300)', marginLeft: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Agentic Feasibility Engine
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <a href="#formula" className="btn btn-ghost" style={{ fontSize: '0.875rem' }}>Metodologi</a>
        <InkModeToggle />
        <Link href="/form" className="btn btn-secondary btn-sm">
          Mulai Analisis
        </Link>
      </div>
    </nav>
  )
}
