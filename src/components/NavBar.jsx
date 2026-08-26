import { NavLink } from "react-router-dom";
import logo from "../assets/sneakerando-logo.svg";

export default function NavBar() {
  return (
    <nav className="h-20 bg-slate-900 text-white flex items-center justify-between px-4 shadow-md">
      <div className="flex items-center gap-3">
        <NavLink to="/" className="flex items-center" aria-label="Sneakerando home">
          <img src={logo} alt="Sneakerando logo" className="h-12 w-auto" />
        </NavLink>
      </div>
      <ul className="flex items-center gap-5 text-sm font-medium tracking-wide uppercase">
        <li><NavLink to="/" className="text-slate-200 hover:text-orange-400 transition">Home</NavLink></li>
        <li><NavLink to="/shop" className="text-slate-200 hover:text-orange-400 transition">Shop</NavLink></li>
      </ul>
    </nav>
  );
}