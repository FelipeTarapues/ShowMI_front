import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Providers from '@/components/Providers'
import A11yPanel from '@/components/A11yPanel'

export const metadata: Metadata = {
  title: 'ShowMI',
  description: 'Descubre tu próxima canción favorita',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a href="#contenido-principal" className="skipLink">
          Saltar al contenido principal
        </a>
        <Providers>
          <Navbar />
          <main id="contenido-principal" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <A11yPanel />
        </Providers>
      </body>
    </html>
  )
}