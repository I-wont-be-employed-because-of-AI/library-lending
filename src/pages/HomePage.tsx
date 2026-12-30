import { Link } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function HomePage() {
  const { books, isLoading, errorMessage, reload } = useBooks();
  const featuredBooks = books.slice(0, 3);

  return (
    <>
      <h1>Welcome to Library Lending</h1>
      <p>Browse our collection and see which books are ready to borrow.</p>
      <p>
        <Link className="btn btn-primary" to="/books">
          Browse all books
        </Link>
      </p>

      <section aria-label="Featured books">
        {isLoading && <LoadingSpinner message="Loading books…" />}
        {!isLoading && errorMessage && <ErrorMessage message={errorMessage} onRetry={reload} />}
        {!isLoading && !errorMessage && books.length === 0 && (
          <EmptyState title="No books yet" message="The library catalogue is empty." />
        )}
        {!isLoading && !errorMessage && featuredBooks.length > 0 && (
          <ul className="book-grid">
            {featuredBooks.map((book) => (
              <li key={book.id}>
                <BookCard book={book} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}