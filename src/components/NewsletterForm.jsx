import { useEffect, useRef, useState } from "react";
import { offerings } from "../data/content.jsx";

// Product categories are derived from the company offerings so the two stay in sync.
const CATEGORIES = offerings.map((offering) => offering.title);

const NAME_MAX = 100;
// Names may contain letters, spaces, dots, hyphens, and apostrophes only.
const NAME_PATTERN = /^[a-zA-Z.'\-\s]+$/;
// Pragmatic email check: a single @, no spaces, and a dotted domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FIELDS = { name: "", email: "", category: "" };

export default function NewsletterForm() {
  const [values, setValues] = useState(EMPTY_FIELDS);
  const [errors, setErrors] = useState(EMPTY_FIELDS);
  const [showSuccess, setShowSuccess] = useState(false);

  const successTimer = useRef(null);

  useEffect(() => () => clearTimeout(successTimer.current), []);

  const validateName = (value = values.name) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your name.";
    if (/\d/.test(trimmed)) return "Name cannot contain numbers.";
    if (!NAME_PATTERN.test(trimmed))
      return "Name can only contain letters, spaces, hyphens, and apostrophes.";
    return "";
  };

  const validateEmail = (value = values.email) => {
    if (!value.trim()) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(value.trim())) return "Please enter a valid email address.";
    return "";
  };

  const validateCategory = (value = values.category) =>
    value ? "" : "Please select a product category.";

  const handleChange = (field) => (e) => {
    const { value } = e.target;
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear a field's error as soon as the user starts correcting it.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleBlur = (field, validator) => () => {
    setErrors((prev) => ({ ...prev, [field]: validator() }));
  };

  const showSuccessMessage = () => {
    clearTimeout(successTimer.current);
    setShowSuccess(true);
    successTimer.current = setTimeout(() => setShowSuccess(false), 4000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateName(),
      email: validateEmail(),
      category: validateCategory(),
    };
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;

    // Proof of concept: no persistence. The submitted payload is logged only.
    console.info("Newsletter signup:", { ...values });
    setValues(EMPTY_FIELDS);
    showSuccessMessage();
  };

  return (
    <div className="newsletter-card" role="region" aria-labelledby="newsletter-form-heading">
      <h3 id="newsletter-form-heading">Subscribe to our newsletter</h3>
      <p className="newsletter-card-intro">
        Get product updates and insights from Gelos straight to your inbox.
      </p>

      <div
        id="newsletter-success"
        className="contact-success"
        role="status"
        aria-live="polite"
        aria-hidden={!showSuccess}
        hidden={!showSuccess}>
        Thanks for subscribing! Please check your inbox to confirm.
      </div>

      <form className="contact-form" noValidate onSubmit={handleSubmit}>
        <label htmlFor="newsletter-name">Name</label>
        <input
          type="text"
          id="newsletter-name"
          name="name"
          maxLength={NAME_MAX}
          autoComplete="name"
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          className={errors.name ? "input-error" : undefined}
          value={values.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name", validateName)} />
        <p className="field-error" aria-live="polite" hidden={!errors.name}>
          {errors.name}
        </p>

        <label htmlFor="newsletter-email">Email</label>
        <input
          type="email"
          id="newsletter-email"
          name="email"
          autoComplete="email"
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          className={errors.email ? "input-error" : undefined}
          value={values.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email", validateEmail)} />
        <p className="field-error" aria-live="polite" hidden={!errors.email}>
          {errors.email}
        </p>

        <label htmlFor="newsletter-category">Product category of interest</label>
        <select
          id="newsletter-category"
          name="category"
          aria-required="true"
          aria-invalid={Boolean(errors.category)}
          className={errors.category ? "input-error" : undefined}
          value={values.category}
          onChange={handleChange("category")}
          onBlur={handleBlur("category", validateCategory)}>
          <option value="" disabled>
            Select a category…
          </option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <p className="field-error" aria-live="polite" hidden={!errors.category}>
          {errors.category}
        </p>

        <button type="submit" className="btn">
          Subscribe
        </button>
      </form>
    </div>
  );
}
