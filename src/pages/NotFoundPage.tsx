import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState title="Page not found" message="Sorry, that page does not exist.">
      <Link className="btn btn-primary" to="/">
        Go to the home page
      </Link>
    </EmptyState>
  );
}