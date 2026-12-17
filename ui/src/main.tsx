import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style/index.css'
// import FestivalApp from './FestivalApp.tsx'
import { BrowserRouter } from 'react-router'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App></App>
      {/* <FestivalApp /> */}
    </BrowserRouter>
  </StrictMode>,
)
