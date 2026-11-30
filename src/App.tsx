import { FormEvent, useEffect, useState } from "react";
import surveyorSite from "./assets/surveyor-site.webp";
import totalStation from "./assets/total-station.webp";
import aerialDevelopment from "./assets/aerial-development.webp";
import surveyTeam from "./assets/survey-team.webp";

const images = [
  { src: surveyorSite, alt: "Professional land surveyor working in the South African landscape" },
  { src: totalStation, alt: "Modern total station surveying equipment" },
  { src: aerialDevelopment, alt: "Aerial view of land and property development" },
  { src: surveyTeam, alt: "Professional surveying team collaborating in the field" },
];

const navLinks = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Testimonials", "testimonials"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

const services = [
  {
    number: "01",
    title: "Professional Land Surveying",
    text: "Careful surveying solutions shaped around the requirements of your land project.",
    icon: "crosshair",
  },
  {
    number: "02",
    title: "Precision Field Measurement",
    text: "Professional fieldwork focused on dependable measurement and technical accuracy.",
    icon: "station",
  },
  {
    number: "03",
    title: "Survey Project Support",
    text: "Clear, responsive surveying support for land and development enquiries.",
    icon: "grid",
  },
];

const testimonials = [
  {
    quote: "The communication was clear and professional from our first enquiry.",
    name: "Thandi M.",
    location: "Mbombela, Mpumalanga",
  },
  {
    quote: "A precise, considered approach that gave us confidence in the process.",
    name: "Sipho N.",
    location: "Kabokweni, Mpumalanga",
  },
  {
    quote: "Professional service and a reassuring level of attention to detail.",
    name: "Lerato K.",
    location: "Mpumalanga",
  },
];

const faqs = [
  {
    q: "What services does Lamula Professional Land Surveyors offer?",
    a: "We provide professional land surveying solutions. Contact our team to discuss the specific requirements of your project.",
  },
  {
    q: "Which areas do you serve?",
    a: "We are based in Kabokweni, Mbombela. Please contact us to confirm availability for your project location.",
  },
  {
    q: "How can I request a land surveying quotation?",
    a: "Call, WhatsApp, or complete the enquiry form with your project details and our team can respond to your request.",
  },
  {
    q: "How long does a surveying project take?",
    a: "Timing depends on the scope and requirements of each project. We can discuss an appropriate timeframe after reviewing your enquiry.",
  },
  {
    q: "How can I contact Lamula Professional Land Surveyors?",
    a: "Call 066 180 3424, use the WhatsApp link, or submit the enquiry form below.",
  },
];

