const Button = ({ children, loading = false, ...props }) => (
  <button disabled={loading} style={styles.btn} {...props}>
    {loading ? "Loading..." : children}
  </button>
);

const styles = {
  btn: { width: "100%", padding: "0.75rem", background: "#e94560", color: "#fff", border: "none", borderRadius: "6px", fontSize: "1rem", cursor: "pointer" },
};

export default Button;
