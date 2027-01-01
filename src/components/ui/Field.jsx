import { useId } from 'react'

/** 라벨·에러 문구·접근성 속성을 묶는 틀. Input·TextArea·Select가 같이 쓴다. */
function Field({ label, error, hint, children }) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error || hint

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': message ? messageId : undefined })}
      {message && (
        <p id={messageId} className={error ? 'field__error' : 'field__hint'}>
          {message}
        </p>
      )}
    </div>
  )
}

export function Input({ label, error, hint, ...rest }) {
  return (
    <Field label={label} error={error} hint={hint}>
      {(fieldProps) => <input {...fieldProps} {...rest} />}
    </Field>
  )
}

export function TextArea({ label, error, hint, ...rest }) {
  return (
    <Field label={label} error={error} hint={hint}>
      {(fieldProps) => <textarea rows={5} {...fieldProps} {...rest} />}
    </Field>
  )
}

export function Select({ label, error, hint, options, ...rest }) {
  return (
    <Field label={label} error={error} hint={hint}>
      {(fieldProps) => (
        <select {...fieldProps} {...rest}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  )
}
