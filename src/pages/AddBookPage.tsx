import { useNavigate } from 'react-router-dom';
import type { BookFormValues } from '../types/book';
import { useBooks } from '../hooks/useBooks';
import { useBookStore } from '../store/bookStore';
import { emptyBookForm, toBookData } from '../utils/bookForm';
import BookForm from '../components/BookForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function AddBookPage() {
  const navigate = useNavigate();
  const addBook = useBookStore((state) => state.addBook);
  const { isLoading, errorMessage, reload } = useBooks();

  if (isLoading) return <LoadingSpinner message="Loading…" />;
  if (errorMessage) return <ErrorMessage message={errorMessage} onRetry={reload} />;

  const handleSubmit = async (values: BookFormValues) => {
    await addBook(toBookData(values));
    navigate('/books', { state: { notice: `${values.title.trim()} was added to the library.` } });
  };

  return (
    <>
      <h1>Add a book</h1>
      <BookForm initialValues={emptyBookForm} submitLabel="Add book" onSubmit={handleSubmit} />
    </>
  );
}