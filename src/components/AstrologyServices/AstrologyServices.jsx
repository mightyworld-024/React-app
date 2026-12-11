
import { ArrowUpRight } from "lucide-react";
import "./AstrologyServices.css";

// WhatsApp Business Number
const WHATSAPP_NUMBER = "918053017614";

// ALL 9 ASTROLOGY SERVICES
const services = [
  {
    number: "01",
    title: "जन्म कुंडली विश्लेषण",
    subtitle: "Birth Kundli Analysis",
    image: "/images/astrology-services/01-kundli-analysis.png",
    className: "gold",
  },
  {
    number: "02",
    title: "विवाह एवं कुंडली मिलान",
    subtitle: "Marriage & Kundli Matching",
    image: "/images/astrology-services/02-marriage-kundli-matching.png",
    className: "red",
  },
  {
    number: "03",
    title: "करियर एवं व्यवसाय",
    subtitle: "Career & Business",
    image: "/images/astrology-services/03-career-business.png",
    className: "blue",
  },
  {
    number: "04",
    title: "धन एवं वित्त",
    subtitle: "Wealth & Finance",
    image: "/images/astrology-services/04-wealth-finance.png",
    className: "green",
  },
  {
    number: "05",
    title: "ग्रह दोष एवं उपाय",
    subtitle: "Planetary Remedies",
    image: "/images/astrology-services/05-planetary-remedies.png",
    className: "orange",
  },
  {
    number: "06",
    title: "दशा एवं गोचर विश्लेषण",
    subtitle: "Dasha & Transit Analysis",
    image: "/images/astrology-services/06-dasha-transit-analysis.png",
    className: "purple",
  },
  // {
  //   number: "07",
  //   title: "प्रश्न कुंडली",
  //   subtitle: "Prashna Kundli",
  //   image: "/images/astrology-services/07-prashna-kundli.png",
  //   className: "navy",
  // },
  {
    number: "08",
    title: "रत्न परामर्श",
    subtitle: "Gemstone Consultation",
    category: "Teal",
    image: "/images/astrology-services/08-gemstone-consultation.png",
    className: "teal",
  },
  {
    number: "09",
    title: "स्वास्थ्य परामर्श",
    subtitle: "Health Consultation",
    category: "Pink",
    image: "/images/astrology-services/09-health-consultation.png",
    className: "pink",
  },
];

function AstrologyServices() {

  const whatsappLink = (service) => {
    const message = `Namaste, mujhe ${service.title} (${service.subtitle}) ke baare mein jaankari chahiye. Main is service ke liye consultation lena chahta hoon.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="astro-services-section" id="astrology-services">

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
          09 EXPERT SERVICES
        </div>

      </div>

      {/* SERVICES GRID */}
      <div className="astro-services-grid">

        {services.map((service) => (

          <a
            href={whatsappLink(service)}
            target="_blank"
            rel="noopener noreferrer"
            className={`astro-service-card ${service.className}`}
            key={service.number}
            aria-label={`Enquire about ${service.subtitle} on WhatsApp`}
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

          </a>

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
