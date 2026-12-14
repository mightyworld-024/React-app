
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./AstrologyServices.css";

// ALL 8 ACTIVE ASTROLOGY SERVICES
const services = [
  {
    number: "01",
    title: "जन्म कुंडली विश्लेषण",
    subtitle: "Birth Kundli Analysis",
    image: "/images/astrology-services/01-kundli-analysis.png",
    className: "gold",
    sectionId: "kundli-analysis",
  },
  {
    number: "02",
    title: "विवाह एवं कुंडली मिलान",
    subtitle: "Marriage & Kundli Matching",
    image: "/images/astrology-services/02-marriage-kundli-matching.png",
    className: "red",
    sectionId: "marriage-matching",
  },
  {
    number: "03",
    title: "करियर एवं व्यवसाय",
    subtitle: "Career & Business",
    image: "/images/astrology-services/03-career-business.png",
    className: "blue",
    sectionId: "career-business",
  },
  {
    number: "04",
    title: "धन एवं वित्त",
    subtitle: "Wealth & Finance",
    image: "/images/astrology-services/04-wealth-finance.png",
    className: "green",
    sectionId: "wealth-finance",
  },
  {
    number: "05",
    title: "ग्रह दोष एवं उपाय",
    subtitle: "Planetary Remedies",
    image: "/images/astrology-services/05-planetary-remedies.png",
    className: "orange",
    sectionId: "planetary-remedies",
  },
  {
    number: "06",
    title: "दशा एवं गोचर विश्लेषण",
    subtitle: "Dasha & Transit Analysis",
    image: "/images/astrology-services/06-dasha-transit-analysis.png",
    className: "purple",
    sectionId: "dasha-transit",
  },
  {
    number: "08",
    title: "रत्न परामर्श",
    subtitle: "Gemstone Consultation",
    category: "Teal",
    image: "/images/astrology-services/08-gemstone-consultation.png",
    className: "teal",
    sectionId: "gemstone-consultation",
  },
  {
    number: "09",
    title: "स्वास्थ्य परामर्श",
    subtitle: "Health Consultation",
    category: "Pink",
    image: "/images/astrology-services/09-health-consultation.png",
    className: "pink",
    sectionId: "health-consultation",
  },
];

function AstrologyServices() {
  return (
    <section
      className="astro-services-section"
      id="astrology-services"
    >

      {/* SECTION HEADER */}
      <div className="astro-services-header">

        <div className="astro-services-heading">

          <span className="astro-services-eyebrow">
            EXPLORE YOUR COSMIC PATH
          </span>

          <h2>हमारी ज्योतिष सेवाएं</h2>

          <p>
            जीवन के हर महत्वपूर्ण निर्णय में ज्योतिषीय मार्गदर्शन
          </p>

        </div>

        <div className="astro-services-count">
          <span className="count-dot"></span>
          08 EXPERT SERVICES
        </div>

      </div>

      {/* SERVICES GRID */}
      <div className="astro-services-grid">

        {services.map((service) => (

          <Link
            to={`/services#${service.sectionId}`}
            className={`astro-service-card ${service.className}`}
            key={service.number}
            aria-label={`Explore ${service.subtitle}`}
          >

            {/* IMAGE */}
            <div className="astro-service-image">

              <img
                src={service.image}
                alt={service.subtitle}
                loading="lazy"
              />

              <span className="astro-service-number">
                {service.number}
              </span>

              <div className="astro-service-image-overlay"></div>

              <span className="astro-image-glow"></span>

            </div>

            {/* CARD CONTENT */}
            <div className="astro-service-content">

              <div className="astro-service-title-group">

                <h3>{service.title}</h3>

                <span>{service.subtitle}</span>

              </div>

              <div className="astro-service-bottom">

                <span className="astro-service-category">
                  {service.category || "ASTROLOGY"}
                </span>

                <span className="astro-service-link">
                  <ArrowUpRight size={18} />
                </span>

              </div>

            </div>

          </Link>

        ))}

      </div>

      {/* BOTTOM BRAND STRIP */}
      <div className="astro-services-footer">

        <span className="astro-footer-line"></span>

        <p>YOUR JOURNEY. YOUR STARS. YOUR DESTINY.</p>

        <span className="astro-footer-line"></span>

      </div>

    </section>
  );
}

export default AstrologyServices;
