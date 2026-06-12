// Centralised site content so components stay presentational and DRY.

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#offerings", label: "Offerings" },
  { href: "#values", label: "Values" },
  { href: "#contact", label: "Contact Us" },
  { href: "#newsletter", label: "Sign Up" },
];

export const searchIndex = [
  {
    target: "about",
    label: "About",
    keywords: ["about", "home", "company", "gelos", "case study", "case studies", "operations"],
  },
  {
    target: "offerings",
    label: "Company Offerings",
    keywords: [
      "offerings",
      "offering",
      "services",
      "digital transformation",
      "digital",
      "cloud",
      "cloud services",
      "saas",
      "paas",
      "iaas",
      "artificial intelligence",
      "ai",
      "software",
    ],
  },
  {
    target: "values",
    label: "Company Values",
    keywords: ["values", "value", "integrity", "inclusivity", "innovation", "diversity"],
  },
  {
    target: "contact",
    label: "Contact",
    keywords: ["contact", "contact us", "message", "get in touch", "support"],
  },
  {
    target: "newsletter",
    label: "Sign Up",
    keywords: ["sign up", "signup", "newsletter", "subscribe", "subscription", "email updates"],
  },
];

export const slides = [
  {
    heading: "Improving operations through Gelos products & services",
    ctaLabel: "Read More",
    to: "/improving-operations",
    bgClass: "slide-bg",
  },
  {
    heading: "Solving business problems",
    ctaLabel: "Know More",
    to: "/solving-business-problems",
    bgClass: "slide-bg slide-bg-2",
  },
];

export const offerings = [
  {
    id: "panel-1",
    icon: "/image/digital-icon.png",
    title: "Digital Transformation",
    body: (
      <p>
        To help our clients leverage the state-of-art technologies, we provide a
        tailored approach to enable change in the digital space. Our prior works
        include developing mobile applications, website applications, and
        organisation software development, among other digital capabilities. To
        know more, <a href='#contact'>contact us</a>.
      </p>
    ),
  },
  {
    id: "panel-2",
    icon: "/image/cloud-icon.png",
    title: "Cloud Services",
    body: (
      <>
        <p>
          Our Cloud programs include a range of services from full application
          development platforms to servers, storage, and virtual desktops. We
          offer the following:
        </p>
        <ol>
          <li>
            Software as a service <strong>(SaaS)</strong>
          </li>
          <li>
            Platform as a service <strong>(PaaS)</strong>
          </li>
          <li>
            Infrastructure as a service <strong>(IaaS)</strong>.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "panel-3",
    icon: "/image/AI-icon.png",
    title: "Artificial intelligence",
    body: (
      <p>
        Artificial intelligence services at Gelos can help you drive smart
        evolution of your workflows, technology and the entire organisation. Our
        industry experts help you implement a data-first strategy, augment with
        third-party sources, and operationalise and accelerate AI integration
        across your enterprise to generate positive business growth.
      </p>
    ),
  },
];

export const values = [
  {
    image: "/image/integrity.webp",
    alt: "Team collaboration representing integrity",
    title: "Integrity",
    body: (
      <p>
        We are committed to our values and protect our company at an
        organisational level.
      </p>
    ),
  },
  {
    image: "/image/inclusivity.webp",
    alt: "Diverse group of people working together in an office",
    title: "Inclusivity",
    body: (
      <p>
        We strongly believe in diversity as the core of our growth. Our policies
        hold zero tolerance towards discrimination.
      </p>
    ),
  },
  {
    image: "/image/innovation.webp",
    alt: "People using laptops and technology in a bright workspace",
    title: "Innovation",
    body: (
      <p>
        <strong>Innovation is one of our core values</strong>. Our culture
        imbibes curiosity, technological ingenuity and adaptability.
      </p>
    ),
  },
];

export const caseStudies = {
  "improving-operations": {
    title: "Improving operations through Gelos products & services",
    description:
      "Learn how Gelos Enterprises improves business operations using digital transformation, AI, and data-driven solutions.",
    image: "/image/customer-service.webp",
    imageAlt: "Image of customer service staff assisting clients",
    backTo: "/#about",
    backLabel: "Return to homepage",
    paragraphs: [
      "Gelos is a global agency that delivers high-quality products to clients seeking to achieve organisational success through digital transformation. Over the past ten years, we have served our clients to achieve digital transformation by focusing on customer-centricity and data-driven insights; combining these methodologies with artificial intelligence and machine learning enables digital transformations to be set into motion. We understand the digital ecosystem while identifying operational and technological gaps within the business.",
    ],
  },
  "solving-business-problems": {
    title: "Solving business problems",
    description:
      "Discover how Gelos helps organisations solve complex business problems with innovative technology and smart solutions.",
    image: "/image/solving-problem.webp",
    imageAlt:
      "Image of teams reviewing data and technology to analyse and solve business problems",
    backTo: "/#about",
    backLabel: "Return to homepage",
    paragraphs: [
      "At Gelos, we provide cutting-edge technologies, helping our customers improve how they interact with digital solutions and seek new ways to change how they do business. We provide many services that allow you to take advantage of new technology and innovation to help solve your business problems.",
    ],
  },
  "contact-read-more": {
    title:
      "Contact Us – Improving operations through Gelos products & services",
    description:
      "Contact Gelos Enterprises to explore digital transformation, cloud, and AI solutions for your business needs.",
    image: "/image/contact-us.webp",
    imageAlt: "Image of people connecting for communication and collaboration",
    backTo: "/#contact",
    backLabel: "Return to contact section",
    paragraphs: [
      "Get in touch with Gelos to learn how we can support your digital transformation and business goals. Use the contact form on our homepage to send a message or query for collaboration.",
    ],
  },
};
