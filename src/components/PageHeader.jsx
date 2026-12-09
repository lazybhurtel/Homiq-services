import Runs from './Runs';

export default function PageHeader({ title, lead, children }) {
  return (
    <header className="page-header">
      <div className="wrap">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
        <Runs />
      </div>
    </header>
  );
}
