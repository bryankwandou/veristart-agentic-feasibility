'use client'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ProgressStepper from '@/components/ProgressStepper'
import SegmentedControl from '@/components/SegmentedControl'
import MultiChip from '@/components/MultiChip'
import WeightedFeasibilityBar from '@/components/WeightedFeasibilityBar'

const INDUSTRY_OPTIONS = [
  { value: 'fintech', label: 'Fintech' },
  { value: 'edutech', label: 'Edutech' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'agritech', label: 'Agritech' },
  { value: 'healthtech', label: 'Healthtech' },
  { value: 'fnb', label: 'F&B' },
  { value: 'logistik', label: 'Logistik' },
  { value: 'saas', label: 'SaaS' },
]

const TOPIC_MAP: Record<string, { value: string; label: string }[]> = {
  fintech: [
    { value: 'p2p', label: 'P2P Lending' },
    { value: 'payment', label: 'Payment Gateway' },
    { value: 'insurtech', label: 'Insurtech' },
    { value: 'wealthtech', label: 'Wealthtech' },
    { value: 'bnpl', label: 'BNPL' },
  ],
  edutech: [
    { value: 'bimbel', label: 'Bimbel Daring' },
    { value: 'kursus', label: 'Platform Kursus Skill' },
    { value: 'tutoring', label: 'Tutoring 1-on-1' },
    { value: 'sekolah', label: 'Sekolah Digital' },
  ],
  ecommerce: [
    { value: 'marketplace', label: 'Marketplace Niche' },
    { value: 'social', label: 'Social Commerce' },
    { value: 'd2c', label: 'D2C Brand' },
    { value: 'dropship', label: 'Dropship Aggregator' },
  ],
  agritech: [
    { value: 'petani', label: 'Platform Petani-Pembeli' },
    { value: 'iot', label: 'Smart Farming IoT' },
    { value: 'supply', label: 'Supply Chain Hasil Tani' },
  ],
  healthtech: [
    { value: 'tele', label: 'Telemedicine' },
    { value: 'apotek', label: 'Apotek Daring' },
    { value: 'rekam', label: 'Rekam Medis Digital' },
    { value: 'mental', label: 'Mental Health App' },
  ],
  fnb: [
    { value: 'cloud', label: 'Cloud Kitchen' },
    { value: 'franchise', label: 'Franchise F&B' },
    { value: 'sub', label: 'Subscription Meal' },
    { value: 'kopi', label: 'Kedai Kopi Digital-First' },
  ],
  logistik: [
    { value: 'lastmile', label: 'Last-Mile Delivery' },
    { value: 'freight', label: 'Freight Aggregator' },
    { value: 'warehouse', label: 'Warehouse-as-a-Service' },
  ],
  saas: [
    { value: 'hrtech', label: 'HR Tech' },
    { value: 'accounting', label: 'Accounting SaaS' },
    { value: 'crm', label: 'CRM Niche' },
    { value: 'nocode', label: 'No-Code Tools' },
  ],
}

const STEPS = ['Industri', 'Operasi', 'Modal', 'Tim & Risiko', 'Deskripsi']

const MODAL_OPTIONS = [
  { value: 'micro', label: '< Rp50 jt' },
  { value: 'small', label: 'Rp50–500 jt' },
  { value: 'medium', label: 'Rp500 jt–2 M' },
  { value: 'large', label: '> Rp2 M' },
]

const READINESS_OPTIONS = [
  { value: 'ide', label: 'Ide' },
  { value: 'proto', label: 'Prototipe' },
  { value: 'mvp', label: 'MVP' },
  { value: 'live', label: 'Sudah Berjalan' },
]

const RISK_OPTIONS = [
  { value: 'konservatif', label: 'Konservatif', sub: 'Utamakan keberlanjutan dan mitigasi risiko di atas pertumbuhan.' },
  { value: 'moderat', label: 'Moderat', sub: 'Seimbangkan pertumbuhan dengan pengelolaan risiko yang terukur.' },
  { value: 'agresif', label: 'Agresif', sub: 'Utamakan pertumbuhan dan pangsa pasar, terima eksposur risiko lebih tinggi.' },
]

const OP_OPTIONS = [
  { value: 'daring', label: 'Daring' },
  { value: 'luring', label: 'Luring' },
  { value: 'hibrida', label: 'Hibrida' },
]

const SKILL_CHIPS = [
  { value: 'teknologi', label: 'Teknologi' },
  { value: 'pemasaran', label: 'Pemasaran' },
  { value: 'keuangan', label: 'Keuangan' },
  { value: 'operasional', label: 'Operasional' },
  { value: 'desain', label: 'Desain' },
]

