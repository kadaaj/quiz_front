import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'  // ← SEM O .jsx DUPLICADO!
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)