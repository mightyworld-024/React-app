
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  Globe,
  Camera,
  PlayCircle,
} from "lucide-react";

import "./Footer.css";

const WHATSAPP_NUMBER = "918053017614";
const PHONE_NUMBER = "8053017614";
const EMAIL = "info@astromitraindia.com";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Kundli", href: "#kundli" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "जन्म कुंडली विश्लेषण",
  "विवाह एवं कुंडली मिलान",
  "करियर एवं व्यवसाय",
  "धन एवं वित्त",
  "रत्न परामर्श",
  "रुद्राक्ष परामर्श",
  "व्यक्तिगत परामर्श",
];

function Footer() {
  const currentYear = new Date().getFullYear();

  const whatsappMessage = encodeURIComponent(
    "Hello Astro Mitra! I would like to know more about your astrology consultation services."
  );

  return (
    <footer className="astro-footer">

      {/* COSMIC BACKGROUND */}
      <div className="footer-cosmic-overlay" />

      {/* MAIN FOOTER */}
      <div className="footer-main">

        {/* BRAND COLUMN */}
        <div className="footer-brand">

          <img
            src="/logo.png"
            alt="Astro Mitra Logo"
            className="footer-logo"
          />

          <h2 className="footer-brand-name">
            ASTRO MITRA
          </h2>

          <div className="footer-brand-divider">
            <span />
            <i>✦</i>
            <span />
          </div>

          <h3 className="footer-tagline">
            सही मार्गदर्शन, बेहतर कल के लिए
          </h3>

          <p className="footer-description">
            वैदिक ज्योतिष के माध्यम से जीवन के
            महत्वपूर्ण निर्णयों में व्यक्तिगत
            मार्गदर्शन प्राप्त करें।
          </p>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-column footer-quick-links">

          <h3 className="footer-column-title">
            Quick Links
          </h3>

          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>
                  <span className="footer-link-arrow">›</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* SERVICES */}
        <div className="footer-column footer-services">

          <h3 className="footer-column-title">
            Services
          </h3>

          <ul>
            {services.map((service) => (
              <li key={service}>
                <a href="#services">
                  <span className="footer-link-arrow">›</span>
                  {service}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* CONTACT */}
        <div className="footer-column footer-contact">

          <h3 className="footer-column-title">
            Contact
          </h3>

          <div className="footer-contact-list">

            <a href={`tel:${PHONE_NUMBER}`}>
              <Phone />
              <span>+91 80530 17614</span>
            </a>

            <a href={`mailto:${EMAIL}`}>
              <Mail />
              <span>{EMAIL}</span>
            </a>

            <div>
              <MapPin />
              <span>Haryana, India</span>
            </div>

          </div>

          {/* WHATSAPP CTA */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            <MessageCircle className="footer-whatsapp-icon" />

            <span className="footer-whatsapp-text">
              <strong>Contact Astro Mitra</strong>
              <small>Chat with us on WhatsApp</small>
            </span>

            <ArrowUpRight className="footer-whatsapp-arrow" />
          </a>

          {/* SOCIAL LINKS */}
          <div className="footer-socials">

            <a
              href="/"
              aria-label="Website"
            >
              <Globe />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Camera />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <PlayCircle />
            </a>

          </div>

        </div>

      </div>

      {/* OVERSIZED BACKGROUND BRAND NAME */}
      <div
        className="footer-watermark"
        aria-hidden="true"
      >
        ASTRO MITRA
      </div>

      {/* GOLDEN COSMIC WAVE */}
      <div className="footer-golden-wave">
        <span className="footer-wave-line footer-wave-one" />
        <span className="footer-wave-line footer-wave-two" />
        <span className="footer-wave-glow" />
      </div>

      {/* BOTTOM FOOTER */}
      <div className="footer-bottom">

        {/* LEGAL LINKS */}
        <div className="footer-legal-links">

          <a href="/privacy-policy">
            Privacy Policy
          </a>

          <span />

          <a href="/terms-and-conditions">
            Terms & Conditions
          </a>

          <span />

          <a href="/disclaimer">
            Disclaimer
          </a>

        </div>

        {/* DISCLAIMER */}
        <p className="footer-disclaimer">
          ज्योतिषीय मार्गदर्शन पारंपरिक वैदिक ज्योतिषीय
          मान्यताओं पर आधारित है। इसे निश्चित परिणाम का
          पर्याय नहीं माना जाए, कृपया अपने विवेक का प्रयोग करें।
        </p>

        {/* COPYRIGHT */}
        <div className="footer-copyright">

          <span />

          <p>
            © {currentYear} Astro Mitra. All Rights Reserved.
          </p>

          <span />

        </div>

      </div>

    </footer>
  );
}

export default Footer;
