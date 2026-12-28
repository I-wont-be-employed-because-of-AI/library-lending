interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  type?: 'text' | 'password';
  as?: 'input' | 'textarea' | 'select';
  options?: { value: string; label: string }[];
  emptyOptionLabel?: string; // the first option of a dropdown, e.g. "Choose a genre"
  required?: boolean;
}

export default function FormField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  as = 'input',
  options = [],
  emptyOptionLabel,
  required = false,
}: FormFieldProps) {
  const errorId = `${id}-error`;

  const sharedProps = {
    id,
    value,
    onBlur,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  };

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      {as === 'input' && (
        <input {...sharedProps} type={type} onChange={(event) => onChange(event.target.value)} />
      )}

      {as === 'textarea' && (
        <textarea {...sharedProps} rows={4} onChange={(event) => onChange(event.target.value)} />
      )}

      {as === 'select' && (
        <select {...sharedProps} onChange={(event) => onChange(event.target.value)}>
          {emptyOptionLabel && <option value="">{emptyOptionLabel}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}

      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}