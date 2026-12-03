import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Remove the first-paint loader as soon as React has rendered the page.
const dropBoot = () => {
  const root = document.getElementById('root');
  if (root && root.querySelector('section')) {
    const boot = document.getElementById('boot');
    if (boot) boot.remove();
  } else {
    requestAnimationFrame(dropBoot);
  }
};
requestAnimationFrame(dropBoot);
