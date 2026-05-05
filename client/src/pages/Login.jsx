import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { ROUTES } from "../constants";
import Input from "../components/Input";
import Button from "../components/Button";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = "Email is required";
    if (!form.password) errs.password = "Password is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setErrors({});
    setLoading(true);
    try {
      const { data } = await loginUser(form);
      login(data.user, data.token);
      navigate(ROUTES.HOME);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        {serverError && <p style={styles.error}>{serverError}</p>}
        <form onSubmit={handleSubmit}>
          <Input label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} placeholder="john@example.com" />
          <Input label="Password" type="password" value={form.password} onChange={set("password")} error={errors.password} placeholder="Your password" />
          <Button type="submit" loading={loading}>Login</Button>
        </form>
        <p style={styles.footer}>Don't have an account? <Link to={ROUTES.SIGNUP}>Sign Up</Link></p>
      </div>
    </div>
  );
};

const styles = {
  page: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" },
  card: { background: "#16213e", padding: "2.5rem", borderRadius: "10px", width: "100%", maxWidth: "420px" },
  title: { marginBottom: "1.5rem", textAlign: "center" },
  error: { color: "#e94560", marginBottom: "1rem", fontSize: "0.9rem", textAlign: "center" },
  footer: { textAlign: "center", marginTop: "1.2rem", fontSize: "0.9rem", color: "#aaa" },
};

export default Login;
