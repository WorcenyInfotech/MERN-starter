const About = () => (
  <div style={styles.page}>
    <h1>About</h1>
    <p>This is a clean, scalable MERN stack starter project built with React (Vite), Node.js, Express, MongoDB, and JWT authentication.</p>
    <ul style={styles.list}>
      <li>⚡ Vite-powered React frontend</li>
      <li>🔐 JWT-based authentication</li>
      <li>🗄️ MongoDB with Mongoose ODM</li>
      <li>🧩 Modular and reusable component structure</li>
    </ul>
  </div>
);

const styles = {
  page: { maxWidth: "700px", margin: "4rem auto", padding: "0 1rem" },
  list: { marginTop: "1.5rem", lineHeight: "2.2" },
};

export default About;
