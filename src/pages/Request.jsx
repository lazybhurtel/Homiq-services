import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Field from '../components/Field';
import Button from '../components/Button';
import SafetyNote from '../components/SafetyNote';
import { SuccessPanel, ErrorBanner } from '../components/FormOutcome';
import { useForm } from '../hooks/useForm';
import { all, required, email, phone, minLength } from '../lib/validators';
import { jobOptions } from '../data/services';

const urgencies = [
  { value: 'now', label: 'Urgent: it is causing damage or I have no water or power' },
  { value: 'soon', label: 'Soon: within the next few days' },
  { value: 'flexible', label: 'Flexible: any time that suits' },
];

export default function Request() {
  const [params] = useSearchParams();
  const preset = params.get('service');

  const initial = useMemo(() => ({
    name: '', phone: '', email: '', contactVia: 'phone', location: '',
    service: jobOptions.some((o) => o.value === preset) ? preset : '',
    urgency: 'soon', details: '', consent: false,
  }), [preset]);

  const rules = useMemo(() => ({
    name: required('Enter your name.'),
    phone: all(required('Enter a phone number so we can reach you.'), phone),
    email: email,
    location: required('Enter the area or address where the work is needed.'),
    service: required('Choose the closest service.'),
    details: all(required('Describe the problem.'), minLength(10, 'Add a little more detail, at least 10 characters.')),
    consent: (v) => (v ? '' : 'Tick the box to let us use your details to reply.'),
  }), []);

  const f = useForm({ initial, rules, route: '/service-requests' });

  return (
    <>
      <PageHeader title="Request a service" lead="Tell us what is wrong. We will use your details only to reply to this request." />
      <section className="section">
        <div className="wrap form-layout">
          {f.status === 'success' ? (
            <SuccessPanel
              title="Request received"
              text="Thank you. Someone from Homiq will contact you about this request."
              demo={f.demo}
              onReset={f.reset}
              resetLabel="Send another request"
            />
          ) : (
            <form className="form" onSubmit={f.onSubmit} noValidate>
              <fieldset>
                <legend>Your details</legend>
                <Field name="name" label="Full name" autoComplete="name" value={f.values.name} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.name} />
                <div className="two">
                  <Field name="phone" label="Phone" type="tel" autoComplete="tel" value={f.values.phone} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.phone} />
                  <Field name="email" label="Email" optional type="email" autoComplete="email" value={f.values.email} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.email} />
                </div>
                <Field name="location" label="Where is the work?" hint="Street, area or landmark." autoComplete="street-address" value={f.values.location} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.location} />
              </fieldset>

              <fieldset>
                <legend>The job</legend>
                <Field name="service" label="Service" as="select" options={jobOptions} value={f.values.service} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.service} />
                <Field name="details" label="What is happening?" as="textarea" hint="What you can see, hear or smell, and when it started." value={f.values.details} onChange={f.onChange} onBlur={f.onBlur} error={f.errors.details} />
                <div className="choice-group" role="radiogroup" aria-labelledby="urgency-label">
                  <p id="urgency-label" className="group-label">How urgent is it?</p>
                  {urgencies.map((u) => (
                    <label key={u.value} className="choice">
                      <input type="radio" name="urgency" value={u.value} checked={f.values.urgency === u.value} onChange={f.onChange} />
                      <span>{u.label}</span>
                    </label>
                  ))}
                </div>
                <div className="choice-group" role="radiogroup" aria-labelledby="via-label">
                  <p id="via-label" className="group-label">Best way to reach you</p>
                  <label className="choice"><input type="radio" name="contactVia" value="phone" checked={f.values.contactVia === 'phone'} onChange={f.onChange} /><span>Phone</span></label>
                  <label className="choice"><input type="radio" name="contactVia" value="email" checked={f.values.contactVia === 'email'} onChange={f.onChange} /><span>Email</span></label>
                </div>
              </fieldset>

              <div className={`field ${f.errors.consent ? 'has-error' : ''}`}>
                <label className="choice consent">
                  <input id="field-consent" type="checkbox" name="consent" checked={f.values.consent} onChange={f.onChange} onBlur={f.onBlur} aria-invalid={f.errors.consent ? 'true' : undefined} aria-describedby={f.errors.consent ? 'field-consent-error' : undefined} />
                  <span>I agree that Homiq may use these details to contact me about this request.</span>
                </label>
                {f.errors.consent && <p className="error" id="field-consent-error">{f.errors.consent}</p>}
              </div>

              {f.status === 'error' && <ErrorBanner />}
              <Button type="submit" disabled={f.status === 'submitting'}>
                {f.status === 'submitting' ? 'Sending request' : 'Send request'}
              </Button>
            </form>
          )}
          <div className="aside-stack aside-first"><SafetyNote /></div>
        </div>
      </section>
    </>
  );
}
