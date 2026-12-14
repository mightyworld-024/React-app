
import { useEffect } from "react";
import { ArrowUpRight, Sparkles, Star } from "lucide-react";
import "./ServicesPage.css";

const WHATSAPP_NUMBER = "918053017614";

const services = [
  {
    id: "kundli-analysis",
    number: "01",
    title: "जन्म कुंडली विश्लेषण",
    subtitle: "Birth Kundli Analysis",
    category: "PERSONAL ASTROLOGY",
    image: "/images/astrology-services/01-kundli-analysis.png",
    description:
      "आपकी जन्म कुंडली आपके व्यक्तित्व, जीवन की संभावनाओं और महत्वपूर्ण जीवन क्षेत्रों को समझने का एक माध्यम है। जन्म विवरण के आधार पर आपकी कुंडली का विस्तृत ज्योतिषीय विश्लेषण किया जाता है।",
    points: [
      "जन्म कुंडली एवं लग्न का विश्लेषण",
      "ग्रहों और भावों की स्थिति का अध्ययन",
      "जीवन के महत्वपूर्ण क्षेत्रों पर मार्गदर्शन",
      "महादशा एवं अंतर्दशा की जानकारी",
    ],
  },
  {
    id: "marriage-matching",
    number: "02",
    title: "विवाह एवं कुंडली मिलान",
    subtitle: "Marriage & Kundli Matching",
    category: "RELATIONSHIP ASTROLOGY",
    image: "/images/astrology-services/02-marriage-kundli-matching.png",
    description:
      "विवाह से पहले दो व्यक्तियों की जन्म कुंडलियों का ज्योतिषीय मिलान करके पारंपरिक गुण मिलान और ग्रहों की स्थिति को समझने में सहायता प्राप्त करें।",
    points: [
      "अष्टकूट गुण मिलान",
      "मंगल दोष का विश्लेषण",
      "ग्रहों की अनुकूलता का अध्ययन",
      "वैवाहिक जीवन के लिए ज्योतिषीय मार्गदर्शन",
    ],
  },
  {
    id: "career-business",
    number: "03",
    title: "करियर एवं व्यवसाय",
    subtitle: "Career & Business",
    category: "PROFESSIONAL ASTROLOGY",
    image: "/images/astrology-services/03-career-business.png",
    description:
      "करियर और व्यवसाय से जुड़े महत्वपूर्ण निर्णयों को समझने के लिए अपनी जन्म कुंडली में ग्रहों और संबंधित भावों का ज्योतिषीय अध्ययन करवाएं।",
    points: [
      "करियर से जुड़े भावों का विश्लेषण",
      "व्यवसाय और नौकरी से संबंधित मार्गदर्शन",
      "करियर परिवर्तन के ज्योतिषीय संकेत",
      "उपयुक्त समय और दशा का अध्ययन",
    ],
  },
  {
    id: "wealth-finance",
    number: "04",
    title: "धन एवं वित्त",
    subtitle: "Wealth & Finance",
    category: "FINANCIAL ASTROLOGY",
    image: "/images/astrology-services/04-wealth-finance.png",
    description:
      "धन, बचत, संपत्ति और आर्थिक जीवन से जुड़े ज्योतिषीय संकेतों को समझने के लिए आपकी कुंडली के संबंधित भावों और ग्रहों का विश्लेषण किया जाता है।",
    points: [
      "धन भाव एवं लाभ भाव का अध्ययन",
      "आर्थिक संभावनाओं का ज्योतिषीय विश्लेषण",
      "संपत्ति से जुड़े योगों का अध्ययन",
      "धन संबंधी दशा और गोचर का विश्लेषण",
    ],
  },
  {
    id: "planetary-remedies",
    number: "05",
    title: "ग्रह दोष एवं उपाय",
    subtitle: "Planetary Remedies",
    category: "PLANETARY GUIDANCE",
    image: "/images/astrology-services/05-planetary-remedies.png",
    description:
      "जन्म कुंडली में ग्रहों की स्थिति और पारंपरिक ज्योतिषीय दोषों का अध्ययन करके संबंधित ज्योतिषीय उपायों के बारे में मार्गदर्शन प्राप्त करें।",
    points: [
      "ग्रहों की स्थिति का विश्लेषण",
      "मंगल, शनि एवं राहु-केतु संबंधी अध्ययन",
      "पारंपरिक ज्योतिषीय उपाय",
      "मंत्र, दान एवं पूजा संबंधी सुझाव",
    ],
  },
  {
    id: "dasha-transit",
    number: "06",
    title: "दशा एवं गोचर विश्लेषण",
    subtitle: "Dasha & Transit Analysis",
    category: "PREDICTIVE ASTROLOGY",
    image: "/images/astrology-services/06-dasha-transit-analysis.png",
    description:
      "वर्तमान ग्रह गोचर और आपकी चल रही महादशा एवं अंतर्दशा का अध्ययन करके जीवन के विभिन्न क्षेत्रों में उनके पारंपरिक ज्योतिषीय प्रभावों को समझें।",
    points: [
      "महादशा एवं अंतर्दशा का विश्लेषण",
      "वर्तमान ग्रह गोचर का अध्ययन",
      "ग्रहों के परिवर्तन का ज्योतिषीय विश्लेषण",
      "आने वाले समय के लिए मार्गदर्शन",
    ],
  },
  {
    id: "gemstone-consultation",
    number: "08",
    title: "रत्न परामर्श",
    subtitle: "Gemstone Consultation",
    category: "GEMSTONE GUIDANCE",
    image: "/images/astrology-services/08-gemstone-consultation.png",
    description:
      "रत्न धारण करने से पहले अपनी जन्म कुंडली और ग्रहों की स्थिति का पारंपरिक ज्योतिषीय अध्ययन करवाएं तथा उपयुक्त रत्नों के बारे में जानकारी प्राप्त करें।",
    points: [
      "जन्म कुंडली का रत्न संबंधी विश्लेषण",
      "ग्रहों के अनुसार रत्नों की जानकारी",
      "रत्न का चयन एवं धारण विधि",
      "रत्न से जुड़े पारंपरिक सुझाव",
    ],
  },
  {
    id: "health-consultation",
    number: "09",
    title: "स्वास्थ्य परामर्श",
    subtitle: "Health Consultation",
    category: "HEALTH ASTROLOGY",
    image: "/images/astrology-services/09-health-consultation.png",
    description:
      "जन्म कुंडली में स्वास्थ्य से संबंधित भावों और ग्रहों का पारंपरिक ज्योतिषीय अध्ययन करके सामान्य ज्योतिषीय मार्गदर्शन प्राप्त करें।",
    points: [
      "छठे, आठवें एवं बारहवें भाव का अध्ययन",
      "स्वास्थ्य से संबंधित ग्रहों का विश्लेषण",
      "ग्रह दशा एवं गोचर का अध्ययन",
      "पारंपरिक ज्योतिषीय मार्गदर्शन",
    ],
  },
];

