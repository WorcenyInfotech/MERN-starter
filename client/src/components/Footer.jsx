const Footer = () => (
  <footer style={styles.footer}>
    <p>© {new Date().getFullYear()} MERN Starter. All rights reserved.</p>
  </footer>
);

const styles = {
  footer: { textAlign: "center", padding: "1rem", background: "#1a1a2e", color: "#aaa", fontSize: "0.85rem" },
};

export default Footer;
