/**
 * App.tsx — Shell principal de Tierral
 * Wrappea con SmoothScrollProvider y renderiza Home.
 */

import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'
import Home from '@/pages/Home'

export default function App() {
  return (
    <SmoothScrollProvider>
      <Home />
    </SmoothScrollProvider>
  )
}
