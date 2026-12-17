import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style/index.css'
import FestivalApp from './FestivalApp.tsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <FestivalApp />
    </BrowserRouter>
  </StrictMode>,
)
