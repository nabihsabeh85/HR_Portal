import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AppShell({ children }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <Link to="/" className="brand">
          HR Portal
        </Link>
        <nav className="menu">
          {!currentUser && (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/signup">Signup</NavLink>
            </>
          )}
          {currentUser?.role === "hr" && <NavLink to="/hr">HR Dashboard</NavLink>}
          {currentUser?.role === "employee" && <NavLink to="/employee">Employee Dashboard</NavLink>}
          {currentUser && (
            <button className="btn btn-ghost" type="button" onClick={onLogout}>
              Logout
            </button>
          )}
        </nav>
      </header>

      <main className="page-wrap">
        {currentUser && (
          <div className="welcome">
            Signed in as <strong>{currentUser.name}</strong> ({currentUser.role})
          </div>
        )}
        {children}
      </main>
    </div>
  );
}

export default AppShell;
