import { ArrowUpRight } from "lucide-react";

import "./AstrologyServices.css";

// IMPORT ALL 9 SERVICE IMAGES
import kundliImage from "./01-kundli-analysis.png";
import marriageImage from "./02-marriage-kundli-matching.png";
import careerImage from "./03-career-business.png";
import financeImage from "./04-wealth-finance.png";
import remediesImage from "./05-planetary-remedies.png";
import dashaImage from "./06-dasha-transit-analysis.png";
import prashnaImage from "./07-prashna-kundli.png";
import gemstoneImage from "./08-gemstone-consultation.png";
import healthImage from "./09-health-consultation.png";

// ASTROLOGY SERVICES
const services = [
  {
    number: "01",
    title: "जन्म कुंडली विश्लेषण",
    subtitle: "Birth Kundli Analysis",
    category: "Gold",
    image: kundliImage,
    className: "gold",
  },
  {
    number: "02",
    title: "विवाह एवं कुंडली मिलान",
    subtitle: "Marriage & Kundli Matching",
    category: "Red",
    image: marriageImage,
    className: "red",
  },
  {
    number: "03",
    title: "करियर एवं व्यवसाय",
    subtitle: "Career & Business",
    category: "Blue",
    image: careerImage,
    className: "blue",
  },
  {
    number: "04",
    title: "धन एवं वित्त",
    subtitle: "Wealth & Finance",
    category: "Green",
    image: financeImage,
    className: "green",
  },
  {
    number: "05",
    title: "ग्रह दोष एवं उपाय",
    subtitle: "Planetary Remedies",
    category: "Orange",
    image: remediesImage,
    className: "orange",
  },
  {
    number: "06",
    title: "दशा एवं गोचर विश्लेषण",
    subtitle: "Dasha & Transit Analysis",
    category: "Purple",
    image: dashaImage,
    className: "purple",
  },
  {
    number: "07",
    title: "प्रश्न कुंडली",
    subtitle: "Prashna Kundli",
    category: "Navy Blue",
    image: prashnaImage,
    className: "navy",
  },
  {
    number: "08",
    title: "रत्न परामर्श",
    subtitle: "Gemstone Consultation",
    category: "Teal",
    image: gemstoneImage,
    className: "teal",
  },
  {
    number: "09",
    title: "स्वास्थ्य परामर्श",
    subtitle: "Health Consultation",
    category: "Pink",
    image: healthImage,
    className: "pink",
  },
];

function AstrologyServices() {
  return (
    <section className="astro-services-section">

      {/* SECTION HEADER */}
      <div className="astro-services-header">
        <div>
          <span className="astro-services-eyebrow">
            EXPLORE YOUR COSMIC PATH
          </span>

          <h2>हमारी ज्योतिष सेवाएं</h2>

          <p>
            जीवन के हर महत्वपूर्ण निर्णय में ज्योतिषीय मार्गदर्शन
          </p>
        </div>

        <span className="astro-services-count">
          09 SERVICES
        </span>
      </div>

      {/* SERVICES GRID */}
      <div className="astro-services-grid">

        {services.map((service) => (
          <article
            className={`astro-service-card ${service.className}`}
            key={service.number}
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

              <div className="astro-service-image-overlay" />
            </div>

            {/* CONTENT */}
            <div className="astro-service-content">

              <div className="astro-service-title-group">
                <h3>{service.title}</h3>
                <span>{service.subtitle}</span>
              </div>

              <div className="astro-service-bottom">
                <span className="astro-service-category">
                  {service.category}
                </span>

                <a
                  href="#contact"
                  className="astro-service-link"
                  aria-label={`Explore ${service.subtitle}`}
                >
                  <ArrowUpRight size={17} />
                </a>
              </div>

            </div>

          </article>
        ))}

      </div>

      {/* FOOTER */}
      <div className="astro-services-footer">
        <span />
        <p>YOUR JOURNEY. YOUR STARS. YOUR DESTINY.</p>
        <span />
      </div>

    </section>
  );
}

export default AstrologyServices;
