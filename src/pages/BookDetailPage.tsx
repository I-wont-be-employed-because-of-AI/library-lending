import { Link, useNavigate, useParams } from 'react-router-dom';
import { useBook } from '../hooks/useBooks';
import { useDeleteBook } from '../hooks/useDeleteBook';
import { useAuthStore } from '../store/authStore';
import StatusBadge from '../components/StatusBadge';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function BookDetailPage() {
  const { id } = useParams(); // for /books/3 this gives "3"
  const navigate = useNavigate();
  const { book, isLoading, errorMessage, reload } = useBook(Number(id));
  const isLoggedIn = useAuthStore((state) => state.isTokenValid());

  const { bookToDelete, isDeleting, deleteError, askToDelete, cancelDelete, confirmDelete } = useDeleteBook(
    (deleted) => navigate('/books', { state: { notice: `${deleted.title} was deleted.` } }),
  );

  if (isLoading) return <LoadingSpinner message="Loading book…" />;
  if (errorMessage) return <ErrorMessage message={errorMessage} onRetry={reload} />;
  if (!book) {
    return (
      <EmptyState title="Book not found" message="We could not find a book with that address.">
        <Link className="btn btn-primary" to="/books">
          Back to all books
        </Link>
      </EmptyState>
    );
  }

  return (
    <>
      <p>
        <Link to="/books">← Back to all books</Link>
      </p>
      <article className="detail">
        <h1>{book.title}</h1>
        <StatusBadge status={book.status} />
        <dl>
          <dt>Author</dt>
          <dd>{book.author}</dd>
          <dt>Genre</dt>
          <dd>{book.genre}</dd>
          <dt>Year published</dt>
          <dd>{book.publicationYear}</dd>
          <dt>ISBN</dt>
          <dd>{book.isbn}</dd>
          <dt>Summary</dt>
          <dd>{book.description || 'No summary provided.'}</dd>
        </dl>

        {deleteError && <ErrorMessage message={deleteError} />}

        {isLoggedIn && (
          <div className="card-actions">
            <Link className="btn btn-secondary" to={`/books/${book.id}/edit`}>
              Edit book
            </Link>
            <Button variant="danger" onClick={() => askToDelete(book)}>
              Delete book
            </Button>
          </div>
        )}
      </article>

      {bookToDelete && (
        <ConfirmDialog
          title="Delete this book?"
          message={`Are you sure you want to delete “${bookToDelete.title}”? This cannot be undone.`}
          isBusy={isDeleting}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </>
  );
}