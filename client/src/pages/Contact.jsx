import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={styles.page}>
      <h1>Contact Us</h1>
      {submitted ? (
        <p style={styles.success}>✅ Message sent! We'll get back to you soon.</p>
      ) : (
        <form onSubmit={handleSubmit} style={styles.form}>
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <div style={{ marginBottom: "1rem" }}>
            <label style={styles.label}>Message</label>
            <textarea style={styles.textarea} rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </div>
          <Button type="submit">Send Message</Button>
        </form>
      )}
    </div>
  );
};

const styles = {
  page: { maxWidth: "500px", margin: "4rem auto", padding: "0 1rem" },
  form: { marginTop: "1.5rem" },
  label: { fontSize: "0.9rem", color: "#ccc", display: "block", marginBottom: "0.3rem" },
  textarea: { width: "100%", padding: "0.65rem 0.9rem", borderRadius: "6px", border: "1px solid #444", background: "#16213e", color: "#fff", fontSize: "1rem", resize: "vertical", boxSizing: "border-box" },
  success: { color: "#4caf50", marginTop: "1rem" },
};

export default Contact;
