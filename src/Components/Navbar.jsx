import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
        <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
                Home
            </NavLink>
            <NavLink to="/shop" className={({ isActive }) => (isActive ? "active" : "")}>
                Shop
            </NavLink>
            <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>
                Admin Portal
            </NavLink>
        </nav>
    </header>
  );
}