import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import { useDeleteBook } from '../hooks/useDeleteBook';
import { useAuthStore } from '../store/authStore';
import BookCard from '../components/BookCard';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function BookListPage() {
  const location = useLocation();
  const { books, isLoading, errorMessage, reload } = useBooks();
  const isLoggedIn = useAuthStore((state) => state.isTokenValid());

  // A short success message (e.g. "Dune was added") passed from the form pages
  const [notice, setNotice] = useState<string | null>(
    (location.state as { notice?: string } | null)?.notice ?? null,
  );

  const { bookToDelete, isDeleting, deleteError, askToDelete, cancelDelete, confirmDelete } = useDeleteBook(
    (book) => setNotice(`${book.title} was deleted.`),
  );

  return (
    <>
      <div className="page-header">
        <h1>All books</h1>
        {isLoggedIn && (
          <Link className="btn btn-primary" to="/books/new">
            Add a book
          </Link>
        )}
      </div>

      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
      {deleteError && <ErrorMessage message={deleteError} />}

      {isLoading && <LoadingSpinner message="Loading books…" />}
      {!isLoading && errorMessage && <ErrorMessage message={errorMessage} onRetry={reload} />}
      {!isLoading && !errorMessage && books.length === 0 && (
        <EmptyState title="No books to show" message="There are no books in the library right now.">
          {isLoggedIn && (
            <Link className="btn btn-primary" to="/books/new">
              Add the first book
            </Link>
          )}
        </EmptyState>
      )}
      {!isLoading && !errorMessage && books.length > 0 && (
        <ul className="book-grid">
          {books.map((book) => (
            <li key={book.id}>
              <BookCard book={book} onDelete={isLoggedIn ? askToDelete : undefined} />
            </li>
          ))}
        </ul>
      )}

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