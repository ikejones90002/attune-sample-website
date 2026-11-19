import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <header className="page-header">
        <h1 className="page-title">Page not found</h1>
        <p className="page-subtitle">
          We couldn&apos;t find the page you were looking for. It may have moved, or the
          link may have a typo.
        </p>
      </header>
      <p>
        <Link to="/" className="btn-primary">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
