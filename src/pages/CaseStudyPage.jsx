import { useEffect } from "react";
import { Link } from "react-router-dom";
import { caseStudies } from "../data/content.jsx";

// All three legacy case-study pages shared the same markup, so a single
// data-driven component renders any of them based on the `slug` prop.
export default function CaseStudyPage({ slug }) {
  const study = caseStudies[slug];

  useEffect(() => {
    if (study) document.title = study.title;
  }, [study]);

  if (!study) return null;

  return (
    <div className="container">
      <header className="site-header">
        <Link to="/#about" className="logo-link" aria-label="About Gelos company">
          <img
            src="/image/logo-dark-horizon.webp"
            alt="Gelos Enterprises logo with horizontal wordmark on a dark background"
            className="logo"
            width="80"
            height="40" />
        </Link>
      </header>

      <span id="case-study-region-label" className="visually-hidden">
        Case study content
      </span>
      <div className="grid-container" role="region" aria-labelledby="case-study-region-label">
        <main id="main-content" tabIndex={-1}>
          <article className="case-study-page" aria-labelledby="case-heading">
            <h1 id="case-heading">{study.title}</h1>
            <div className="case-study-content">
              {study.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <Link to={study.backTo} className="back-home" aria-label={study.backLabel}>
              <span className="arrow" aria-hidden="true">
                &#8592;
              </span>{" "}
              Back to home
            </Link>
          </article>
        </main>
        <img
          src={study.image}
          alt={study.imageAlt}
          width="800"
          height="800"
          loading="lazy"
          decoding="async" />
      </div>
    </div>
  );
}
