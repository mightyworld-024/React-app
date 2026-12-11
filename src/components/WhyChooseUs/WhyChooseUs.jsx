
import {
  Orbit,
  Compass,
  LockKeyhole,
  ShieldCheck,
  MonitorSmartphone,
  UserRoundCheck
} from "lucide-react";

import "./WhyChooseUs.css";

const reasons = [
  {
    icon: Orbit,
    title: "प्रामाणिक कुंडली विश्लेषण",
  },
  {
    icon: Compass,
    title: "सटीक ज्योतिषीय सलाह",
  },
  {
    icon: LockKeyhole,
    title: "गोपनीय परामर्श",
  },
  {
    icon: ShieldCheck,
    title: "सही समय में मार्गदर्शन",
  },
  {
    icon: MonitorSmartphone,
    title: "ऑनलाइन Consultation",
  },
  {
    icon: UserRoundCheck,
    title: "Practical Guidance",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-choose-section" id="why-choose">
      <div className="why-choose-container">

        {/* Section Heading */}
        <div className="why-choose-heading">
          <span className="heading-label">
            ASTRO MITRA
          </span>

          <h2>
            क्यों चुनें <span>Astro Mitra?</span>
          </h2>

          <p>
            आपके जीवन के महत्वपूर्ण निर्णयों के लिए
            विश्वसनीय ज्योतिषीय मार्गदर्शन।
          </p>
        </div>

        {/* Why Choose Us Cards */}
        <div className="why-choose-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <article
                className="why-card"
                key={reason.title}
                style={{
                  "--card-index": index,
                }}
              >
                {/* Number Badge */}
                <span className="why-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="why-card-icon">
                  <Icon
                    size={38}
                    strokeWidth={1.45}
                  />
                </div>

                {/* Title */}
                <h3>{reason.title}</h3>

                {/* Bottom Glow */}
                <span className="why-card-glow" />
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
