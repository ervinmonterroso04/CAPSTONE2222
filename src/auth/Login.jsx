import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";

import { useAuth } from "./AuthContext";

/** A form that allows users to log into an existing account. */
export default function Login() {
  const { token, login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const goTo = location.state?.from ?? "/";

  const [error, setError] = useState(null);

  if (token) return <Navigate to={goTo} replace />;

  const onLogin = async (formData) => {
    const username = formData.get("username");
    const password = formData.get("password");
    try {
      await login({ username, password });
      navigate(goTo);
    } catch (e) {
      setError(e.message);
    }
  };

  const onDemo = async () => {
    try {
      await demoLogin();
      navigate(goTo);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section className="auth-card">
      <h1>Log in</h1>
      {error && <output className="error">{error}</output>}
      <form action={onLogin}>
        <label>
          Username or email
          <input type="text" name="username" autoComplete="username" required />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </label>
        <button className="primary">Log in</button>
      </form>
      <button type="button" onClick={onDemo}>
        Log in as Demo user
      </button>
      <p>
        No account? <Link to="/register">Sign up</Link>
      </p>
    </section>
  );
}
