import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";

import { useAuth } from "./AuthContext";

/** A form that allows users to register for a new account */
export default function Register() {
  const { token, register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  if (token) return <Navigate to="/" replace />;

  const onRegister = async (formData) => {
    const username = formData.get("username").trim();
    const email = formData.get("email").trim();
    const password = formData.get("password");
    const confirm = formData.get("confirm");

    if (password.length < 8)
      return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords must match.");

    try {
      await register({ username, email, password });
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section className="auth-card">
      <h1>Create an account</h1>
      {error && <output className="error">{error}</output>}
      <form action={onRegister}>
        <label>
          Username
          <input
            type="text"
            name="username"
            autoComplete="username"
            minLength={3}
            maxLength={30}
            required
          />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Password (8+ characters)
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>
        <label>
          Confirm password
          <input
            type="password"
            name="confirm"
            autoComplete="new-password"
            required
          />
        </label>
        <button className="primary">Sign up</button>
      </form>
      <p>
        Have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}
