import type { Book, BookFormData, BookFormValues } from '../types/book';

export const GENRES = ['Fiction', 'Dystopian', 'Romance', 'Fantasy', 'Science', 'History', 'Science Fiction', 'Gothic'];

export const STATUS_OPTIONS = [
  { value: 'available', label: 'Available' },
  { value: 'borrowed', label: 'Borrowed' },
];

export const emptyBookForm: BookFormValues = {
  title: '',
  author: '',
  genre: '',
  isbn: '',
  publicationYear: '',
  status: 'available',
  description: '',
};

export function toFormValues(book: Book): BookFormValues {
  return {
    title: book.title,
    author: book.author,
    genre: book.genre,
    isbn: book.isbn,
    publicationYear: String(book.publicationYear),
    status: book.status,
    description: book.description,
  };
}

export function toBookData(values: BookFormValues): BookFormData {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    genre: values.genre,
    isbn: values.isbn,
    publicationYear: Number(values.publicationYear),
    status: values.status,
    description: values.description.trim(),
  };
}