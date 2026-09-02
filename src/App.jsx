import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";

import UserContext from "./contexts/UserContext.jsx";
import CartContext from "./contexts/CartContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import Footer from "./components/Footer.jsx";
import NavBar from "./components/NavBar.jsx";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  } );

  const [cartMessage, setCartMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (cartMessage) {
      const timeout = setTimeout(() => setCartMessage(""), 3000);
      return () => clearTimeout(timeout);
    }
  }, [cartMessage]);

  function login(userData) {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  function addToCart(product, quantity = 1) {
    const existing = cartItems.find((item) => item.id === product.id);

    if (existing) {
      const totalQuantity = existing.quantity + quantity;
      if (totalQuantity <= product.stock) {
        setCartItems(
          cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: totalQuantity }
              : item,
          ),
        );
        setCartMessage(`Added ${quantity} of ${product.name} to cart.`);
      } else {
        setCartMessage(
          `Cannot add ${quantity} of ${product.name}. Only ${product.stock - existing.quantity} left in stock.`,
        );
      }
    } else {
      if (quantity <= product.stock) {
        setCartItems([...cartItems, { ...product, quantity }]);
        setCartMessage(`Added ${quantity} of ${product.name} to cart.`);
      }
    }
  }

  function clearCart() {
    setCartItems([]);
    setCartMessage("Warenkorb wurde geleert.");
  }

  function removeFromCart(product, quantity = 1) {
    const existing = cartItems.find((item) => item.id === product.id);
    console.log(
      "Removing from cart:",
      product,
      "Quantity:",
      quantity,
      "Existing:",
      existing,
    );

    if (existing) {
      if (existing.quantity > quantity) {
        setCartItems(
          cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity - quantity }
              : item,
          ),
        );
        setCartMessage(`Removed ${quantity} of ${product.name} from cart.`);
      } else {
        setCartItems(cartItems.filter((item) => item.id !== product.id));
        setCartMessage(`Removed all of ${product.name} from cart.`);
      }
    }
  }

  return (
    <UserContext
      value={{
        user,
        login,
        logout,
      }}
    >
      <CartContext
        value={{
          cartItems,
          addToCart,
          clearCart,
          removeFromCart,
          cartMessage,
          setCartMessage,
        }}
      >
        <div className="flex flex-col min-h-screen">
          <NavBar />
          <main className="mt-24 flex-grow-1">
            {cartMessage && (
              <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3">
                {cartMessage}
              </div>
            )}
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/kasse" element={<CheckoutPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/products/:id" element={<ProductPage />} />
              <Route
                path="/impressum"
                element={
                  <div>
                    <h1>Impressum</h1>
                    <p>This is the impressum page.</p>
                  </div>
                }
              />
              <Route
                path="/kontakt"
                element={
                  <div>
                    <h1>Kontakt</h1>
                    <p>This is the kontakt page.</p>
                  </div>
                }
              />
              <Route
                path="/datenschutz"
                element={
                  <div>
                    <h1>Datenschutz</h1>
                    <p>This is the datenschutz page.</p>
                  </div>
                }
              />
              <Route
                path="*"
                element={
                  <div>
                    <h1>404</h1>
                    <p>Page not found</p>
                  </div>
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </CartContext>
    </UserContext>
  );
}

export default App;
