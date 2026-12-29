import { useEffect } from 'react';
import { useBookStore } from '../store/bookStore';

export function useBooks() {
  const books = useBookStore((state) => state.books);
  const status = useBookStore((state) => state.status);
  const errorMessage = useBookStore((state) => state.errorMessage);
  const loadBooks = useBookStore((state) => state.loadBooks);

  useEffect(() => {
    void loadBooks();
  }, [loadBooks]);

  return {
    books,
    isLoading: status === 'idle' || status === 'loading',
    errorMessage,
    reload: loadBooks,
  };
}

export function useBook(id: number) {
  const { books, isLoading, errorMessage, reload } = useBooks();
  const book = books.find((b) => b.id === id);
  return { book, isLoading, errorMessage, reload };
}