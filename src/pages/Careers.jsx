import { useMemo } from 'react';
import PageHeader from '../components/PageHeader';
import Field from '../components/Field';
import Button from '../components/Button';
import { SuccessPanel, ErrorBanner } from '../components/FormOutcome';
import { useForm } from '../hooks/useForm';
import { all, required, email, phone, minLength, maxFileSize } from '../lib/validators';

const roles = [
  { value: 'plumber', label: 'Plumber' },
  { value: 'electrician', label: 'Electrician' },
  { value: 'helper', label: 'Helper or apprentice' },
  { value: 'office', label: 'Office and coordination' },
  { value: 'other', label: 'Something else' },
];

const initial = { name: '', email: '', phone: '', role: '', experience: '', message: '', resume: null, consent: false };

export default function Careers() {
  const rules = useMemo(() => ({
    name: required('Enter your name.'),
    email: all(required('Enter your email address.'), email),
    phone: all(required('Enter a phone number.'), phone),
    role: required('Choose the kind of work you are interested in.'),
    message: all(required('Tell us a little about yourself.'), minLength(20, 'Write at least 20 characters.')),
    resume: maxFileSize(5),
    consent: (v) => (v ? '' : 'Tick the box to let us use your details.'),
  }), []);
  const f = useForm({ initial, rules, route: '/applications' });

  return (
    <>
      <PageHeader title="Join our team" lead="We are always interested in people who do careful work and like helping people with their homes." />
      <section className="section">
        <div className="wrap form-layout">
          {f.status === 'success' ? (
            <SuccessPanel
              title="Application received"
              text="Thank you for getting in touch. If there is a fit, someone from Homiq will contact you."
              demo={f.demo}
              onReset={f.reset}
              resetLabel="Send another application"
            />
          ) : (
            <form className="form" onSubmit={f.onSubmit} noValidate>
              <fieldset>
                <legend>About you</legend>
                <Field name="name" label="Full name" autoComplete="name" value={f.values.name} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.name} />
                <div className="two">
                  <Field name="email" label="Email" type="email" autoComplete="email" value={f.values.email} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.email} />
                  <Field name="phone" label="Phone" type="tel" autoComplete="tel" value={f.values.phone} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.phone} />
                </div>
              </fieldset>
              <fieldset>
                <legend>The work</legend>
                <Field name="role" label="What are you interested in?" as="select" options={roles} value={f.values.role} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.role} />
                <Field name="experience" label="Experience" optional hint="For example, years in the trade or training you have done." value={f.values.experience} onChange={f.onChange} onBlur={f.onBlur} />
                <Field name="message" label="Tell us about yourself" as="textarea" value={f.values.message} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.message} />
                <Field name="resume" label="CV or résumé" optional type="file" accept=".pdf,.doc,.docx" hint="PDF or Word, up to 5 MB." onChange={f.onChange} onBlur={f.onBlur} error={f.errors.resume} />
              </fieldset>
              <div className={`field ${f.errors.consent ? 'has-error' : ''}`}>
                <label className="choice consent">
                  <input id="field-consent" type="checkbox" name="consent" checked={f.values.consent} onChange={f.onChange} onBlur={f.onBlur} aria-invalid={f.errors.consent ? 'true' : undefined} aria-describedby={f.errors.consent ? 'field-consent-error' : undefined} />
                  <span>I agree that Homiq may store and use these details to consider my application.</span>
                </label>
                {f.errors.consent && <p className="error" id="field-consent-error">{f.errors.consent}</p>}
              </div>
              {f.status === 'error' && <ErrorBanner />}
              <Button type="submit" disabled={f.status === 'submitting'}>
                {f.status === 'submitting' ? 'Sending application' : 'Send application'}
              </Button>
            </form>
          )}
          <aside className="aside-stack">
            <div className="roles-note">
              <h2>Who we would like to hear from</h2>
              <ul>
                {roles.slice(0, 4).map((r) => <li key={r.value}>{r.label}</li>)}
              </ul>
              <p>Open positions are not listed here. Send your details and we will keep them on file.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
