import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LombardiCanvas } from './LombardiCanvas'
import './index.scss'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LombardiCanvas />
  </StrictMode>,
)
