import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./App.css";
import App from "./App.jsx";


// function removeFromCart(product, quantity) {
//   const exisiting = shoppingCart.find((item) => item.id === product.id);
//   if (!exisiting) return

//   setShoppingCart(
//     cartItems.map((item, index) => {
//       item.quantity === quantity ? cartItems.slice(index, 1) : 
//     }
//   )
// }

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
        <App />
    </BrowserRouter>
  </StrictMode>,
);
