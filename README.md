# VeriStart

**Agentic AI feasibility analysis for startup ideas — Business Model Canvas plus automated market research, expressed as a nine-agent pipeline and a seven-factor weighted score.**

**Live prototype:** https://veristart.vercel.app
**Repository:** https://github.com/bryankwandou/veristart-agentic-feasibility

---

## Scope statement — read this first

VeriStart is a **frontend prototype**. There is no backend, no database, no authentication, and no live language-model call in this repository. Every number, agent trace, and report section on the deployed site is a scripted demonstration of a designed interaction, not the output of a running analysis pipeline.

This is deliberate and it is the actual deliverable. The prototype exists to demonstrate that the nine-agent architecture and the seven-factor weighted scoring formula described in the underlying research proposal can be expressed as a coherent, credible product surface. It is the interaction and information design being validated here, not model quality.

Anything in this document describing agents, weights, or phases refers to the **designed architecture** the interface represents. Where the interface only simulates a behaviour, this README says so.

---

## Problem

Roughly nine in ten startups fail in their early years. The failure causes are well documented and consistently non-technical:

| Cause | Share |
| --- | --- |
| No real market need | 42% |
| Ran out of capital too early | 29% |
| Pricing and operating-cost mistakes | 16% |
| Poor launch timing | 14% |

Founders are told to validate before they build. In practice, validation demands market sizing, competitor mapping, sentiment reading, regulatory checking, and financial modelling — work that is slow, expensive, and requires skills a first-time founder usually does not have. So validation gets skipped, and the assumptions that kill the company are never made explicit.

Business Model Canvas forces those assumptions into the open across nine blocks. Market research supplies the empirical evidence behind them. Both directly address the top three failure causes. Neither is accessible to founders without money or analyst training.

## Approach

VeriStart's design proposes structured founder input as the entry point rather than an open chat box. A founder describes the idea through a guided multi-step form. That structured input then flows through a six-phase pipeline staffed by nine specialised agents, each with a fixed mandate, rather than one general model asked to do everything at once.

The output is not a verdict. It is a decomposed feasibility report where each of seven weighted factors carries its own score and its own reasoning — so a founder can see *which* assumption is weak, not merely that the idea scored 68.

### The nine agents

| # | Code | Agent | Phase |
| --- | --- | --- | --- |
| 01 | ORC | Orchestrator | 1 — Strategic initialisation |
| 02 | BMC | Business Model Canvas | 2 — Canvas construction |
| 03 | MKT | Market Research | 3 — Research and market intelligence |
| 04 | CMP | Competitor Analysis | 3 — Research and market intelligence |
| 05 | SNT | Sentiment and Social | 3 — Research and market intelligence |
| 06 | RSK | Risk Analysis | 4 — Risk and regulatory |
| 07 | REG | Regulatory Intelligence | 4 — Risk and regulatory |
| 08 | FIN | Financial Modelling | 5 — Financial projection |
| 09 | REC | Recommendation | 6 — Synthesis |

Phase 3 runs its three agents in parallel; phase 4 runs its two in parallel. The Orchestrator opens the run and the Recommendation agent closes it. The processing screen visualises this fan-out and re-convergence.

### The seven-factor weighted score

The signature interface element is the **Weighted Feasibility Bar**. Each segment's *width* is its fixed weight in the formula, and its *fill* is the score that factor received. A founder reads importance and performance in a single glance, and a strong score on an 8%-weight factor can never visually masquerade as a strong overall result.

| Code | Factor | Weight |
| --- | --- | --- |
| MKT | Market validation | 20% |
| BM | Business model | 18% |
| RSK | Risk profile | 17% |
| CA | Competitive position | 15% |
| FIN | Financial sustainability | 12% |
| DEM | Demand validation | 10% |
| REG | Regulatory feasibility | 8% |

Weights total 100%. Score bands are colour-coded at 75, 60, and 45 — teal, amber, clay, and rust — so the same threshold language is used everywhere in the report.

Implementation: [`components/WeightedFeasibilityBar.tsx`](components/WeightedFeasibilityBar.tsx). It renders in three modes — `skeletal` on the landing page, `building` during the processing animation, and `full` in the finished report.

---

## Screens

