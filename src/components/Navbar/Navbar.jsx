import "./Navbar.css";
import logo from "../../assets/logo.png";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Jovem Tech" />
        <h1>Jovem Tech</h1>
      </div>

      <nav className="navbar-right">
        <NavLink to="/" end>
          Início
        </NavLink>

        {user && (
          <NavLink to="/reservas">
            Reservas
          </NavLink>
        )}

        {!user ? (
          <NavLink to="/login">
            Login
          </NavLink>
        ) : (
          <button className="logout-btn" onClick={logout}>
            Sair
          </button>
        )}
      </nav>
    </header>
  );
}