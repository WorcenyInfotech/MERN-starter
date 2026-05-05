const Loader = () => (
  <div style={styles.wrapper}>
    <div style={styles.spinner} />
  </div>
);

const styles = {
  wrapper: { display: "flex", justifyContent: "center", alignItems: "center", padding: "2rem" },
  spinner: { width: "36px", height: "36px", border: "4px solid #444", borderTop: "4px solid #e94560", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
};

export default Loader;
