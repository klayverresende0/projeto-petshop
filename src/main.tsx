import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { hideLovableBadge } from './lib/hide-lovable-badge'

hideLovableBadge()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
