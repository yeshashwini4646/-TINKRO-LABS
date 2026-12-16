import { useState } from 'react';

export default function ContactForm({ message, setMessage }) {
  const [form, setForm] = useState({ name: '', email: '', mobile: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  function validate() {
    const found = {};
    if (!form.name.trim()) found.name = 'Enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) found.email = 'Enter a valid email address';
    const digits = form.mobile.replace(/\D/g, '');
    if (!/^\+?[\d\s().-]+$/.test(form.mobile) || digits.length < 7 || digits.length > 15) {
      found.mobile = 'Enter a valid phone number';
    }
    if (!message.trim()) found.message = 'Enter a message';
    return found;
  }

  function submit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    const ok = Object.keys(found).length === 0;
    setSent(ok);
    if (ok) {
      setForm({ name: '', email: '', mobile: '' });
      setMessage('');
    }
  }

  const fields = [['name', 'Name', 'text'], ['email', 'Email', 'email'], ['mobile', 'Mobile Number', 'tel']];

  return (
    <section id="contact">
      <div className="contact-copy">
        <span className="eyebrow">Let's build something</span>
        <h2>Bring hands-on learning to your school.</h2>
        <p>Tell us what you have in mind. Our team will help you find the right kits and setup for your students.</p>
      </div>
      <form onSubmit={submit} noValidate>
        {fields.map(([key, label, type]) => (
          <label key={key} htmlFor={`contact-${key}`}>{label}
            <input id={`contact-${key}`} name={key} type={type} value={form[key]} onChange={change}
              aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `error-${key}` : undefined} required />
            {errors[key] && <span className="error" id={`error-${key}`}>{errors[key]}</span>}
          </label>
        ))}
        <label htmlFor="contact-message">Message
          <textarea id="contact-message" rows="4" value={message} onChange={(e) => { setMessage(e.target.value); setSent(false); }}
            aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'error-message' : undefined} required />
          {errors.message && <span className="error" id="error-message">{errors.message}</span>}
        </label>
        <button className="btn" type="submit">Send enquiry <span aria-hidden="true">↗</span></button>
        {sent && <p className="success" role="status">Thanks! Your enquiry is ready. (Demo: nothing is sent yet.)</p>}
      </form>
    </section>
  );
}
