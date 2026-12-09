import { Link } from "react-router";

function NotFound() {
  return (
    <section className="container not-found-section">
      <div className="not-found-card">
        <span className="eyebrow">404 Error</span>
        <h1>Page Not Found</h1>
        <p>
          The page you are looking for does not exist or may have moved. Head back to explore
          Kathmandu, Jhapa, and Ulsan.
        </p>
        <Link to="/" className="btn-primary">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
