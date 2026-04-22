import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const result = login(form);
    if (!result.success) {
      setError(result.message);
      return;
    }
    navigate(result.user.role === "hr" ? "/hr" : "/employee");
  };

  return (
    <section className="card auth-card">
      <h1>Login</h1>
      <p className="hint">Demo HR: hr@company.com / Password123!</p>
      <p className="hint">Demo Employee: john@company.com / Password123!</p>
      <form onSubmit={onSubmit} className="form-grid">
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            minLength={8}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">
          Sign In
        </button>
      </form>
      <p>
        No account yet? <Link to="/signup">Create one</Link>
      </p>
    </section>
  );
}

export default LoginPage;
