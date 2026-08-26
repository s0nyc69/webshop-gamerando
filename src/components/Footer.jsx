import { NavLink } from "react-router-dom";
import logo from "../assets/sneakerando-logo.svg";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200 px-6 py-8 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Sneakerando logo" className="h-10 w-auto" />
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-5 text-sm uppercase tracking-wide">
          <li><NavLink to="/impressum" className="hover:text-orange-400 transition">Impressum</NavLink></li>
          <li><NavLink to="/kontakt" className="hover:text-orange-400 transition">Kontakt</NavLink></li>
          <li><NavLink to="/datenschutz" className="hover:text-orange-400 transition">Datenschutz</NavLink></li>
        </ul>
      </div>
    </footer>
  );
}