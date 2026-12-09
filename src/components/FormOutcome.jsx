import Button from './Button';

// Shown in place of a form after a successful submit.
export function SuccessPanel({ title, text, demo, onReset, resetLabel }) {
  return (
    <div className="outcome" role="status">
      <h2>{title}</h2>
      <p>{text}</p>
      {demo && (
        <p className="demo-note">
          Demo mode: this site is not connected to a server yet, so nothing was sent. Connect the backend (see <code>src/lib/api.js</code>) to receive submissions.
        </p>
      )}
      <div className="outcome-actions">
        <Button variant="secondary" onClick={onReset}>{resetLabel}</Button>
        <Button to="/" variant="ghost">Back to home</Button>
      </div>
    </div>
  );
}

export function ErrorBanner() {
  return (
    <p className="banner-error" role="alert">
      We could not send this. Check your connection and press the button again, or contact us another way.
    </p>
  );
}
