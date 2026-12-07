export default function FormInput({ label, type = "text", name, value, onChange, error, placeholder, hint, required = false }) {
  const hintId = `${name}-hint`;

  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label fw-bold">{label}</label>
      <input
        type={type}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={hint ? hintId : undefined}
      />
      {hint && <div id={hintId} className="form-text">{hint}</div>}
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}