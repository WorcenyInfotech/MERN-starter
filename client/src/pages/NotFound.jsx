import { Link } from "react-router-dom";
import { ROUTES } from "../constants";

const NotFound = () => (
  <div style={styles.page}>
    <h1 style={styles.code}>404</h1>
    <p>Oops! The page you're looking for doesn't exist.</p>
    <Link to={ROUTES.HOME} style={styles.link}>← Back to Home</Link>
  </div>
);

const styles = {
  page: { textAlign: "center", marginTop: "6rem" },
  code: { fontSize: "5rem", color: "#e94560", margin: 0 },
  link: { display: "inline-block", marginTop: "1.5rem", color: "#e94560" },
};

export default NotFound;