const SCENARIO_CHIPS = [
  { value: 'none', label: 'Tidak ada skenario tambahan' },
  { value: 'modal', label: 'Penambahan modal di tengah jalan' },
  { value: 'outlet', label: 'Pembukaan outlet baru' },
  { value: 'ekspansi', label: 'Ekspansi wilayah' },
]

const SCENARIO_IMPACT: Record<string, string> = {
  modal: 'Memperpanjang runway dan memperkuat Key Resources — cenderung menurunkan Risk Score, namun dapat menaikkan proyeksi Cost Structure.',
  outlet: 'Memperluas jangkauan pasar (SAM/SOM) — berpotensi menaikkan Market Score, namun menambah risiko operasional dan biaya tetap.',
  ekspansi: 'Memengaruhi posisi kompetitif sesuai intensitas persaingan di wilayah baru.',
}

const LOKASI = ['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Makassar', 'Semarang', 'Yogyakarta', 'Bali', 'Kalimantan', 'Sulawesi', 'Papua']
const PLATFORM = [
  { value: 'marketplace', label: 'Marketplace' },
  { value: 'mobile', label: 'Aplikasi Mobile' },
  { value: 'web', label: 'Situs Web' },
  { value: 'sosmed', label: 'Media Sosial' },
]

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(w => w.length > 0).length
}

export default function FormPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState<'forward' | 'back'>('forward')
  const [form, setForm] = useState({
    industry: '', topic: '', operation: 'daring', location: '', platform: '',
    modal: '', readiness: '', skills: [] as string[],
    risk: '', scenarios: ['none'] as string[], description: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const contentRef = useRef<HTMLDivElement>(null)

  const update = (key: string, val: any) => setForm(f => ({ ...f, [key]: val }))

  const words = wordCount(form.description)

  const go = (direction: number) => {
    setDir(direction > 0 ? 'forward' : 'back')
    if (direction > 0) {
      // Validate current step
      const errs: Record<string, string> = {}
      if (step === 0 && !form.industry) errs.industry = 'Pilih kategori industri terlebih dahulu.'
      if (step === 0 && !form.topic) errs.topic = 'Pilih topik atau sub-bidang startup Anda.'
      if (step === 3 && form.skills.length === 0) errs.skills = 'Pilih minimal satu bidang keahlian tim Anda.'
      if (step === 4 && words < 50) errs.description = 'Deskripsi perlu minimal 50 kata untuk analisis yang akurat.'
      if (Object.keys(errs).length > 0) { setErrors(errs); return }
    }
    setErrors({})
    if (direction > 0 && step === STEPS.length - 1) {
      // Submit → go to processing
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('veristart-form', JSON.stringify(form))
      }
      router.push('/processing')
      return
    }
    setStep(s => Math.max(0, Math.min(STEPS.length - 1, s + direction)))
  }

  // GSAP slide transition
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    let gsapInstance: any
    const init = async () => {
      const { gsap } = await import('gsap')
      gsapInstance = gsap
      gsap.fromTo(el,
        { opacity: 0, x: dir === 'forward' ? 40 : -40 },
        { opacity: 1, x: 0, duration: 0.28, ease: 'power2.out' }
      )
    }
    init()
  }, [step])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--paper)', color: 'var(--ink-900)' }}>
      {/* Header */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'var(--paper)', borderBottom: '1px solid var(--line-hairline)',
        padding: '16px 32px',
      }}>
        <div style={{ maxWidth: 'var(--max-w-form, 640px)', margin: '0 auto' }}>
          <ProgressStepper steps={STEPS} current={step} />
        </div>
      </div>

      {/* Body */}
      <div style={{ paddingTop: 96, paddingBottom: 120, minHeight: '100vh' }}>
        <div ref={contentRef} style={{ maxWidth: 640, margin: '0 auto', padding: '40px 24px' }}>

          {/* Step header */}
          <p className="eyebrow" style={{ marginBottom: 8 }}>
            LANGKAH {step + 1} DARI {STEPS.length}
          </p>

          {step === 0 && <Step1 form={form} update={update} errors={errors} />}
          {step === 1 && <Step2 form={form} update={update} errors={errors} />}
          {step === 2 && <Step3 form={form} update={update} errors={errors} />}
          {step === 3 && <Step4 form={form} update={update} errors={errors} />}
          {step === 4 && <Step5 form={form} update={update} errors={errors} words={words} />}

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 40 }}>
            {step > 0 ? (
              <button type="button" className="btn btn-ghost" onClick={() => go(-1)}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M11 7H3M6 4L3 7l3 3" />
                </svg>
                Kembali
              </button>
            ) : <div />}
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => go(1)}
            >
              {step === STEPS.length - 1 ? 'Jalankan Analisis' : 'Lanjut'}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 7h8M8 4l3 3-3 3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── STEP COMPONENTS ──────────────────────────────────── */

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null
  return (
    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--signal-rust)', marginTop: 6 }}>
      {msg}
    </p>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="caption" style={{ color: 'var(--ink-600)', marginBottom: 10 }}>
      {children}
    </p>
  )
}

