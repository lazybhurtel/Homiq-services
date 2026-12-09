import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Field from '../components/Field';
import Button from '../components/Button';
import { SuccessPanel, ErrorBanner } from '../components/FormOutcome';
import { useForm } from '../hooks/useForm';
import { all, required, email, phone, minLength } from '../lib/validators';
import { site } from '../data/site';

const topics = [
  { value: 'question', label: 'A question about services' },
  { value: 'quote', label: 'A quote for a larger job' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'other', label: 'Something else' },
];

export default function Contact() {
  const initial = { name: '', email: '', phone: '', topic: '', message: '' };
  const rules = useMemo(() => ({
    name: required('Enter your name.'),
    email: all(required('Enter your email address.'), email),
    phone: phone,
    topic: required('Choose a topic.'),
    message: all(required('Write your message.'), minLength(10, 'Write at least 10 characters.')),
  }), []);
  const f = useForm({ initial, rules, route: '/contact' });
  const { phone: tel, email: mail, address, hours } = site.contact;
  const hasDetails = tel || mail || address || hours;

  return (
    <>
      <PageHeader title="Contact" lead="Questions, quotes and feedback are welcome. For a repair, use the request form." />
      <section className="section">
        <div className="wrap form-layout">
          {f.status === 'success' ? (
            <SuccessPanel
              title="Message sent"
              text="Thank you. We will reply using the email address you gave."
              demo={f.demo}
              onReset={f.reset}
              resetLabel="Send another message"
            />
          ) : (
            <form className="form" onSubmit={f.onSubmit} noValidate>
              <Field name="name" label="Full name" autoComplete="name" value={f.values.name} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.name} />
              <div className="two">
                <Field name="email" label="Email" type="email" autoComplete="email" value={f.values.email} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.email} />
                <Field name="phone" label="Phone" optional type="tel" autoComplete="tel" value={f.values.phone} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.phone} />
              </div>
              <Field name="topic" label="Topic" as="select" options={topics} value={f.values.topic} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.topic} />
              <Field name="message" label="Message" as="textarea" value={f.values.message} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.message} />
              {f.status === 'error' && <ErrorBanner />}
              <Button type="submit" disabled={f.status === 'submitting'}>
                {f.status === 'submitting' ? 'Sending message' : 'Send message'}
              </Button>
            </form>
          )}
          <aside className="aside-stack">
            <div className="roles-note">
              <h2>Other ways to reach us</h2>
              {hasDetails ? (
                <ul className="contact-list">
                  {tel && <li><a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a></li>}
                  {mail && <li><a href={`mailto:${mail}`}>{mail}</a></li>}
                  {address && <li>{address}</li>}
                  {hours && <li>{hours}</li>}
                </ul>
              ) : (
                <p>Use the form and we will reply by email. Phone and address details will appear here once they are added.</p>
              )}
              <p>Need a repair? <Link to="/request" className="text-link">Request a service</Link></p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
