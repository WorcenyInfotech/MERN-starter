import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROUTES } from "../constants";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <nav style={styles.nav}>
      <Link to={ROUTES.HOME} style={styles.brand}>MERN App</Link>
      <div style={styles.links}>
        <Link to={ROUTES.HOME}>Home</Link>
        <Link to={ROUTES.ABOUT}>About</Link>
        <Link to={ROUTES.CONTACT}>Contact</Link>
        {user ? (
          <>
            <span style={styles.greeting}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to={ROUTES.LOGIN}>Login</Link>
            <Link to={ROUTES.SIGNUP}>Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 2rem", background: "#1a1a2e", color: "#fff" },
  brand: { fontWeight: "bold", fontSize: "1.2rem", color: "#e94560", textDecoration: "none" },
  links: { display: "flex", gap: "1.2rem", alignItems: "center" },
  greeting: { color: "#aaa", fontSize: "0.9rem" },
  btn: { background: "transparent", border: "1px solid #e94560", color: "#e94560", padding: "0.3rem 0.8rem", cursor: "pointer", borderRadius: "4px" },
};

export default Navbar;
