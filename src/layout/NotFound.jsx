import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p className="muted">We could not find that page.</p>
      <Link className="button primary" to="/">Back to home</Link>
    </section>
  );
}
