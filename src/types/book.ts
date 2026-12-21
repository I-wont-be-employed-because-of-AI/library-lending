export type BookStatus = 'available' | 'borrowed';

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  isbn: string;
  publicationYear: number;
  status: BookStatus;
  description: string;
}

// A book before it has an id (the id is created when we save it)
export type BookFormData = Omit<Book, 'id'>;

// Form boxes always hold text, so the year is a string while the user types
export interface BookFormValues {
  title: string;
  author: string;
  genre: string;
  isbn: string;
  publicationYear: string;
  status: BookStatus;
  description: string;
}
