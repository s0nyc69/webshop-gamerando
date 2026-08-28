import { NavLink } from "react-router-dom";
import logo from "../assets/sneakerando-logo.svg";

import LoginForm from "./LoginForm";
import { useState } from "react";

export default function NavBar() {

  const [ loggedIn, setLoggedIn ] = useState(localStorage.getItem('user'));

  return (
    <nav className="h-20 bg-slate-900 text-white flex items-center justify-between px-8 shadow-md">
      <div className="flex items-center gap-3">
        <NavLink to="/" className="flex items-center" aria-label="Sneakerando home">
          <img src={logo} alt="Sneakerando logo" className="h-12 w-auto" />
        </NavLink>
      </div>
      <ul className="flex items-center gap-5 text-sm font-medium uppercase">
        <li><NavLink to="/" className="text-slate-200 hover:text-orange-400 transition">Home</NavLink></li>
        <li><NavLink to="/shop" className="text-slate-200 hover:text-orange-400 transition">Shop</NavLink></li>
        <li><NavLink to="/kasse" className="text-slate-200 hover:text-orange-400 transition">Kasse</NavLink></li>
        <li>
          <LoginForm loggedIn={loggedIn} setLoggedIn={setLoggedIn}/>
        </li>
      </ul>
    </nav>
  );
}