function ServicesPage() {
  useEffect(() => {
    if (!window.location.hash) return;

    const timer = setTimeout(() => {
      const element = document.getElementById(
        window.location.hash.substring(1)
      );

      element?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 250);

    return () => clearTimeout(timer);
  }, []);

  const whatsappLink = (service) => {
    const message = `Namaste Astro Mitra, mujhe ${service.title} (${service.subtitle}) ke baare mein consultation chahiye. Kripya mujhe details batayein.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <main className="services-page">

      {/* HERO */}
      <section className="services-hero">
        <div className="services-hero-stars">
          <Sparkles />
        </div>

        <span className="services-eyebrow">
          <Star size={13} />
          GUIDANCE BEYOND THE STARS
        </span>

        <h1>
          Our Astrology
          <span>Services</span>
        </h1>

        <p className="services-hero-hindi">
          जीवन के हर महत्वपूर्ण मोड़ पर ज्योतिषीय मार्गदर्शन
        </p>

        <p className="services-hero-description">
          Explore our astrology consultations and discover
          personalized guidance for different aspects of life.
        </p>

        <div className="services-hero-divider">
          <span />
          <Sparkles size={19} />
          <span />
        </div>

        <span className="services-total">
          08 EXPERT SERVICES
        </span>
      </section>

      {/* ALL SERVICE SECTIONS */}
      <div className="services-details-container">

        {services.map((service, index) => (
          <section
            className={`service-detail-section ${
              index % 2 !== 0 ? "reverse" : ""
            }`}
            id={service.id}
            key={service.id}
          >

            {/* IMAGE */}
            <div className="service-detail-image">
              <img
                src={service.image}
                alt={service.subtitle}
                loading={index < 2 ? "eager" : "lazy"}
              />

              <span className="service-detail-image-number">
                {service.number}
              </span>

              <div className="service-image-caption">
                <span>ASTRO MITRA</span>
                <p>{service.subtitle}</p>
              </div>
            </div>

            {/* CONTENT */}
            <div className="service-detail-content">

              <span className="service-detail-category">
                {service.category}
              </span>

              <span className="service-detail-number">
                SERVICE {service.number} / 08
              </span>

              <h2>{service.title}</h2>

              <h3>{service.subtitle}</h3>

              <div className="service-detail-divider">
                <span />
                <Sparkles size={16} />
                <span />
              </div>

              <p className="service-detail-description">
                {service.description}
              </p>

              <div className="service-detail-points">
                <h4>इस परामर्श में शामिल हैं</h4>

                <ul>
                  {service.points.map((point, pointIndex) => (
                    <li key={pointIndex}>
                      <Sparkles size={14} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={whatsappLink(service)}
                target="_blank"
                rel="noopener noreferrer"
                className="service-connect-button"
              >
                Connect with Astro Mitra
                <ArrowUpRight size={19} />
              </a>

            </div>

          </section>
        ))}

      </div>

      {/* BOTTOM CTA */}
      <section className="services-bottom-cta">
        <Sparkles size={24} />

        <span>YOUR JOURNEY. YOUR STARS. YOUR DESTINY.</span>

        <h2>
          Let the Stars Guide Your Journey
        </h2>

        <p>
          Begin your consultation with Astro Mitra and explore
          personalized astrological guidance.
        </p>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            "Namaste Astro Mitra, mujhe astrology consultation ke baare mein jaankari chahiye."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="service-connect-button"
        >
          Connect with Astro Mitra
          <ArrowUpRight size={19} />
        </a>
      </section>

    </main>
  );
}

export default ServicesPage;
