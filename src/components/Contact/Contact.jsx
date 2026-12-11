
import {
  MessageCircle,
  Phone,
  Mail,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.css";

const WHATSAPP_NUMBER = "918053017614";
const PHONE_NUMBER = "8053017614";

// Replace with your actual business email.
const EMAIL_ADDRESS = "YOUR_EMAIL@example.com";

// Update this if your booking section uses another ID.
const BOOKING_LINK = "#booking";

const contactOptions = [
  {
    id: 1,
    title: "WhatsApp",
    subtitle: "सीधे बात करें",
    icon: MessageCircle,
    className: "contact-whatsapp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    external: true,
  },
  {
    id: 2,
    title: "Call",
    subtitle: "कॉल करें",
    icon: Phone,
    className: "contact-call",
    href: `tel:${PHONE_NUMBER}`,
  },
  {
    id: 3,
    title: "Email",
    subtitle: "ईमेल भेजें",
    icon: Mail,
    className: "contact-email",
    href: `mailto:${EMAIL_ADDRESS}`,
  },
  {
    id: 4,
    title: "Consultation Booking",
    subtitle: "अपॉइंटमेंट बुक करें",
    icon: CalendarDays,
    className: "contact-booking",
    href: BOOKING_LINK,
  },
];

function Contact() {
  const whatsappMessage = encodeURIComponent(
    "Hello Astro Mitra! I would like to know more about your astrology consultation services."
  );

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* SECTION HEADING */}
        <div className="contact-heading">
          <span>ASTRO MITRA</span>

          <h2>संपर्क करें</h2>

          <p>
            अपनी समस्या पर ज्योतिषीय मार्गदर्शन लें
          </p>
        </div>

        {/* CONTACT CARDS */}
        <div className="contact-grid">
          {contactOptions.map((item) => {
            const Icon = item.icon;

            const href =
              item.id === 1
                ? `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`
                : item.href;

            return (
              <a
                href={href}
                key={item.id}
                className={`contact-card ${item.className}`}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
              >
                <div className="contact-card-icon">
                  <Icon strokeWidth={1.8} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.subtitle}</p>

                <span className="contact-card-arrow">
                  <ArrowUpRight />
                </span>
              </a>
            );
          })}
        </div>

        {/* BOTTOM ACTION BUTTONS */}
        <div className="contact-actions">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action whatsapp-action"
          >
            <MessageCircle />
            <span>WhatsApp पर बात करें</span>
          </a>

          <a
            href={`tel:${PHONE_NUMBER}`}
            className="contact-action call-action"
          >
            <Phone />
            <span>Call Now</span>
          </a>
        </div>

        {/* FOOTNOTE */}
        <p className="contact-note">
          सही मार्गदर्शन के लिए आज ही हमसे जुड़ें।
        </p>

      </div>
    </section>
  );
}

export default Contact;
