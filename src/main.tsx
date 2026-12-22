import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AccessGate from '@/components/AccessGate'
import Planning from '@/components/Planning'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AccessGate>{(seasons) => <Planning seasons={seasons} />}</AccessGate>
  </StrictMode>,
)
