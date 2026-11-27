import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address, like name@example.com.";
  if (values.message.trim().length < 10) errors.message = "Write a message of at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      // No backend in this project: a real app would POST the values here.
      setSent(true);
      setValues(EMPTY);
    }
  };

  return (
    <section className="prose">
      <h1>Contact</h1>
      <p>Questions or feedback about the app? Send a message.</p>

      <form onSubmit={handleSubmit} noValidate className="form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name" name="name" type="text" autoComplete="name"
            value={values.name} onChange={handleChange}
            aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && <p id="name-error" className="error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email" name="email" type="email" autoComplete="email"
            value={values.email} onChange={handleChange}
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <p id="email-error" className="error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message" name="message" rows="6"
            value={values.message} onChange={handleChange}
            aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && <p id="message-error" className="error">{errors.message}</p>}
        </div>

        <button type="submit" className="btn">Send message</button>
        {sent && <p className="success" role="status">Message sent. Thank you for your feedback.</p>}
      </form>
    </section>
  );
}
