import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoute from './router/AppRoute'
import { AuthProvider } from './context/AuthContext'
import { AlertProvider } from './context/AlertContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AlertProvider>
      <AuthProvider>
        <AppRoute />
      </AuthProvider>
    </AlertProvider>
  </StrictMode>,
)
