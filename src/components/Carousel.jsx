import { useState } from "react";
import { Link } from "react-router-dom";
import { slides } from "../data/content.jsx";

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const goToSlide = (index) => {
    const next = (index + total) % total;
    setCurrent(next);
  };

  return (
    <div className="carousel" role="region" aria-labelledby="carousel-region-title">
      <span id="carousel-region-title" className="visually-hidden">
        Case studies carousel
      </span>
      <div className="carousel-track" role="group">
        {slides.map((slide, i) => (
          <article
            key={slide.to}
            className={`slide${i === current ? " slide-active" : ""}`}
            data-slide={i}
            aria-label={`Slide ${i + 1} of ${total}`}>
            <div className={slide.bgClass} aria-hidden="true"></div>
            <div className="slide-content">
              <h2 className="slide-heading">{slide.heading}</h2>
              <Link to={slide.to} className="btn btn-red">
                {slide.ctaLabel}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <span
        className="visually-hidden"
        id="carousel-status"
        role="status"
        aria-live="polite"
        aria-atomic="true">
        Slide {current + 1} of {total}
      </span>
      <div className="carousel-controls" role="group" aria-labelledby="carousel-controls-label">
        <span id="carousel-controls-label" className="visually-hidden">
          Carousel controls
        </span>
        <button
          type="button"
          className="carousel-btn"
          id="carousel-prev"
          aria-label="Previous slide"
          onClick={() => goToSlide(current - 1)}>
          &larr;
        </button>
        <div className="carousel-dots" role="group" aria-labelledby="carousel-dots-label">
          <span id="carousel-dots-label" className="visually-hidden">
            Slide indicators
          </span>
          {slides.map((slide, i) => (
            <button
              key={slide.to}
              type="button"
              className={`carousel-dot${i === current ? " is-active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              data-slide-to={i}
              onClick={() => goToSlide(i)}></button>
          ))}
        </div>
        <button
          type="button"
          className="carousel-btn"
          id="carousel-next"
          aria-label="Next slide"
          onClick={() => goToSlide(current + 1)}>
          &rarr;
        </button>
      </div>
    </div>
  );
}
