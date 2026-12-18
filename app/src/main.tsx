import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import dotenv from "dotenv"
import { AppProvider } from './context/AppContext.tsx'

dotenv.config()

export const server = process.env.SERVER_URL as string

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
)
