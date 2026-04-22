import { Link } from "react-router-dom";

function UnauthorizedPage() {
  return (
    <section className="card">
      <h1>Unauthorized</h1>
      <p>You do not have permission to view this page.</p>
      <Link to="/login" className="btn">
        Return to Login
      </Link>
    </section>
  );
}

export default UnauthorizedPage;
