const Input = ({ label, error, ...props }) => (
  <div style={styles.wrapper}>
    {label && <label style={styles.label}>{label}</label>}
    <input style={{ ...styles.input, ...(error ? styles.inputError : {}) }} {...props} />
    {error && <span style={styles.error}>{error}</span>}
  </div>
);

const styles = {
  wrapper: { display: "flex", flexDirection: "column", gap: "0.3rem", marginBottom: "1rem" },
  label: { fontSize: "0.9rem", color: "#ccc" },
  input: { padding: "0.65rem 0.9rem", borderRadius: "6px", border: "1px solid #444", background: "#16213e", color: "#fff", fontSize: "1rem", outline: "none" },
  inputError: { borderColor: "#e94560" },
  error: { fontSize: "0.8rem", color: "#e94560" },
};

export default Input;
