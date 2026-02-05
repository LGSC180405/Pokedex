// app/layout.tsx (Server Component)
import './globals.css'
import type { Metadata } from 'next'
import NavBar from './BarraPokemones'   // Importamos el componente cliente

export const metadata: Metadata = {
  title: 'Pokédex - Explora el mundo Pokémon',
  description: 'Descubre información detallada de tus Pokémon favoritos',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">
        <NavBar />   {/* Aquí sí puedes usarlo */}
        {children}
      </body>
    </html>
  )
}