
import "./ConsultationPackages.css";

const WHATSAPP_NUMBER = "918053017614";

const packages = [
  {
    id: 1,
    name: "Basic Kundli",
    price: "251",
    theme: "basic",
    image: "/Golden Zodiac Celestial Frame-1.png",
    features: [
      "जन्म कुंडली विश्लेषण",
      "लग्न",
      "राशि",
      "नक्षत्र",
      "ग्रह स्थिति",
    ],
  },
  {
    id: 2,
    name: "Detailed Kundli",
    price: "501",
    theme: "detailed",
    image: "/Golden Zodiac Wheel in Cosmic Space-2.png",
    features: [
      "जन्म कुंडली विश्लेषण",
      "लग्न",
      "राशि",
      "नक्षत्र",
      "दशा एवं गोचर",
      "योग विश्लेषण",
    ],
  },
  {
    id: 3,
    name: "Premium Consultation",
    price: "1100",
    theme: "premium",
    image: "/Ornate Golden Zodiac Nebula Wheel-3.png",
    features: [
      "जन्म कुंडली विश्लेषण",
      "लग्न",
      "राशि",
      "नक्षत्र",
      "दशा एवं गोचर",
      "उपाय एवं विस्तृत मार्गदर्शन",
    ],
  },
];

function ConsultationPackages() {
  const handleBooking = (pkg) => {
    const message = `Hello Astro Mitra! I want to book the ${pkg.name} package for ₹${pkg.price}. Please share the booking details.`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="consultation-section">
      <div className="consultation-container">

        {/* Section Heading */}
        <div className="consultation-heading">
          <span className="consultation-eyebrow">
            ASTRO MITRA
          </span>

          <h2>हमारे परामर्श पैकेज</h2>

          <p>
            अपनी आवश्यकताओं के अनुसार सही विकल्प चुनें
          </p>
        </div>

        {/* Package Cards */}
        <div className="consultation-grid">
          {packages.map((pkg) => (
            <article
              className={`consultation-card ${pkg.theme}-card`}
              key={pkg.id}
              style={{
                "--card-image": `url("${pkg.image}")`,
              }}
            >
              <div className="card-content">

                <h3 className="card-title">
                  {pkg.name}
                </h3>

                {/* Package Price */}
                <div className="card-price">
                  ₹{pkg.price}
                </div>

                <ul className="card-features">
                  {pkg.features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-check">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className="book-now-btn"
                  onClick={() => handleBooking(pkg)}
                  type="button"
                >
                  <span>Book Now</span>
                  <span className="button-arrow">→</span>
                </button>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ConsultationPackages;
