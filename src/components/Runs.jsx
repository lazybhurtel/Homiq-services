// The brand motif: a pipe and a wire running side by side. Used as a divider.
export default function Runs({ className = '' }) {
  return (
    <div className={`runs ${className}`} aria-hidden="true">
      <i className="run run-pipe" />
      <i className="run run-wire" />
    </div>
  );
}
