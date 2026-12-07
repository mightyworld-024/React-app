
import './Hero.css';

function Hero() {
  const whatsappNumber = '918053017614';

  return (
    <section className="hero-section" id="home">

      {/* Hero Background Image */}
      <div className="hero-image">
        <img
          src="/images/hero-astrologer.png"
          alt="Astro Mitra Vedic Astrologer"
          className="hero-astrologer-img"
        />
      </div>

      {/* Hero Content */}
      <div className="hero-content">

        <div className="hero-text">

          <h1>
            अपनी कुंडली को समझें,
            <span>अपने जीवन की दिशा जानें</span>
          </h1>

          <p>
            वैदिक ज्योतिष के आधार पर कुंडली विश्लेषण, करियर,
            विवाह, स्वास्थ्य और जीवन के महत्वपूर्ण प्रश्नों
            का सटीक मार्गदर्शन।
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons">

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                'Hi, I want to book a Kundli consultation.'
              )}`}
              className="hero-btn primary-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Kundli Consultation
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                'Hi, I want to know more about your astrology services.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn whatsapp-btn"
            >
              <span>◉</span> WhatsApp पर बात करें
            </a>

          </div>

          {/* Trust Indicators */}
          <div className="hero-trust">

            <div className="trust-item">
              <span>♙</span>
              Personal Consultation
            </div>

            <div className="trust-item">
              <span>♙</span>
              Confidential
            </div>

            <div className="trust-item">
              <span>☸</span>
              Vedic Astrology
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
