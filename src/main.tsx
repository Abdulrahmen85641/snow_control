import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './contexts/AuthContext'
import { DashboardDataProvider } from './contexts/DashboardDataContext'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <DashboardDataProvider>
          <App />
        </DashboardDataProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
