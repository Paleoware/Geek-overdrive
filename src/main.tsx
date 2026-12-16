import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/oxanium/500.css'
import '@fontsource/oxanium/700.css'
import '@fontsource/audiowide/400.css'
import '@fontsource/press-start-2p/400.css'
import './styles.css'
import './map-mobile.css'
import './anime-motion.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
