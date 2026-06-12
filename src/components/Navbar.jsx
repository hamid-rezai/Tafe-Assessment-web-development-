import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks } from "../data/content.jsx";
import { findSection } from "../utils/search.js";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition.js";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  // The nav-link target (e.g. "offerings") currently highlighted as active.
  const [activeTarget, setActiveTarget] = useState("");
  const navRef = useRef(null);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((open) => !open);

  // Resolve the query to a section, then activate its nav link and scroll to it.
  const runSearch = useCallback((rawTerm) => {
    const term = rawTerm.trim();
    if (!term) return;

    const match = findSection(term);

    if (match) {
      setActiveTarget(match.target);
      document.getElementById(match.target)?.scrollIntoView({ behavior: "smooth" });
      setStatus(`Navigating to ${match.label}`);
      setIsOpen(false);
    } else {
      setStatus(`No matching section for "${term}"`);
    }
  }, []);

  const handleVoiceResult = useCallback(
    (transcript) => {
      setQuery(transcript);
      runSearch(transcript);
    },
    [runSearch]
  );

  const { isSupported, isListening, error, toggle } = useSpeechRecognition({
    onResult: handleVoiceResult,
  });

  useEffect(() => {
    if (!error) return;
    setStatus(
      error === "not-allowed" || error === "service-not-allowed"
        ? "Microphone access was denied."
        : "Voice search could not be completed. Please try again."
    );
  }, [error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(query);
  };

  // Close the menu when clicking anywhere outside the navbar.
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        closeMenu();
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  return (
    <header className="site-header" aria-label="Site header">
      <nav className="navbar" aria-label="Main navigation" ref={navRef}>
        <button
          type="button"
          className="hamburger"
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="main-menu"
          id="hamburger-btn"
          onClick={toggleMenu}>
          {/* Icon sourced from Heroicons (https://heroicons.com/) */}
          <svg
            className="hamburger-icon hamburger-icon-menu"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
          {/* Icon sourced from Heroicons (https://heroicons.com/) */}
          <svg
            className="hamburger-icon hamburger-icon-close"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <a
          href="#about"
          className="logo-link"
          aria-label="About Gelos company"
          width="140"
          height="70">
          <img
            src="/image/logo-dark-horizon.webp"
            alt="Gelos Enterprises logo"
            className="logo" />
        </a>
        <form className="search-form" role="search" onSubmit={handleSubmit}>
          <input
            className="search-input"
            type="search"
            placeholder="Search..."
            aria-label="Search the site"
            value={query}
            onChange={(e) => setQuery(e.target.value)} />
          {isSupported && (
            <button
              type="button"
              className={`mic-btn${isListening ? " is-listening" : ""}`}
              onClick={toggle}
              aria-pressed={isListening}
              aria-label={isListening ? "Stop voice search" : "Search by voice"}>
              {/* Icon sourced from Heroicons (https://heroicons.com/) */}
              <svg
                className="mic-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
              </svg>
            </button>
          )}
        </form>
        <ul
          className={`main-menu${isOpen ? " is-open" : ""}`}
          id="main-menu"
          aria-label="Main menu">
          {navLinks.map((link) => {
            const target = link.href.replace("#", "");
            const isActive = target === activeTarget;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    setActiveTarget(target);
                    closeMenu();
                  }}>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
        <span className="visually-hidden" role="status" aria-live="polite">
          {status}
        </span>
      </nav>
    </header>
  );
}
