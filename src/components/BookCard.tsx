import { Link } from 'react-router-dom';
import type { Book } from '../types/book';
import StatusBadge from './StatusBadge';
import Button from './Button';

interface BookCardProps {
  book: Book;
  onDelete?: (book: Book) => void; // only passed in for logged-in users
}

export default function BookCard({ book, onDelete }: BookCardProps) {
  return (
    <article className="book-card">
      <h2>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p className="book-author">by {book.author}</p>
      <p className="book-meta">
        {book.genre} · {book.publicationYear}
      </p>
      <StatusBadge status={book.status} />

      {onDelete && (
        <div className="card-actions">
          <Link className="btn btn-secondary" to={`/books/${book.id}/edit`} aria-label={`Edit ${book.title}`}>
            Edit
          </Link>
          <Button variant="danger" onClick={() => onDelete(book)} aria-label={`Delete ${book.title}`}>
            Delete
          </Button>
        </div>
      )}
    </article>
  );
}