The prototype is intentionally four screens. There is no admin dashboard, no settings, no multi-tenancy.

| Route | Screen | Purpose |
| --- | --- | --- |
| [`/`](app/page.tsx) | Landing | Problem framing, agent roster, phase map, skeletal feasibility bar |
| [`/form`](app/form/page.tsx) | Input wizard | Multi-step structured idea capture with segmented controls and multi-chip selection |
| [`/processing`](app/processing/page.tsx) | Pipeline transition | Animated six-phase, nine-agent execution trace |
| [`/results`](app/results/page.tsx) | Feasibility report | Full weighted bar, per-factor breakdown, BMC summary, recommendation |

## Design system

The visual doctrine is **"no background"** — the page surface stays uniform and hierarchy is carried by type, weight, rule lines, and instrument-style components rather than by cards floating on tinted panels. It reads closer to a measuring instrument than to a marketing site, which is the intended register for a document a founder is meant to trust.

Supporting components: [`InstrumentDial`](components/InstrumentDial.tsx), [`ProgressStepper`](components/ProgressStepper.tsx), [`AgentCard`](components/AgentCard.tsx), [`SegmentedControl`](components/SegmentedControl.tsx), [`MultiChip`](components/MultiChip.tsx), [`CountUp`](components/CountUp.tsx), and [`InkModeToggle`](components/InkModeToggle.tsx) for light and dark ink modes.

Interface copy is in Indonesian, matching the intended presentation audience.

## Stack

- Next.js 16.2 with the App Router, React 19.2, TypeScript 5
- Tailwind CSS v4 via `@tailwindcss/postcss`
- GSAP 3.15 for scroll-linked and pipeline choreography, loaded dynamically to avoid SSR issues
- Framer Motion 12 for component state transitions
- `lucide-react` for iconography, `clsx` and `tailwind-merge` for class composition

No backend dependencies, no API keys, no environment variables.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The intended demo path is `/` → `/form` → `/processing` → `/results`.

```bash
npm run build
npm start
```

## Research context

VeriStart is the prototype component of an undergraduate final project (Tugas Akhir) in Informatics Engineering at Universitas Atma Jaya Makassar, 2026, titled *"Penerapan Sistem Agentic AI untuk Analisis Kelayakan Ide Startup Menggunakan Business Model Canvas dan Market Research Otomatis."*

The research is Research and Development (R&D) with a quantitative evaluation approach, with recommendation quality intended to be measured through F1-score, Content Validity Index (CVI), and System Usability Scale (SUS).

The identified gap against prior work — BusiAgent (Wang & Zhang, 2025), Belcak et al. (2025), Guo et al. (2024) — is that no existing system integrates automated BMC construction, real-time market research, competitor analysis, public sentiment analysis, database-backed regulatory assessment, IDR financial projection, risk analysis, and a composite feasibility score into a single nine-agent system built specifically for startup idea validation from structured input.

The full design brief and proposal appendix live at [`../MEGAPROMPT_DESIGN_MOCKUP_AGENTIC_STARTUP_FEASIBILITY.md`](../MEGAPROMPT_DESIGN_MOCKUP_AGENTIC_STARTUP_FEASIBILITY.md).

## Known limitations

- No backend, database, authentication, or persistence. Form input does not reach the results screen.
- No live LLM inference. The nine agents are visualised, not executed.
- Report figures on `/results` are fixed demonstration values, not computed output.
- Regulatory and financial content is illustrative and is not advice.
- No test suite, no lint configuration, and no CI in this repository.
- Not multi-tenant and not intended for production deployment.

## Roadmap to a working system

1. Replace the scripted processing screen with a real orchestration runtime (LangGraph, CrewAI, or AutoGen).
2. Implement the nine agent mandates as isolated, individually testable units with explicit tool access.
3. Connect market, competitor, sentiment, and regulatory data sources behind a caching layer.
4. Persist runs so a report is reproducible and auditable rather than regenerated.
5. Run the planned F1-score, CVI, and SUS evaluation against the working system.

## Author

Vincentius Bryan Kwandou — NIM 2361021, Informatics Engineering, Faculty of Information Technology, Universitas Atma Jaya Makassar.

## Licence

Not currently licensed for reuse. Academic prototype.