function Step1({ form, update, errors }: any) {
  const topicOpts = TOPIC_MAP[form.industry] || []
  return (
    <div>
      <h2 className="display-m" style={{ marginBottom: 8 }}>Industri &amp; Topik</h2>
      <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 32 }}>
        Kategori industri menentukan konfigurasi 49 metode scraping sentimen yang akan dipakai Sentiment Agent.
      </p>

      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Kategori / Bidang Industri</FieldLabel>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {INDUSTRY_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              className={`chip${form.industry === opt.value ? ' active' : ''}`}
              onClick={() => { update('industry', opt.value); update('topic', '') }}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <FieldError msg={errors.industry} />
      </div>

      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Topik / Sub-bidang Startup</FieldLabel>
        {!form.industry ? (
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--ink-300)' }}>
            Pilih kategori industri terlebih dahulu
          </p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {topicOpts.map(opt => (
              <button
                key={opt.value}
                type="button"
                className={`chip${form.topic === opt.value ? ' active' : ''}`}
                onClick={() => update('topic', opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
        <FieldError msg={errors.topic} />
        {form.topic && (
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', color: 'var(--ink-300)', marginTop: 8 }}>
            Pilihan ini menentukan konfigurasi query scraping sentimen yang dipakai Sentiment &amp; Social Intelligence Agent.
          </p>
        )}
      </div>
    </div>
  )
}

function Step2({ form, update, errors }: any) {
  const showLokasi = form.operation === 'luring' || form.operation === 'hibrida'
  const showPlatform = form.operation === 'daring' || form.operation === 'hibrida'
  return (
    <div>
      <h2 className="display-m" style={{ marginBottom: 8 }}>Model Operasi &amp; Lokasi</h2>
      <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 32 }}>
        Model operasi menentukan cakupan analisis kompetitor dan parameter riset pasar yang digunakan.
      </p>

      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Model Operasi</FieldLabel>
        <SegmentedControl options={OP_OPTIONS} value={form.operation} onChange={v => update('operation', v)} />
      </div>

      {/* Conditional: Lokasi */}
      <div style={{
        overflow: 'hidden',
        maxHeight: showLokasi ? 140 : 0,
        opacity: showLokasi ? 1 : 0,
        transition: 'max-height 0.24s ease, opacity 0.2s ease',
        marginBottom: showLokasi ? 28 : 0,
      }}>
        <FieldLabel>Lokasi Usaha (kota / provinsi)</FieldLabel>
        <select
          value={form.location}
          onChange={e => update('location', e.target.value)}
          className="field-underline"
          style={{ width: '100%', cursor: 'pointer' }}
        >
          <option value="">Pilih wilayah...</option>
          {LOKASI.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      {/* Conditional: Platform */}
      <div style={{
        overflow: 'hidden',
        maxHeight: showPlatform ? 140 : 0,
        opacity: showPlatform ? 1 : 0,
        transition: 'max-height 0.24s ease, opacity 0.2s ease',
        marginBottom: showPlatform ? 28 : 0,
      }}>
        <FieldLabel>Ekosistem / Platform Digital</FieldLabel>
        <SegmentedControl options={PLATFORM} value={form.platform} onChange={v => update('platform', v)} />
      </div>
    </div>
  )
}

function Step3({ form, update, errors }: any) {
  return (
    <div>
      <h2 className="display-m" style={{ marginBottom: 8 }}>Modal &amp; Kesiapan</h2>
      <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 32 }}>
        Kombinasi modal awal dan tingkat kesiapan memengaruhi Financial Sustainability Score (12%) dan Risk Score (17%).
      </p>

      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Modal Awal</FieldLabel>
        <SegmentedControl options={MODAL_OPTIONS} value={form.modal} onChange={v => update('modal', v)} />
      </div>

      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Tingkat Kesiapan Saat Ini</FieldLabel>
        <SegmentedControl options={READINESS_OPTIONS} value={form.readiness} onChange={v => update('readiness', v)} />
      </div>

      {/* Mini formula preview */}
      <div style={{ marginTop: 36, padding: '16px', border: '1px solid var(--line-hairline)', borderRadius: 'var(--radius-card)' }}>
        <p className="eyebrow" style={{ marginBottom: 12 }}>Pengaruh pada skor kelayakan Anda</p>
        <WeightedFeasibilityBar mode="skeletal" />
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--ink-300)', marginTop: 10 }}>
          Segmen FIN (12%) dan RSK (17%) dipengaruhi langsung oleh pilihan modal dan kesiapan Anda.
        </p>
      </div>
    </div>
  )
}

function Step4({ form, update, errors }: any) {
  return (
    <div>
      <h2 className="display-m" style={{ marginBottom: 8 }}>Tim &amp; Profil Risiko</h2>
      <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 32 }}>
        Komposisi keahlian tim dan toleransi risiko memengaruhi cara sistem menginterpretasi potensi dan kerentanan startup.
      </p>

      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Bidang Keahlian Tim (pilih semua yang relevan)</FieldLabel>
        <MultiChip
          options={SKILL_CHIPS}
          value={form.skills}
          onChange={v => update('skills', v)}
        />
        <FieldError msg={errors.skills} />
      </div>

      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Profil Risiko Founder</FieldLabel>
        <SegmentedControl
          options={RISK_OPTIONS}
          value={form.risk}
          onChange={v => update('risk', v)}
        />
      </div>
    </div>
  )
}