function Mark({ light = false }: { light?: boolean }) {
  return (
    <div className={`brand-mark ${light ? "brand-mark--light" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="19" />
        <path d="M24 2v11M24 35v11M2 24h11M35 24h11" />
        <circle cx="24" cy="24" r="5" />
        <path d="M17 31V17h4v10h10v4H17Z" />
      </svg>
    </div>
  );
}

function ServiceIcon({ type }: { type: string }) {
  if (type === "station") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="m11 11 2-6h8l2 6-2 6h-8l-2-6Z" />
        <circle cx="17" cy="11" r="2.5" />
        <path d="M17 17v4m-6 7 6-7 6 7M7 28h20" />
      </svg>
    );
  }
  if (type === "grid") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="m5 9 10-5 12 5-10 5L5 9Zm0 0v13l12 6 10-6V9M17 14v14" />
        <path d="m10 15 12 6m0-6-12 6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="9" />
      <circle cx="16" cy="16" r="3" />
      <path d="M16 2v6m0 16v6M2 16h6m16 0h6" />
    </svg>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg className={down ? "arrow arrow--down" : "arrow"} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

export default function App() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const loadTimer = window.setTimeout(() => setLoaded(true), 1350);
    const slideTimer = window.setInterval(() => setSlide((current) => (current + 1) % images.length), 5800);
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(loadTimer);
      window.clearInterval(slideTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.14 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="site-shell">
      <div className={`loader ${loaded ? "loader--hidden" : ""}`} aria-hidden={loaded}>
        <Mark light />
        <div className="loader__name">LAMULA</div>
        <div className="loader__line"><span /></div>
        <p>Precision in progress</p>
      </div>

      <header className={`nav ${scrolled || menuOpen ? "nav--solid" : ""}`}>
        <a className="nav__brand" href="#home" aria-label="Lamula Professional Land Surveyors home">
          <Mark light={!scrolled && !menuOpen} />
          <span><b>LAMULA</b><small>Professional Land Surveyors</small></span>
        </a>
        <nav className="nav__links" aria-label="Primary navigation">
          {navLinks.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="nav__cta" href="#contact">Request a quote <Arrow /></a>
        <button
          className={`menu-toggle ${menuOpen ? "menu-toggle--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span /><span />
        </button>
        <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}>
          {navLinks.map(([label, id], index) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>{label}
            </a>
          ))}
          <a className="mobile-menu__call" href="tel:+27661803424">Call 066 180 3424</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__slides" aria-hidden="true">
            {images.map((image, index) => (
              <div
                className={`hero__slide ${index === slide ? "hero__slide--active" : ""}`}
                key={image.src}
                style={{ backgroundImage: `url(${image.src})` }}
              />
            ))}
          </div>
          <div className="hero__wash" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="hero__orb" aria-hidden="true" />
          <div className="hero__content">
            <div className="eyebrow hero__eyebrow"><span />Professional Land Surveyors · Mpumalanga</div>
            <p className="hero__company">LAMULA PROFESSIONAL LAND SURVEYORS</p>
            <h1>
              <span>Defining Land.</span>
              <span>Measuring Possibilities.</span>
              <span className="gold-text">Building the Future.</span>
            </h1>
            <p className="hero__support">Professional land surveying solutions built on precision, accuracy and confidence.</p>
            <div className="hero__actions">
              <a className="button button--gold" href="#contact">Request a Consultation <Arrow /></a>
              <a className="button button--ghost" href="tel:+27661803424">Contact Our Team</a>
            </div>
          </div>
          <div className="hero__footer">
            <div className="hero__location">
              <span className="pulse" />
              Kabokweni · Mbombela · South Africa
            </div>
            <div className="hero__progress">
              <span>0{slide + 1}</span>
              <div>{images.map((_, index) => <button key={index} onClick={() => setSlide(index)} className={index === slide ? "active" : ""} aria-label={`Show image ${index + 1}`} />)}</div>
              <span>04</span>
            </div>
            <a className="scroll-cue" href="#about">Explore <span><Arrow down /></span></a>
          </div>
        </section>

        <section className="intro section" id="about">
          <div className="section-tag reveal"><span>01</span> Who we are</div>
          <div className="intro__copy reveal">
            <p className="kicker">Precision. Accuracy. Professional excellence.</p>
            <h2>Precision you<br />can <em>trust.</em></h2>
            <p className="body-copy">Lamula Professional Land Surveyors is based in Kabokweni, Mbombela, Mpumalanga. We focus on professional land surveying solutions, accuracy and delivering reliable service to our clients.</p>
            <a className="text-link" href="#services">Discover our approach <Arrow /></a>
          </div>
          <div className="intro__visual reveal">
            <div className="intro__image-wrap">
              <img src={totalStation} alt={images[1].alt} />
              <div className="image-label"><span>Precision</span><b>Every point matters.</b></div>
            </div>
            <div className="coordinates" aria-hidden="true">25.32° S<br />31.13° E</div>
            <svg className="survey-ring" viewBox="0 0 180 180" aria-hidden="true">
              <circle cx="90" cy="90" r="78" />
              <circle cx="90" cy="90" r="55" />
              <path d="M90 0v180M0 90h180" />
              <circle cx="90" cy="90" r="5" />
            </svg>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="services__head reveal">
            <div className="section-tag section-tag--light"><span>02</span> What we do</div>
            <div>
              <p className="kicker kicker--gold">Surveying with purpose</p>
              <h2>Measured expertise.<br /><em>Clear direction.</em></h2>
            </div>
            <p>Professional surveying support, approached with care, precision and a clear understanding of your project needs.</p>
          </div>
          <div className="services__grid">
            {services.map((service, index) => (
              <article className="service-card reveal" key={service.title} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="service-card__top"><span>{service.number}</span><ServiceIcon type={service.icon} /></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact" aria-label={`Enquire about ${service.title}`}>Discuss your project <Arrow /></a>
              </article>
            ))}
          </div>
          <div className="services__statement reveal">
            <span>Built on</span>
            <div><b>Precision</b><i /> <b>Confidence</b><i /> <b>Clarity</b></div>
          </div>
        </section>

        <section className="perspective">
          <div className="perspective__image" style={{ backgroundImage: `url(${aerialDevelopment})` }} />
          <div className="perspective__overlay" />
          <div className="perspective__content reveal">
            <div className="section-tag section-tag--light"><span>03</span> A wider perspective</div>
            <blockquote>“Every successful development begins with a clear understanding of the land.”</blockquote>
            <a className="button button--gold" href="#contact">Start a conversation <Arrow /></a>
          </div>
          <div className="perspective__line" aria-hidden="true"><span /></div>
        </section>

        <section className="testimonials section" id="testimonials">
          <div className="testimonials__head reveal">
            <div className="section-tag"><span>04</span> Client perspective</div>
            <p className="kicker">Illustrative sample testimonials</p>
            <h2>Professionalism<br />felt at <em>every step.</em></h2>
            <p>These examples illustrate the type of client experience we aim to deliver and are not verified customer reviews.</p>
          </div>
          <div className="testimonials__cards">
            {testimonials.map((testimonial, index) => (
              <article className="testimonial-card reveal" key={testimonial.name} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="testimonial-card__quote">“</div>
                <p>{testimonial.quote}</p>
                <footer><b>{testimonial.name}</b><span>{testimonial.location}</span></footer>
                <small>Illustrative sample</small>
              </article>
            ))}
          </div>
        </section>

        <section className="team-feature">
          <img src={surveyTeam} alt={images[3].alt} />
          <div className="team-feature__overlay" />
          <div className="team-feature__content reveal">
            <p className="kicker kicker--gold">A professional approach</p>
            <h2>Your land.<br />Our <em>focus.</em></h2>
            <p>Start with a conversation about your surveying requirements.</p>
          </div>
          <a className="team-feature__call" href="tel:+27661803424">
            <span>Talk to our team</span><b>066 180 3424</b><i><Arrow /></i>
          </a>
        </section>

        <section className="faq section" id="faq">
          <div className="faq__intro reveal">
            <div className="section-tag"><span>05</span> Questions</div>
            <p className="kicker">What you need to know</p>
            <h2>Clear answers.<br /><em>Confident next steps.</em></h2>
            <p>Can’t find what you need?</p>
            <a className="text-link" href="#contact">Ask our team <Arrow /></a>
          </div>
          <div className="faq__list reveal">
            {faqs.map((faq, index) => (
              <article className={`faq-item ${openFaq === index ? "faq-item--open" : ""}`} key={faq.q}>
                <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                  <span>0{index + 1}</span><b>{faq.q}</b><i />
                </button>
                <div className="faq-item__answer"><p>{faq.a}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact__visual">
            <img src={surveyorSite} alt={images[0].alt} />
            <div className="contact__visual-overlay" />
            <div className="contact__visual-copy reveal">
              <div className="section-tag section-tag--light"><span>06</span> Contact</div>
              <p className="kicker kicker--gold">Your project starts here</p>
              <h2>Let’s measure<br />what’s <em>possible.</em></h2>
              <div className="contact__details">
                <a href="tel:+27661803424"><small>Call us</small><b>066 180 3424</b></a>
                <address><small>Find us</small><b>Kabokweni Road, Kabokweni<br />Mbombela, 1245, Mpumalanga</b></address>
              </div>
              <a className="whatsapp" href="https://wa.me/27661803424?text=Hello%20Lamula%2C%20I%20would%20like%20to%20discuss%20a%20surveying%20enquiry." target="_blank" rel="noreferrer">
                <span>WA</span> Start a WhatsApp chat <Arrow />
              </a>
            </div>
          </div>
          <div className="contact__form-wrap reveal">
            <p className="form-count">ENQUIRY / 01</p>
            <h3>Tell us about your project.</h3>
            <p>Share a few details and our team can respond to your enquiry.</p>
            {submitted ? (
              <div className="form-success">
                <span>✓</span>
                <h4>Thank you for your enquiry.</h4>
                <p>Your details have been prepared. Please call us for immediate assistance.</p>
                <button onClick={() => setSubmitted(false)}>Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={submitForm}>
                <label><span>Full name</span><input required name="name" placeholder="Your name" /></label>
                <div className="form-row">
                  <label><span>Phone number</span><input required name="phone" type="tel" placeholder="+27" /></label>
                  <label><span>Email address</span><input required name="email" type="email" placeholder="name@email.com" /></label>
                </div>
                <label>
                  <span>Service required</span>
                  <select required name="service" defaultValue="">
                    <option value="" disabled>Select an enquiry type</option>
                    <option>Professional land surveying</option>
                    <option>Field measurement enquiry</option>
                    <option>Survey project support</option>
                    <option>General enquiry</option>
                  </select>
                </label>
                <label><span>Brief message</span><textarea required name="message" rows={3} placeholder="Tell us about your project or site..." /></label>
                <button className="button button--navy" type="submit">Send enquiry <Arrow /></button>
                <small>By submitting, you agree to be contacted about this enquiry.</small>
              </form>
            )}
          </div>
        </section>

        <section className="map-section">
          <iframe
            title="Lamula Professional Land Surveyors location in Kabokweni"
            src="https://www.google.com/maps?q=Kabokweni%20Road%2C%20Kabokweni%2C%20Mbombela%2C%201245%2C%20South%20Africa&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href="https://www.google.com/maps/search/?api=1&query=Kabokweni+Road%2C+Kabokweni%2C+Mbombela%2C+1245%2C+South+Africa" target="_blank" rel="noreferrer">
            <span>Open in Google Maps</span><Arrow />
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__top">
          <div className="footer__brand">
            <Mark light />
            <div><b>LAMULA</b><span>Professional Land Surveyors</span></div>
          </div>
          <p>Precision. Accuracy.<br />Professional Excellence.</p>
          <a className="footer__top-link" href="#home" aria-label="Back to top"><Arrow down /></a>
        </div>
        <div className="footer__main">
          <div><small>Telephone</small><a href="tel:+27661803424">066 180 3424</a></div>
          <div><small>Location</small><address>Kabokweni Road, Kabokweni<br />Mbombela, 1245, Mpumalanga</address></div>
          <nav aria-label="Footer navigation">{navLinks.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Lamula Professional Land Surveyors</span>
          <span>South Africa · 25.32° S / 31.13° E</span>
        </div>
      </footer>
    </div>
  );
}
