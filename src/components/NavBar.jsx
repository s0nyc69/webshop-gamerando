import { useContext, useState } from "react";
import CartContext from "../contexts/CartContext";
import { Link, NavLink } from "react-router-dom";

import logo from "../assets/sneakerando-logo.svg";
import LoginForm from "./LoginForm";

export default function NavBar() {
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem("user"));
  const { cartItems } = useContext(CartContext);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed z-100 w-full h-20 bg-slate-900 text-white flex items-center justify-between px-8 shadow-md">
      <div className="flex items-center gap-3">
        <NavLink
          to="/"
          className="flex items-center"
          aria-label="Sneakerando home"
        >
          <img src={logo} alt="Sneakerando logo" className="h-12 w-auto" />
        </NavLink>
      </div>
      <ul className="flex items-center gap-5 text-sm font-medium uppercase">
        <li>
          <NavLink
            to="/"
            className="text-slate-200 hover:text-orange-400 transition"
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/shop"
            className="text-slate-200 hover:text-orange-400 transition"
          >
            Shop
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/kasse"
            className="text-slate-200 hover:text-orange-400 transition"
          >
            Kasse
          </NavLink>
        </li>
        <li>
          <Link
            className="px-4 py-2 border-white border-1 rounded-lg hover:border-orange-500"
            to="/cart"
            onClick={() => setOpen(false)}
          >
            Warenkorb ({cartCount})
          </Link>
        </li>
        <li>
          <LoginForm loggedIn={loggedIn} setLoggedIn={setLoggedIn} />
        </li>
      </ul>
    </nav>
  );
}
