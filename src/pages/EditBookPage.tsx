import { Link, useNavigate, useParams } from 'react-router-dom';
import type { BookFormValues } from '../types/book';
import { useBook } from '../hooks/useBooks';
import { useBookStore } from '../store/bookStore';
import { toBookData, toFormValues } from '../utils/bookForm';
import BookForm from '../components/BookForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function EditBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editBook = useBookStore((state) => state.editBook);
  const { book, isLoading, errorMessage, reload } = useBook(Number(id));

  if (isLoading) return <LoadingSpinner message="Loading book…" />;
  if (errorMessage) return <ErrorMessage message={errorMessage} onRetry={reload} />;
  if (!book) {
    return (
      <EmptyState title="Book not found" message="We could not find a book to edit.">
        <Link className="btn btn-primary" to="/books">
          Back to all books
        </Link>
      </EmptyState>
    );
  }

  const handleSubmit = async (values: BookFormValues) => {
    await editBook({ id: book.id, ...toBookData(values) });
    navigate('/books', { state: { notice: `${values.title.trim()} was updated.` } });
  };

  return (
    <>
      <h1>Edit book</h1>
      <BookForm initialValues={toFormValues(book)} submitLabel="Save changes" onSubmit={handleSubmit} />
    </>
  );
}