import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SafetyNote from '../components/SafetyNote';
import Button from '../components/Button';
import Photo from '../components/Photo';
import { photos } from '../data/photos';
import { tradeList } from '../data/services';

function TradeSection({ trade }) {
  return (
    <section id={trade.id} tabIndex={-1} className={`trade-section trade-${trade.colour}`} aria-labelledby={`${trade.id}-title`}>
      <div className="wrap trade-grid">
        <div className="trade-intro">
          <h2 id={`${trade.id}-title`}>{trade.name}</h2>
          <p>{trade.summary}</p>
          <h3>Signs it is time to call</h3>
          <ul className="signs">
            {trade.signs.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <Photo photo={photos[trade.id]} />
        </div>
        <ul className="job-list">
          {trade.jobs.map((j) => (
            <li key={j.id}>
              <div>
                <h3>{j.name}</h3>
                <p>{j.text}</p>
              </div>
              <Link to={`/request?service=${trade.id}:${j.id}`} className="text-link" aria-label={`Request: ${j.name}`}>Request</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <PageHeader
        title="Services"
        lead="Everyday repairs and new installations for the pipes and wiring in your home."
      >
        <nav className="jump" aria-label="Jump to a trade">
          {tradeList.map((t) => (
            <a key={t.id} href={`#${t.id}`} className={`jump-${t.colour}`}>{t.name}</a>
          ))}
        </nav>
      </PageHeader>
      {tradeList.map((t) => <TradeSection key={t.id} trade={t} />)}
      <section className="section">
        <div className="wrap split-note">
          <SafetyNote />
          <div>
            <h2>Not sure which trade you need?</h2>
            <p>Choose &ldquo;Something else or not sure&rdquo; on the request form and describe what is happening.</p>
            <Button to="/request">Request a service</Button>
          </div>
        </div>
      </section>
    </>
  );
}
