import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId='412415625287-qavuv5nagst6c0904v36i11nun2rsptl.apps.googleusercontent.com' >
        <App />
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
