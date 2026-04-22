import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="card">
      <h1>Welcome to the HR Portal</h1>
      <p>
        Manage employee records, approve leave requests, and streamline onboarding with role-based access
        for HR teams and employees.
      </p>
      <div className="inline-actions">
        <Link className="btn" to="/login">
          Login
        </Link>
        <Link className="btn btn-secondary" to="/signup">
          Signup
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
