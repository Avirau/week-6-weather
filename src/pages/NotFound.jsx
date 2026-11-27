import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="prose">
      <h1>Page not found</h1>
      <p>The page you asked for does not exist.</p>
      <Link className="btn" to="/">Back to the dashboard</Link>
    </section>
  );
}
