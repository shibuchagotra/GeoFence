import { Outlet, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function AdminLayout() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Admin";

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">

        {/* LOGO */}
        <div className="nav-logo">
          <span>📡</span> GeoFence<span className="nav-pro">Pro</span>
        </div>

        {/* LINKS */}
        <div className="nav-links">

          <NavLink
            to="/admin"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/history"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Attendance History
          </NavLink>

        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">
          <div className="nav-user">
            <span className="nav-avatar">
              {userName.charAt(0).toUpperCase()}
            </span>
            <span className="nav-name">{userName}</span>
            <span className="nav-badge">Admin</span>
          </div>

          <button className="nav-logout" onClick={logout}>
            Logout
          </button>
        </div>

      </nav>

      {/* PAGE CONTENT */}
      <Outlet />
    </>
  );
}

export default AdminLayout;