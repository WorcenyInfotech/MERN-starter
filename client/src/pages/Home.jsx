import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROUTES } from "../constants";

const Home = () => {
  const { user } = useAuth();
  return (
    <div style={styles.page}>
      <h1>Welcome{user ? `, ${user.name}` : " to MERN Starter"} 👋</h1>
      <p>A production-ready MERN stack boilerplate with JWT authentication.</p>
      {!user && (
        <div style={styles.actions}>
          <Link to={ROUTES.SIGNUP} style={styles.btnPrimary}>Get Started</Link>
          <Link to={ROUTES.LOGIN} style={styles.btnSecondary}>Login</Link>
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { maxWidth: "700px", margin: "5rem auto", textAlign: "center", padding: "0 1rem" },
  actions: { display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2rem" },
  btnPrimary: { padding: "0.75rem 1.5rem", background: "#e94560", color: "#fff", borderRadius: "6px", textDecoration: "none" },
  btnSecondary: { padding: "0.75rem 1.5rem", border: "1px solid #e94560", color: "#e94560", borderRadius: "6px", textDecoration: "none" },
};

export default Home;
