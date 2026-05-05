import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const MainLayout = () => (
  <div style={styles.wrapper}>
    <Navbar />
    <main style={styles.main}>
      <Outlet />
    </main>
    <Footer />
  </div>
);

const styles = {
  wrapper: { display: "flex", flexDirection: "column", minHeight: "100vh" },
  main: { flex: 1, padding: "1rem" },
};

export default MainLayout;
