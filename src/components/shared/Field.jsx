// Campo de formulário com rótulo visível, estado de preenchimento e mensagem de erro própria.
// kind: 'input' | 'textarea' | 'select'
export default function Field({ id, label, kind = 'input', options = [], error, hint, optional = false, value, className = '', ...rest }) {
  const filled = value !== undefined && value !== null && String(value).trim() !== '';
  const describedBy = [error ? `err-${id}` : null, hint ? `hint-${id}` : null].filter(Boolean).join(' ') || undefined;
  const common = {
    id,
    name: id,
    value,
    className: 'field__control',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    ...rest,
  };
  return (
    <div className={`field ${filled ? 'is-filled' : ''} ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {optional && <span className="field__opt"> (opcional)</span>}
      </label>
      <div className="field__box">
        {kind === 'textarea' && <textarea rows={4} {...common} />}
        {kind === 'select' && (
          <select {...common}>
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
        {kind === 'input' && <input {...common} />}
      </div>
      {hint && !error && <p className="field__hint" id={`hint-${id}`}>{hint}</p>}
      {error && <p className="field__err" id={`err-${id}`} role="alert">{error}</p>}
    </div>
  );
}
