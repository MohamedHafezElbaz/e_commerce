import './index.css'
import './responsive.css'
import App from './App.tsx'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import CartProvider from './components/context/CartContext.tsx'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename='/e_commerce'>
      <CartProvider>
        <App /> 
        <Toaster position="bottom-right" gutter={12} />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
