import PageHeader from '../components/PageHeader';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" lead="That address does not lead anywhere on this site." />
      <section className="section">
        <div className="wrap btn-row">
          <Button to="/">Go to home</Button>
          <Button to="/services" variant="secondary">See services</Button>
        </div>
      </section>
    </>
  );
}
