import { Link, useNavigate } from "react-router-dom";
import ThemeSwitcher from "./ThemeSwitcher.jsx";
import { getSession, logout } from "../auth.js";
import logo from "../assets/jufe-logo.png";

export default function Navbar() {
  const user = getSession();
  const nav = useNavigate();

  const onLogout = () => {
    logout();
    nav("/");
    window.location.reload();
  };

  return (
    <>
      <div className="topbar py-2">
        <div className="container d-flex justify-content-between flex-wrap gap-2 align-items-center">
          <div className="d-flex align-items-center gap-3">
            <span className="pill">
              <span className="fw-semibold">江西财经大学</span>
              <span className="opacity-75">Campus Services</span>
            </span>
            <span className="opacity-75 d-none d-md-inline">Campus Event & Activity Hub</span>
          </div>

          <div className="d-flex gap-3 align-items-center">
            <a href="#" onClick={(e) => e.preventDefault()}>
              Portal
            </a>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Help
            </a>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Contact
            </a>
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-jufe">
        <div className="container">
          {/* ✅ Updated brand area */}
          <Link className="navbar-brand" to="/">
            <div className="brand-wrap">
              <img className="brand-logo" src={logo} alt="JUFE logo" />
              <div className="brand-text">
                <div className="brand-cn">江西财经大学</div>
                <div className="brand-en">Jiangxi University of Finance and Economics</div>
                <div className="brand-app">Campus Event & Activity Hub</div>
              </div>
            </div>
          </Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Events
                </Link>
              </li>

              {user && (
                <li className="nav-item">
                  <Link className="nav-link" to="/me">
                    My Registrations
                  </Link>
                </li>
              )}

              {user && (user.role === "organizer" || user.role === "admin") && (
                <li className="nav-item">
                  <Link className="nav-link" to="/create">
                    Create Event
                  </Link>
                </li>
              )}
            </ul>

            <div className="d-flex align-items-center gap-2">
              <ThemeSwitcher />

              {user ? (
                <>
                  <span className="small">
                    Hi, <b>{user.username}</b> ({user.role})
                  </span>
                  <button className="btn btn-outline-danger btn-sm" onClick={onLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link className="btn btn-outline-primary btn-sm" to="/login">
                    Login
                  </Link>
                  <Link className="btn btn-jufe btn-sm" to="/register">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
