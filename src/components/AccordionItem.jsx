import { useState } from "react";

export default function AccordionItem({ id, icon, title, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerId = `accordion-${id}`;

  return (
    <div className="accordion-item">
      <button
        type="button"
        className="accordion-trigger"
        aria-expanded={isOpen}
        aria-controls={id}
        id={triggerId}
        onClick={() => setIsOpen((open) => !open)}>
        {/* Image sourced from Flaticon (https://www.flaticon.com/) */}
        <img src={icon} alt="" aria-hidden="true" className="accordion-icon" />
        <span className="accordion-title">{title}</span>
        <span className="accordion-chevron">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            aria-hidden="true"
            className="chevron-icon">
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </span>
      </button>
      <div
        id={id}
        className={`accordion-panel${isOpen ? " open" : ""}`}
        role="region"
        aria-labelledby={triggerId}>
        {children}
      </div>
    </div>
  );
}
