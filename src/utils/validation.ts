import type { BookFormValues } from '../types/book';

export type BookFormErrors = Partial<Record<keyof BookFormValues, string>>;

export interface LoginValues {
  username: string;
  password: string;
}
export type LoginErrors = Partial<Record<keyof LoginValues, string>>;

export function validateBook(values: BookFormValues): BookFormErrors {
  const errors: BookFormErrors = {};
  const currentYear = new Date().getFullYear();
  const year = Number(values.publicationYear);

  if (values.title.trim() === '') {
    errors.title = 'Please enter the book title.';
  } else if (values.title.trim().length > 100) {
    errors.title = 'The title must be 100 characters or fewer.';
  }

  if (values.author.trim() === '') {
    errors.author = 'Please enter the author name.';
  } else if (values.author.trim().length < 2) {
    errors.author = 'The author name must be at least 2 characters.';
  }

  if (values.genre === '') {
    errors.genre = 'Please choose a genre.';
  }

  if (!/^\d{13}$/.test(values.isbn)) {
    errors.isbn = 'The ISBN must be exactly 13 digits (numbers only).';
  }

  if (values.publicationYear.trim() === '' || !Number.isInteger(year) || year < 1000 || year > currentYear) {
    errors.publicationYear = `Enter a whole-number year between 1000 and ${currentYear}.`;
  }

  if (values.description.length > 300) {
    errors.description = 'The summary must be 300 characters or fewer.';
  }

  return errors;
}

export function validateLogin(values: LoginValues): LoginErrors {
  const errors: LoginErrors = {};

  if (values.username.trim() === '') {
    errors.username = 'Please enter your username.';
  } else if (values.username.trim().length < 3) {
    errors.username = 'The username must be at least 3 characters.';
  }

  if (values.password === '') {
    errors.password = 'Please enter your password.';
  } else if (values.password.length < 6) {
    errors.password = 'The password must be at least 6 characters.';
  }

  return errors;
}