import type { Book, BookFormData } from '../types/book';

// The ONLY place the JSON file path is written down.
// BASE_URL makes the path work locally and on GitHub Pages.
const BOOKS_URL = `${import.meta.env.BASE_URL}data/books.json`;

// Pretend the server takes a moment, so loading spinners are visible.
function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export async function fetchBooks(): Promise<Book[]> {
  await wait(600);

  let response: Response;
  try {
    response = await fetch(BOOKS_URL);
  } catch {
    throw new Error('Could not reach the book list. Please check your internet connection.');
  }

  if (!response.ok) {
    throw new Error(`Could not load the books (error ${response.status}).`);
  }

  try {
    return (await response.json()) as Book[];
  } catch {
    throw new Error('The book list is not in the right format.');
  }
}

export async function createBook(data: BookFormData): Promise<Book> {
  await wait(400);
  return { id: Date.now(), ...data };
}

export async function updateBook(book: Book): Promise<Book> {
  await wait(400);
  return book;
}

export async function deleteBook(id: number): Promise<number> {
  await wait(400);
  return id; // a real server would remove the record here
}
