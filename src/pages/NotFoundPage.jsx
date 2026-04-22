import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="card">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
