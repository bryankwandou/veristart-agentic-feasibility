import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VERISTART — Agentic Feasibility Engine',
  description: 'Sistem Agentic AI untuk Analisis Kelayakan Ide Startup menggunakan Business Model Canvas dan Market Research Otomatis. 9 agen, 6 fase, skor kelayakan 0–100.',
  keywords: 'startup feasibility, agentic AI, business model canvas, market research, kelayakan startup',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" data-ink-mode="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