function Step5({ form, update, errors, words }: any) {
  const selectedScenarios = form.scenarios.filter((s: string) => s !== 'none')
  const handleScenario = (vals: string[]) => {
    const hasNone = vals.includes('none')
    const hadNoneBefore = form.scenarios.includes('none')
    if (hasNone && !hadNoneBefore) {
      update('scenarios', ['none'])
    } else if (!hasNone && vals.length > 0) {
      update('scenarios', vals)
    } else {
      update('scenarios', ['none'])
    }
  }

  const wordColor = words < 50 ? 'var(--signal-rust)' : words > 500 ? 'var(--signal-amber)' : 'var(--signal-teal)'

  return (
    <div>
      <h2 className="display-m" style={{ marginBottom: 8 }}>Skenario &amp; Deskripsi Ide</h2>
      <p className="body" style={{ color: 'var(--ink-600)', marginBottom: 32 }}>
        Langkah terakhir sebelum sembilan agen mulai bekerja. Deskripsi ide Anda memberi konteks
        yang digunakan Orchestrator untuk menyusun kerangka analisis.
      </p>

      {/* Scenarios */}
      <div style={{ marginBottom: 28 }}>
        <FieldLabel>Skenario Dinamis (opsional)</FieldLabel>
        <MultiChip
          options={SCENARIO_CHIPS}
          value={form.scenarios}
          onChange={handleScenario}
        />
        {selectedScenarios.length > 0 && (
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {selectedScenarios.map((s: string) => (
              <div key={s} style={{
                padding: '10px 14px',
                background: 'var(--card-fill)',
                border: '1px solid var(--line-hairline)',
                borderRadius: 'var(--radius-card)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                color: 'var(--ink-600)',
                lineHeight: 1.5,
              }}>
                {SCENARIO_IMPACT[s]}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Description textarea */}
      <div style={{ marginBottom: 12 }}>
        <FieldLabel>Deskripsi Ide Startup</FieldLabel>
        <div style={{ position: 'relative' }}>
          <textarea
            value={form.description}
            onChange={e => update('description', e.target.value)}
            placeholder="Ceritakan ide startup Anda — masalah yang diselesaikan, siapa target pengguna, dan apa yang membedakan Anda dari yang sudah ada... (50–500 kata)"
            style={{
              width: '100%',
              minHeight: 180,
              background: 'transparent',
              border: '1px solid var(--line-hairline-strong)',
              borderRadius: 'var(--radius-card)',
              padding: '14px',
              paddingBottom: 30,
              fontFamily: 'var(--font-body)',
              fontSize: '0.9375rem',
              color: 'var(--ink-900)',
              lineHeight: 1.6,
              resize: 'vertical',
              outline: 'none',
              transition: 'border-color var(--motion-micro)',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--agentic)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--line-hairline-strong)' }}
          />
          <span style={{
            position: 'absolute',
            bottom: 10,
            right: 12,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6875rem',
            color: wordColor,
            transition: 'color 0.2s ease',
          }}>
            {words} / 500 kata
          </span>
        </div>
        <FieldError msg={errors.description} />
      </div>
    </div>
  )
}
