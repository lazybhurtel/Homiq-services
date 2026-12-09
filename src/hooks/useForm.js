import { useState, useCallback } from 'react';
import { submitForm } from '../lib/api';

// Shared form logic: values, per-field validation, submit lifecycle.
// rules = { fieldName: (value, allValues) => 'error message' | '' }
export function useForm({ initial, rules, route }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [demo, setDemo] = useState(false);

  const validateField = useCallback(
    (name, value, all) => (rules[name] ? rules[name](value, all) : ''),
    [rules]
  );

  const setValue = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors((e) => ({ ...e, [name]: validateField(name, value, next) }));
  };

  const onChange = (e) => {
    const { name, type, checked, files, value } = e.target;
    setValue(name, type === 'checkbox' ? checked : type === 'file' ? files[0] || null : value);
  };

  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((er) => ({ ...er, [name]: validateField(name, values[name], values) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    Object.keys(rules).forEach((n) => {
      const msg = validateField(n, values[n], values);
      if (msg) nextErrors[n] = msg;
    });
    setErrors(nextErrors);
    setTouched(Object.fromEntries(Object.keys(rules).map((n) => [n, true])));
    const first = Object.keys(nextErrors)[0];
    if (first) {
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setStatus('submitting');
    try {
      const result = await submitForm(route, values);
      setDemo(result.demo);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  return { values, errors, status, demo, onChange, onBlur, onSubmit, reset, setValue };
}
