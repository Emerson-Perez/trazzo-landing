import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Trazzo — Diseño & Estrategia',
  description: 'Transformamos ideas en experiencias digitales memorables.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="grain">{children}</body>
    </html>
  )
}
