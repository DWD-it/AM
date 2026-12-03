import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Drop the first-paint loader as soon as React has put the page on screen.
const dropBoot = () => {
  const boot = document.getElementById('boot')
  if (boot) {
    boot.style.opacity = '0'
    window.setTimeout(() => boot.remove(), 220)
  }
}

requestAnimationFrame(() => requestAnimationFrame(dropBoot))
