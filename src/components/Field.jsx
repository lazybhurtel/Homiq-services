// One labelled form control with hint and error handling. `as` picks the element.
export default function Field({ name, label, error, hint, as = 'input', options, optional, children, ...rest }) {
  const id = `field-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const common = { id, name, 'aria-invalid': error ? 'true' : undefined, 'aria-describedby': describedBy, ...rest };
  let control;
  if (as === 'textarea') control = <textarea rows={5} {...common} />;
  else if (as === 'select')
    control = (
      <select {...common}>
        <option value="">Choose one</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    );
  else control = <input {...common} />;
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}{optional && <span className="opt"> (optional)</span>}</label>
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      {control}
      {children}
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}
