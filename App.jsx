import { useState } from "react";
import {
  Menu, X, ArrowRight, Code2, Monitor, ShieldCheck,
  Smartphone, ShoppingBag, CalendarDays, Clock,
  MapPin, Mail, Phone, MessageCircle, CheckCircle2,
  Cpu, Globe, Zap, ChevronRight
} from "lucide-react";
import "./App.css";

const WHATSAPP_NUMBER = "233505446253";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Modern, responsive and professional websites for businesses and individuals."
  },
  {
    icon: Monitor,
    title: "IT Solutions",
    description: "Reliable technology support and digital solutions for everyday challenges."
  },
  {
    icon: Smartphone,
    title: "Software Solutions",
    description: "Smart software and applications designed to improve productivity."
  },
  {
    icon: ShieldCheck,
    title: "Technology Support",
    description: "Technical assistance, troubleshooting and technology consultation."
  }
];

const products = [
  {
    icon: Cpu,
    title: "Computer Solutions",
    description: "Technology products and computer-related solutions."
  },
  {
    icon: Globe,
    title: "Digital Solutions",
    description: "Digital tools and services to help businesses grow."
  },
  {
    icon: Zap,
    title: "Smart Technology",
    description: "Innovative technology solutions for modern users."
  }
];

const appointmentTimes = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM",
  "03:00 PM", "04:00 PM"
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });
  const [confirmed, setConfirmed] = useState(null);

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  const whatsappLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hello Kana Tech Solutions, I would like to make an enquiry."
    )}`;

  const updateBooking = (event) => {
    setBooking({
      ...booking,
      [event.target.name]: event.target.value
    });
  };

  const handleBooking = (event) => {
    event.preventDefault();

    if (!booking.service || !booking.date || !booking.time) {
      return;
    }

    const reference =
      "KTS-" + Date.now().toString().slice(-7);

    const message = [
      "Hello Kana Tech Solutions, I would like to request an appointment.",
      "",
      `Booking reference: ${reference}`,
      `Full name: ${booking.name}`,
      `Email: ${booking.email}`,
      `Phone: ${booking.phone}`,
      `Service: ${booking.service}`,
      `Preferred date: ${booking.date}`,
      `Preferred time: ${booking.time}`,
      `Additional message: ${booking.message || "None"}`,
      "",
      "Please let me know if this appointment time is available. Thank you."
    ].join("\\n");

    const bookingUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp directly from the form submission (a user action).
    window.open(bookingUrl, "_blank", "noopener,noreferrer");

    setConfirmed({
      ...booking,
      reference
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon"><Cpu size={25} /></span>
          <span>
            KANA<span className="cyan">TECH</span>
            <small>SOLUTIONS</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#appointment" className="nav-button" onClick={closeMenu}>
            Book Appointment <ArrowRight size={16} />
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="pulse"></span>
            WELCOME TO KANA TECH SOLUTIONS
          </div>

          <h1>
            Innovating Technology,
            <span> Connecting People,</span>
            <strong> Empowering Tomorrow.</strong>
          </h1>

          <p>
            We transform ideas into innovative digital experiences.
            Discover technology solutions designed to connect people,
            empower businesses and shape the future.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-button">
              Explore Our Services <ArrowRight size={18} />
            </a>
            <a href="#appointment" className="secondary-button">
              Book a Consultation
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>Innovation</strong>
              <span>Driven by ideas</span>
            </div>
            <div>
              <strong>Technology</strong>
              <span>Built for tomorrow</span>
            </div>
            <div>
              <strong>People</strong>
              <span>At the centre</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="tech-card">
            <Cpu size={85} strokeWidth={1.2} />
            <h3>Technology</h3>
            <p>Connecting the Future</p>
            <div className="tech-line"></div>
            <span className="tech-label">KANA TECH SOLUTIONS</span>
          </div>
          <div className="floating-icon icon-one"><Code2 /></div>
          <div className="floating-icon icon-two"><Globe /></div>
          <div className="floating-icon icon-three"><Zap /></div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section about" id="about">
        <div className="section-heading">
          <span className="section-label">WHO WE ARE</span>
          <h2>Technology With <span>Purpose.</span></h2>
          <p>
            We believe technology should make life easier,
            businesses smarter and connections stronger.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-visual">
            <div className="about-icon"><Cpu size={90} /></div>
            <span>INNOVATION • CREATIVITY • EXCELLENCE</span>
          </div>

          <div className="about-content">
            <h3>Building a smarter digital future.</h3>
            <p>
              Kana Tech Solutions is a technology-focused company
              committed to providing innovative digital solutions,
              professional IT services and technology-driven experiences.
            </p>

            <div className="mission-card">
              <CheckCircle2 />
              <div>
                <h4>Our Mission</h4>
                <p>
                  To provide accessible, reliable and innovative
                  technology solutions that empower people and businesses.
                </p>
              </div>
            </div>

            <div className="mission-card">
              <Globe />
              <div>
                <h4>Our Vision</h4>
                <p>
                  To become a trusted technology solutions provider
                  connecting people and opportunities through innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section services" id="services">
        <div className="section-heading">
          <span className="section-label">WHAT WE DO</span>
          <h2>Our <span>Services.</span></h2>
          <p>Technology services designed to move you forward.</p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div className="service-card" key={service.title}>
                <div className="service-icon"><Icon size={30} /></div>
                <span className="card-number">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#appointment">
                  Get Started <ChevronRight size={17} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="section products" id="products">
        <div className="section-heading">
          <span className="section-label">WHAT WE OFFER</span>
          <h2>Our <span>Products.</span></h2>
          <p>Explore our technology and digital solutions.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div className="product-card" key={product.title}>
                <Icon size={38} />
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <a href="#contact">Enquire Now <ArrowRight size={16} /></a>
              </div>
            );
          })}
        </div>
      </section>

      {/* APPOINTMENT SECTION */}
      <section className="section appointment" id="appointment">
        <div className="appointment-intro">
          <span className="section-label">LET'S CONNECT</span>
          <h2>Book Your <span>Appointment.</span></h2>
          <p>
            Ready to bring your ideas to life? Schedule an appointment
            with Kana Tech Solutions. Choose a service, date and time
            to receive your booking confirmation.
          </p>

          <div className="appointment-benefit">
            <CheckCircle2 />
            <span>Simple online booking</span>
          </div>
          <div className="appointment-benefit">
            <Clock />
            <span>Choose your preferred time</span>
          </div>
          <div className="appointment-benefit">
            <CalendarDays />
            <span>Immediate on-screen confirmation</span>
          </div>
        </div>

        <div className="booking-card">
          {confirmed ? (
            <div className="confirmation">
              <div className="success-icon">
                <CheckCircle2 size={55} />
              </div>
              <h2>Complete Your Booking in WhatsApp</h2>
              <p>Your booking details have been prepared in WhatsApp. Please press <strong>Send</strong> in WhatsApp to submit your request to our team. Your appointment is not confirmed until our team replies.</p>
              <a
                className="primary-button full-button"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent([
                  "Hello Kana Tech Solutions, I would like to request an appointment.",
                  "",
                  `Booking reference: ${confirmed.reference}`,
                  `Full name: ${confirmed.name}`,
                  `Email: ${confirmed.email}`,
                  `Phone: ${confirmed.phone}`,
                  `Service: ${confirmed.service}`,
                  `Preferred date: ${confirmed.date}`,
                  `Preferred time: ${confirmed.time}`,
                  `Additional message: ${confirmed.message || "None"}`,
                  "",
                  "Please let me know if this appointment time is available. Thank you."
                ].join("\\n"))}`}
                target="_blank"
                rel="noreferrer"
              >
                Open WhatsApp again <ArrowRight size={18} />
              </a>
              <div className="booking-reference">
                <span>REFERENCE NUMBER</span>
                <strong>{confirmed.reference}</strong>
              </div>
              <div className="confirmation-details">
                <p><strong>Name:</strong> {confirmed.name}</p>
                <p><strong>Service:</strong> {confirmed.service}</p>
                <p><strong>Date:</strong> {confirmed.date}</p>
                <p><strong>Time:</strong> {confirmed.time}</p>
              </div>
              <button
                className="primary-button full-button"
                onClick={() => {
                  setConfirmed(null);
                  setBooking({
                    name: "",
                    email: "",
                    phone: "",
                    service: "",
                    date: "",
                    time: "",
                    message: ""
                  });
                }}
              >
                Make Another Booking
              </button>
            </div>
          ) : (
            <>
              <div className="form-heading">
                <CalendarDays size={28} />
                <div>
                  <h3>Schedule an Appointment</h3>
                  <p>Fill in your details below.</p>
                </div>
              </div>

              <form onSubmit={handleBooking}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      name="name"
                      value={booking.name}
                      onChange={updateBooking}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      value={booking.email}
                      onChange={updateBooking}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    name="phone"
                    type="tel"
                    value={booking.phone}
                    onChange={updateBooking}
                    placeholder="+233..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Select a Service *</label>
                  <select
                    name="service"
                    value={booking.service}
                    onChange={updateBooking}
                    required
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="General Consultation">
                      General Consultation
                    </option>
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Preferred Date *</label>
                    <input
                      type="date"
                      name="date"
                      min={minDate}
                      value={booking.date}
                      onChange={updateBooking}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Preferred Time *</label>
                    <select
                      name="time"
                      value={booking.time}
                      onChange={updateBooking}
                      required
                    >
                      <option value="">Choose time</option>
                      {appointmentTimes.map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Additional Message</label>
                  <textarea
                    name="message"
                    value={booking.message}
                    onChange={updateBooking}
                    placeholder="Tell us more about what you need..."
                    rows="3"
                  />
                </div>

                <button type="submit" className="primary-button full-button">
                  Confirm Appointment <ArrowRight size={18} />
                </button>

                <small className="form-note">
                  Your booking details will be displayed after submission.
                </small>
              </form>
            </>
          )}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact" id="contact">
        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's Start a <span>Conversation.</span></h2>
          <p>Have a question or project in mind? We'd love to hear from you.</p>
        </div>

        <div className="contact-grid">
          <a href={whatsappLink} target="_blank" rel="noreferrer"
             className="contact-card">
            <MessageCircle />
            <h3>WhatsApp</h3>
            <p>Chat with us directly.</p>
            <span>Send a message <ArrowRight size={15} /></span>
          </a>

          <a href="mailto:info@kanatechsolutions.com"
             className="contact-card">
            <Mail />
            <h3>Email Us</h3>
            <p>Send us your enquiries.</p>
            <span>Send an email <ArrowRight size={15} /></span>
          </a>

          <a href="tel:+233505446253" className="contact-card">
            <Phone />
            <h3>Call Us</h3>
            <p>Speak with our team.</p>
            <span>Call now <ArrowRight size={15} /></span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="logo">
            <span className="logo-icon"><Cpu size={25} /></span>
            <span>KANA<span className="cyan">TECH</span><small>SOLUTIONS</small></span>
          </a>
          <p>Innovating Technology, Connecting People, Empowering Tomorrow.</p>
          <a href={whatsappLink} target="_blank" rel="noreferrer"
             className="footer-whatsapp">
            <MessageCircle size={18} /> Connect on WhatsApp
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Kana Tech Solutions. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={whatsappLink}
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

    </div>
  );
}

export default App;