import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../services/authService";
import { ROUTES } from "../constants";
import Input from "../components/Input";
import Button from "../components/Button";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setErrors({});
    setLoading(true);
    try {
      await signupUser(form);
      navigate(ROUTES.LOGIN);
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
        <h2 style={styles.title}>Create Account</h2>
        {serverError && <p style={styles.error}>{serverError}</p>}
        <form onSubmit={handleSubmit}>
          <Input label="Name" value={form.name} onChange={set("name")} error={errors.name} placeholder="John Doe" />
          <Input label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} placeholder="john@example.com" />
          <Input label="Password" type="password" value={form.password} onChange={set("password")} error={errors.password} placeholder="Min 6 characters" />
          <Button type="submit" loading={loading}>Sign Up</Button>
        </form>
        <p style={styles.footer}>Already have an account? <Link to={ROUTES.LOGIN}>Login</Link></p>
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

export default Signup;
