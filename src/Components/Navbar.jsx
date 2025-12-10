import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { ThemeContext } from "../Context/ThemeContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [search, setSearch] = useState("");

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        theme === "dark" ? "navbar-dark bg-black" : "navbar-dark bg-black"
      } shadow`}
    >
      <div className="container">
        <Link className="navbar-brand text-warning fw-bold" to="/">
          🛒 ECart
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/account" className="nav-link">
                My Account
              </Link>
            </li>
          </ul>

          <input
            type="text"
            className="form-control me-2"
            style={{ maxWidth: "250px" }}
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>
            {" "}
            <i className="bi bi-search"></i>
          </button>

          <Link to="/cart" className="btn btn-warning me-5 padding-2">
            Cart ({cart.length})
          </Link>

          <button className="btn btn-outline-secondary" onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </nav>
  );
}
