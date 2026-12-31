import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { BookFormValues } from '../types/book';
import { validateBook } from '../utils/validation';
import { GENRES, STATUS_OPTIONS } from '../utils/bookForm';
import FormField from './FormField';
import Button from './Button';
import ErrorMessage from './ErrorMessage';

interface BookFormProps {
  initialValues: BookFormValues;
  submitLabel: string;
  onSubmit: (values: BookFormValues) => Promise<void>;
}

type TouchedFields = Partial<Record<keyof BookFormValues, boolean>>;

const genreOptions = GENRES.map((genre) => ({ value: genre, label: genre }));

export default function BookForm({ initialValues, submitLabel, onSubmit }: BookFormProps) {
  // All of this is LOCAL state: only this form needs it
  const [values, setValues] = useState<BookFormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateBook(values);
  const isValid = Object.keys(errors).length === 0;

  const setField = (field: keyof BookFormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
  };

  const markTouched = (field: keyof BookFormValues) => {
    setTouched((previous) => ({ ...previous, [field]: true }));
  };


  const errorFor = (field: keyof BookFormValues) => (touched[field] ? errors[field] : undefined);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 
    if (!isValid) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(values);
    } catch {
      setSubmitError('Sorry, the book could not be saved. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <p>Fields marked with * are required.</p>

      <FormField id="title" label="Title" value={values.title} onChange={(v) => setField('title', v)} onBlur={() => markTouched('title')} error={errorFor('title')} required />
      <FormField id="author" label="Author" value={values.author} onChange={(v) => setField('author', v)} onBlur={() => markTouched('author')} error={errorFor('author')} required />
      <FormField id="genre" label="Genre" as="select" options={genreOptions} emptyOptionLabel="Choose a genre" value={values.genre} onChange={(v) => setField('genre', v)} onBlur={() => markTouched('genre')} error={errorFor('genre')} required />
      <FormField id="isbn" label="ISBN (13 digits)" value={values.isbn} onChange={(v) => setField('isbn', v)} onBlur={() => markTouched('isbn')} error={errorFor('isbn')} required />
      <FormField id="publicationYear" label="Year published" value={values.publicationYear} onChange={(v) => setField('publicationYear', v)} onBlur={() => markTouched('publicationYear')} error={errorFor('publicationYear')} required />
      <FormField id="status" label="Status" as="select" options={STATUS_OPTIONS} value={values.status} onChange={(v) => setField('status', v)} onBlur={() => markTouched('status')} error={errorFor('status')} required />
      <FormField id="description" label="Summary" as="textarea" value={values.description} onChange={(v) => setField('description', v)} onBlur={() => markTouched('description')} error={errorFor('description')} />

      {submitError && <ErrorMessage message={submitError} />}

      <div className="form-actions">
        <Button type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? 'Saving…' : submitLabel}
        </Button>
        <Link className="btn btn-secondary" to="/books">
          Cancel
        </Link>
      </div>
    </form>
  );
}