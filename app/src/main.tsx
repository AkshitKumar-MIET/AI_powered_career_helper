import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import dotenv from "dotenv"
import { AppProvider } from './context/AppContext.tsx'
import {GoogleOAuthProvider} from "@react-oauth/google"

dotenv.config()

export const server = process.env.SERVER_URL as string

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <GoogleOAuthProvider clientId={process.env.GOOGLE_CLIENT_ID as string}>
        <App />
      </GoogleOAuthProvider>
    </AppProvider>
  </StrictMode>,
)
