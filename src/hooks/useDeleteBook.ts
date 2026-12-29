import { useState } from 'react';
import type { Book } from '../types/book';
import { useBookStore } from '../store/bookStore';


export function useDeleteBook(onDeleted?: (book: Book) => void) {
  const removeBook = useBookStore((state) => state.removeBook);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const askToDelete = (book: Book) => {
    setDeleteError(null);
    setBookToDelete(book);
  };

  const cancelDelete = () => setBookToDelete(null);

  const confirmDelete = async () => {
    if (!bookToDelete) return;
    setIsDeleting(true);
    try {
      await removeBook(bookToDelete.id);
      onDeleted?.(bookToDelete);
    } catch {
      setDeleteError(`Sorry, ${bookToDelete.title} could not be deleted. Please try again.`);
    } finally {
      setBookToDelete(null);
      setIsDeleting(false);
    }
  };

  return { bookToDelete, isDeleting, deleteError, askToDelete, cancelDelete, confirmDelete };
}