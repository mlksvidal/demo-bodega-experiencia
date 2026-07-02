/**
 * Home.tsx — Página principal de Tierral
 * Compone todas las secciones en orden con sus ids de anchor.
 */

import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import Story from '@/components/sections/Story'
import Wines from '@/components/sections/Wines'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Story />
        <Wines />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
