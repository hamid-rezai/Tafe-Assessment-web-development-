import { useEffect, useRef, useState } from "react";

const NAME_MAX = 100;
const PHONE_MAX = 10;
const MESSAGE_MAX = 300;

const INCOMPLETE_MSG = "Enter the complete details";
const NAME_CHARS_MSG =
  "This field allows only letters, space, and dots for upper and lower case letters.";
const PHONE_CHARS_MSG = "This field allows only numbers";

const NAME_PATTERN = /^[a-zA-Z.\s]+$/;

const EMPTY_FIELDS = { name: "", phone: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_FIELDS);
  // Error message shown beneath each field.
  const [errors, setErrors] = useState(EMPTY_FIELDS);
  // Tracks the `input-error` / aria-invalid state, which can be set without a
  // visible message (e.g. when the whole form is submitted empty).
  const [invalid, setInvalid] = useState({ name: false, phone: false, message: false });
  const [incomplete, setIncomplete] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const successTimer = useRef(null);

  useEffect(() => () => clearTimeout(successTimer.current), []);

  const setFieldError = (field, message) => {
    setErrors((prev) => ({ ...prev, [field]: message }));
    setInvalid((prev) => ({ ...prev, [field]: true }));
  };

  const clearFieldError = (field) => {
    setErrors((prev) => ({ ...prev, [field]: "" }));
    setInvalid((prev) => ({ ...prev, [field]: false }));
  };

  const handleNameChange = (e) => {
    setIncomplete(false);
    const sanitised = e.target.value.replace(/[^a-zA-Z.\s]/g, "").slice(0, NAME_MAX);
    setValues((prev) => ({ ...prev, name: sanitised }));
    if (sanitised.trim()) {
      setInvalid((prev) => ({ ...prev, name: false }));
      if (NAME_PATTERN.test(sanitised)) clearFieldError("name");
    }
  };

  const handlePhoneChange = (e) => {
    setIncomplete(false);
    const sanitised = e.target.value.replace(/\D/g, "").slice(0, PHONE_MAX);
    setValues((prev) => ({ ...prev, phone: sanitised }));
    if (sanitised.length > 0) {
      setInvalid((prev) => ({ ...prev, phone: false }));
      clearFieldError("phone");
    }
  };

  const handleMessageChange = (e) => {
    setIncomplete(false);
    const sanitised = e.target.value.slice(0, MESSAGE_MAX);
    setValues((prev) => ({ ...prev, message: sanitised }));
    if (sanitised.trim()) {
      setInvalid((prev) => ({ ...prev, message: false }));
      clearFieldError("message");
    }
  };

  const validateName = () => {
    const raw = values.name;
    if (!raw.trim()) {
      setFieldError("name", INCOMPLETE_MSG);
      return false;
    }
    if (!NAME_PATTERN.test(raw)) {
      setFieldError("name", NAME_CHARS_MSG);
      return false;
    }
    clearFieldError("name");
    return true;
  };

  const validatePhone = () => {
    const raw = values.phone;
    if (!raw.trim()) {
      setFieldError("phone", INCOMPLETE_MSG);
      return false;
    }
    if (!/^\d+$/.test(raw)) {
      setFieldError("phone", PHONE_CHARS_MSG);
      return false;
    }
    clearFieldError("phone");
    return true;
  };

  const validateMessage = () => {
    if (!values.message.trim()) {
      setFieldError("message", INCOMPLETE_MSG);
      return false;
    }
    clearFieldError("message");
    return true;
  };

  const showSuccessMessage = () => {
    clearTimeout(successTimer.current);
    setShowSuccess(true);
    successTimer.current = setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIncomplete(false);

    const nameEmpty = !values.name.trim();
    const phoneEmpty = !values.phone.trim();
    const messageEmpty = !values.message.trim();

    if (nameEmpty || phoneEmpty || messageEmpty) {
      setErrors(EMPTY_FIELDS);
      setIncomplete(true);
      setInvalid({ name: nameEmpty, phone: phoneEmpty, message: messageEmpty });
      return;
    }

    const okName = validateName();
    const okPhone = validatePhone();
    const okMsg = validateMessage();

    if (okName && okPhone && okMsg) {
      setValues(EMPTY_FIELDS);
      setErrors(EMPTY_FIELDS);
      setInvalid({ name: false, phone: false, message: false });
      showSuccessMessage();
    }
  };

  const inputClass = (field) => (invalid[field] ? "input-error" : undefined);

  return (
    <div className="contact-form-wrapper" role="region" aria-labelledby="form-heading">
      <h3 id="form-heading">Leave a message</h3>
      <div
        id="contact-success"
        className="contact-success"
        role="status"
        aria-live="polite"
        aria-hidden={!showSuccess}
        hidden={!showSuccess}>
        Thank you! Your message has been sent successfully.
      </div>
      <form id="contact-form" className="contact-form" noValidate onSubmit={handleSubmit}>
        <p
          id="contact-incomplete-error"
          className="field-error contact-form-incomplete"
          role="status"
          aria-live="polite"
          hidden={!incomplete}>
          {incomplete ? INCOMPLETE_MSG : ""}
        </p>

        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          maxLength={NAME_MAX}
          aria-required="true"
          aria-invalid={invalid.name}
          className={inputClass("name")}
          value={values.name}
          onChange={handleNameChange}
          onBlur={validateName} />
        <p id="name-error" className="field-error" aria-live="polite" hidden={!errors.name}>
          {errors.name}
        </p>

        <label htmlFor="phone">Phone Number</label>
        <input
          type="text"
          id="phone"
          name="phone"
          maxLength={PHONE_MAX}
          inputMode="numeric"
          aria-required="true"
          aria-invalid={invalid.phone}
          className={inputClass("phone")}
          value={values.phone}
          onChange={handlePhoneChange}
          onBlur={validatePhone} />
        <p id="phone-error" className="field-error" aria-live="polite" hidden={!errors.phone}>
          {errors.phone}
        </p>

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          maxLength={MESSAGE_MAX}
          aria-required="true"
          aria-invalid={invalid.message}
          className={inputClass("message")}
          value={values.message}
          onChange={handleMessageChange}
          onBlur={validateMessage}></textarea>
        <p id="message-error" className="field-error" aria-live="polite" hidden={!errors.message}>
          {errors.message}
        </p>

        <button type="submit" className="btn">
          Send
        </button>
      </form>
    </div>
  );
}
