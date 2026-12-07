
import {
  BriefcaseBusiness,
  Heart,
  Wallet,
  HeartPulse,
  GraduationCap,
  Users,
  Building2,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

import './AstrologyBenefits.css';

// WhatsApp Business Number
const WHATSAPP_NUMBER = '918053017614';

const benefits = [
  {
    icon: BriefcaseBusiness,
    title: 'करियर',
    description: 'करियर की दिशा, नौकरी और भविष्य के अवसरों का ज्योतिषीय विश्लेषण।',
    image: '/images/astrology-benefits/career.png',
    color: 'blue'
  },
  {
    icon: Heart,
    title: 'विवाह एवं प्रेम',
    description: 'विवाह योग, रिश्तों की अनुकूलता और वैवाहिक जीवन का मार्गदर्शन।',
    image: '/images/astrology-benefits/marriage.png',
    color: 'rose'
  },
  {
    icon: Wallet,
    title: 'धन एवं समृद्धि',
    description: 'धन, आर्थिक स्थिति और समृद्धि से जुड़े योगों का विश्लेषण।',
    image: '/images/astrology-benefits/wealth.png',
    color: 'gold'
  },
  {
    icon: HeartPulse,
    title: 'स्वास्थ्य',
    description: 'स्वास्थ्य से जुड़े ज्योतिषीय संकेतों और सावधानियों पर मार्गदर्शन।',
    image: '/images/astrology-benefits/health.png',
    color: 'purple'
  },
  {
    icon: GraduationCap,
    title: 'शिक्षा',
    description: 'शिक्षा, प्रतियोगी परीक्षाओं और अध्ययन के अवसरों का विश्लेषण।',
    image: '/images/astrology-benefits/education.png',
    color: 'cyan'
  },
  {
    icon: Users,
    title: 'परिवार एवं संबंध',
    description: 'पारिवारिक जीवन, आपसी संबंधों और सामंजस्य पर मार्गदर्शन।',
    image: '/images/astrology-benefits/family.png',
    color: 'violet'
  },
  {
    icon: Building2,
    title: 'व्यवसाय',
    description: 'व्यापार विस्तार, नए अवसर और महत्वपूर्ण निर्णयों का विश्लेषण।',
    image: '/images/astrology-benefits/business.png',
    color: 'blue'
  },
  {
    icon: Sparkles,
    title: 'आध्यात्मिक मार्गदर्शन',
    description: 'आध्यात्मिक विकास, ग्रहों के प्रभाव और जीवन के उद्देश्य पर मार्गदर्शन।',
    image: '/images/astrology-benefits/spiritual.png',
    color: 'pink'
  }
];

function AstrologyBenefits() {
  const whatsappLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <section className="life-guidance-section" id="life-guidance">

      <div className="life-guidance-container">

        {/* SECTION HEADER */}

        <div className="life-section-header">

          <span className="life-eyebrow">
            ✦ ASTRO MITRA
          </span>

          <h2>
            जीवन के हर पहलू का
            <span> ज्योतिषीय मार्गदर्शन</span>
          </h2>

          <p className="life-description">
            जीवन के महत्वपूर्ण निर्णयों में पाएं व्यक्तिगत ज्योतिषीय
            विश्लेषण और सही दिशा का मार्गदर्शन।
          </p>

          <div className="life-gold-divider">
            <span />
            <i>✦</i>
            <span />
          </div>

        </div>

        {/* BENEFITS GRID */}

        <div className="life-benefits-grid">

          {benefits.map((item, index) => {
            const Icon = item.icon;

            const message =
              `Namaste, mujhe ${item.title} ke sambandh mein jyotishiya paramarsh lena hai.`;

            return (
              <article
                className={`life-benefit-card ${item.color}`}
                key={item.title}
              >

                <span className="life-card-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* ILLUSTRATION */}

                <div className="life-benefit-art">

                  <div className="life-art-orbit orbit-one" />
                  <div className="life-art-orbit orbit-two" />

                  <div className="life-art-glow" />

                  <img
                    src={item.image}
                    alt={`${item.title} astrology illustration`}
                    className="life-benefit-image"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />

                  <div className="life-benefit-icon">
                    <Icon size={38} strokeWidth={1.3} />
                  </div>

                </div>

                {/* CONTENT */}

                <div className="life-benefit-content">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <a
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="life-benefit-link"
                  >
                    और जानें
                    <ArrowUpRight size={13} />
                  </a>

                </div>

              </article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}

        <div className="life-guidance-bottom">

          <div className="life-bottom-content">

            <span>✦ PERSONAL ASTROLOGY CONSULTATION</span>

            <h3>
              आपके जीवन के लिए सही दिशा, सही मार्गदर्शन।
            </h3>

            <p>
              आपकी कुंडली और आवश्यकताओं के अनुसार व्यक्तिगत परामर्श।
            </p>

          </div>

          <a
            href={whatsappLink(
              'Namaste, mujhe vyaktigat paramarsh lena hai.'
            )}
            className="life-guidance-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            व्यक्तिगत परामर्श प्राप्त करें
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </section>
  );
}

export default AstrologyBenefits;
