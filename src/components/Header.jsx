import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">JL</div>
        <span className="site-title">Portfolio</span>
      </div>

      <nav className="header-nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Accueil
        </NavLink>
        <NavLink to="/parcours" className={({ isActive }) => (isActive ? "active" : "")}>
          Parcours
        </NavLink>
        <NavLink to="/projets" className={({ isActive }) => (isActive ? "active" : "")}>
          Projets
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
}
