import { create } from 'zustand';
import type { Book, BookFormData } from '../types/book';
import * as bookService from '../services/bookService';

type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

interface BookState {
  books: Book[];
  status: LoadStatus;
  errorMessage: string | null;
  loadBooks: () => Promise<void>;
  addBook: (data: BookFormData) => Promise<void>;
  editBook: (book: Book) => Promise<void>;
  removeBook: (id: number) => Promise<void>;
}

export const useBookStore = create<BookState>((set, get) => ({
  books: [],
  status: 'idle',
  errorMessage: null,

  loadBooks: async () => {
    const { status } = get();
    if (status === 'loading' || status === 'success') return;

    set({ status: 'loading', errorMessage: null });
    try {
      const books = await bookService.fetchBooks();
      set({ books, status: 'success' });
    } catch (error) {
      set({
        status: 'error',
        errorMessage: error instanceof Error ? error.message : 'Something went wrong while loading the books.',
      });
    }
  },


  addBook: async (data) => {
    const created = await bookService.createBook(data);
    set((state) => ({ books: [created, ...state.books] }));
  },

  editBook: async (book) => {
    const updated = await bookService.updateBook(book);
    set((state) => ({
      books: state.books.map((b) => (b.id === updated.id ? updated : b)),
    }));
  },

  removeBook: async (id) => {
    await bookService.deleteBook(id);
    set((state) => ({ books: state.books.filter((b) => b.id !== id) }));
  },
}));