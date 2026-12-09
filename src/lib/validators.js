export const required = (msg = 'This field is required.') => (v) =>
  (typeof v === 'string' ? v.trim() : v) ? '' : msg;

export const email = (v) =>
  !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.';

export const phone = (v) => {
  if (!v) return '';
  const digits = v.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s()-]+$/.test(v)
    ? ''
    : 'Enter a phone number using 7 to 15 digits.';
};

export const minLength = (n, msg) => (v) =>
  !v || v.trim().length >= n ? '' : msg || `Write at least ${n} characters.`;

export const maxFileSize = (mb) => (file) =>
  !file || file.size <= mb * 1024 * 1024 ? '' : `The file must be smaller than ${mb} MB.`;

// Run several validators in order and return the first error.
export const all = (...fns) => (v, values) => {
  for (const fn of fns) {
    const err = fn(v, values);
    if (err) return err;
  }
  return '';
};
