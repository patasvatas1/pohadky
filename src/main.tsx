import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { App } from './App.tsx'
import { hlidejAktualizace } from './lib/aktualizace.ts'
import { DataProvider } from './lib/data.tsx'

hlidejAktualizace()

createRoot(document.getElementById('root')!).render(
  <StrictMode><DataProvider><App /></DataProvider></StrictMode>,
)
