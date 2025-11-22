
import React from 'react'
import ReactDOM from 'react-dom/client'
import AppRouter from './router'
import './index.css'
import { seedAdmin } from './utils/auth'

seedAdmin();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
)
