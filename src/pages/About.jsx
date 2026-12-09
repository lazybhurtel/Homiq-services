import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Photo from '../components/Photo';
import { photos } from '../data/photos';

const principles = [
  { title: 'Plain explanations', text: 'You should understand what is wrong and what the fix involves before work begins.' },
  { title: 'Safety first', text: 'Water and electricity can both cause harm. Safe working comes before speed.' },
  { title: 'Leave it tidy', text: 'A repair is not finished until the work area is cleared and the home is as we found it.' },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="About Homiq"
        lead="Homiq is a home services business covering two trades: plumbing and electrical."
      />
      <section className="section">
        <div className="wrap prose-grid">
          <h2 className="section-title">What we do</h2>
          <div className="prose">
            <p>
              Most homes need both trades sooner or later, and the problems often overlap: a leak near a socket, a new
              kitchen that needs water and power. Homiq brings plumbing and electrical work together so there is one
              place to ask for help.
            </p>
            <p>
              You can send a request for a repair, a new installation or a problem you cannot diagnose yourself. If you
              are not sure which trade you need, tell us what you can see and we will work it out.
            </p>
          </div>
          <Photo photo={photos.about} />
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <h2 className="section-title">How we want to work</h2>
          <ul className="principles">
            {principles.map((p, i) => (
              <li key={p.title} className={i % 2 ? 'p-wire' : 'p-pipe'}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap btn-row">
          <Button to="/request">Request a service</Button>
          <Button to="/careers" variant="secondary">Join our team</Button>
        </div>
      </section>
    </>
  );
}
