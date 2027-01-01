import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { App } from './App.tsx'
import { hlidejAktualizace } from './lib/aktualizace.ts'
import { DataProvider } from './lib/data.tsx'
import { Brana } from './screens/Brana.tsx'

hlidejAktualizace()

createRoot(document.getElementById('root')!).render(
  <StrictMode><Brana><DataProvider><App /></DataProvider></Brana></StrictMode>,
)
