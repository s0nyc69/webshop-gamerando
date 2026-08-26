import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import './App.css'
import HomePage from './pages/HomePage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import ProductPage from './pages/ProductPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/impressum" element={<div><h1>Impressum</h1><p>This is the impressum page.</p></div>} />
        <Route path="/kontakt" element={<div><h1>Kontakt</h1><p>This is the kontakt page.</p></div>} />
        <Route path="/datenschutz" element={<div><h1>Datenschutz</h1><p>This is the datenschutz page.</p></div>} />
        <Route path="*" element={<div><h1>404</h1><p>Page not found</p></div>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)