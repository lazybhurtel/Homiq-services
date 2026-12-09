import { Link } from 'react-router-dom';
import Button from '../components/Button';
import HouseCutaway from '../components/HouseCutaway';
import Runs from '../components/Runs';
import Reveal from '../components/Reveal';
import { tradeList } from '../data/services';

const steps = [
  { title: 'Describe the problem', text: 'Choose a service, tell us what is wrong and where, and say how urgent it is.' },
  { title: 'We get in touch', text: 'Someone from Homiq reads your request and contacts you using the details you gave.' },
  { title: 'Agree a visit', text: 'We confirm what is needed and arrange a time to come to your home.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-top">
          <h1>Plumbing and electrical, sorted under one roof.</h1>
          <div className="hero-side">
            <p className="lead">
              Homiq looks after the pipes and the wiring in your home. Tell us what is wrong and we will get back to you.
            </p>
            <div className="btn-row">
              <Button to="/request">Request a service</Button>
              <Button to="/services" variant="secondary">See what we do</Button>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="board">
            <HouseCutaway />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="section-title">Two trades, one place to ask</h2>
          <div className="trade-split">
            {tradeList.map((t, i) => (
              <Reveal as="article" delay={i * 90} key={t.id} className={`trade-panel trade-${t.colour}`}>
                <h3>{t.name}</h3>
                <p>{t.summary}</p>
                <ul>
                  {t.jobs.map((j) => <li key={j.id}>{j.name}</li>)}
                </ul>
                <Link to={`/services#${t.id}`} className="text-link">All {t.name.toLowerCase()} services</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap steps-layout">
          <div>
            <h2 className="section-title">How a request works</h2>
            <p className="lead small">One short form, then a person follows up.</p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <Reveal as="li" delay={i * 90} key={s.title}>
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap closing">
          <div>
            <h2>Something not working?</h2>
            <p>Send a request and tell us what you can see, hear or smell.</p>
            <Button to="/request">Request a service</Button>
          </div>
          <Runs className="runs-vertical" />
          <div>
            <h2>Want to work with us?</h2>
            <p>We are interested in plumbers, electricians, helpers and people who can run the office.</p>
            <Button to="/careers" variant="secondary">Join our team</Button>
          </div>
        </div>
      </section>
    </>
  );
}
