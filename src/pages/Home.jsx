import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Carousel from "../components/Carousel.jsx";
import Accordion from "../components/Accordion.jsx";
import ContactForm from "../components/ContactForm.jsx";
import NewsletterForm from "../components/NewsletterForm.jsx";
import Footer from "../components/Footer.jsx";
import { values } from "../data/content.jsx";

export default function Home() {
  useEffect(() => {
    document.title = "Gelos Enterprises";
  }, []);

  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1} aria-label="Main content">
        {/* Section 1 : Hero / Case studies carousel */}
        <section id="about" className="section section-hero" aria-label="About the company">
          <Carousel />
        </section>

        {/* Section 2 : Company Offerings (accordion) */}
        <section id="offerings" className="section section-offerings" aria-labelledby="offerings-heading">
          <h2 id="offerings-heading" className="section-title">
            Company Offerings
          </h2>
          <Accordion />
        </section>

        {/* Section 3: Company Values */}
        <section id="values" className="section section-values" aria-labelledby="values-heading">
          <h2 id="values-heading" className="section-title">
            Company Values
          </h2>
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                {/* Image sourced from Pexels (https://www.pexels.com/) */}
                <div className="image-wrapper">
                  <img
                    src={value.image}
                    alt={value.alt}
                    width="600"
                    height="400"
                    loading="lazy"
                    decoding="async" />
                </div>
                <h3>{value.title}</h3>
                {value.body}
              </article>
            ))}
          </div>
        </section>

        {/* Section 4: Contact */}
        <section id="contact" className="section section-contact" aria-label="Contact us">
          <span id="contact-layout-label" className="visually-hidden">
            Contact options
          </span>
          <div className="contact-layout" role="group" aria-labelledby="contact-layout-label">
            <div className="contact-info" role="region" aria-labelledby="contact-info-heading">
              <h3 id="contact-info-heading">Contact Us</h3>
              <p className="contact-address">
                Improving operations through Gelos products &amp; services
              </p>
              <Link to="/contact-read-more" className="btn">
                Read More
              </Link>
            </div>
            <ContactForm />
          </div>
        </section>

        {/* Section 5: Newsletter signup */}
        <section
          id="newsletter"
          className="section section-newsletter"
          aria-labelledby="newsletter-heading">
          <h2 id="newsletter-heading" className="section-title">
            Stay in the loop
          </h2>
          <p className="newsletter-intro">
            Sign up for the Gelos newsletter to receive the latest updates on the products and
            services you care about.
          </p>
          <NewsletterForm />
        </section>
      </main>

      <Footer />
    </>
  );
}
