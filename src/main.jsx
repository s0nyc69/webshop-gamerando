import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import HomePage from './pages/HomePage.jsx'
import ShopPage from './pages/ShopPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/*" element={<div><h1>404</h1><p>Page not found</p></div>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)