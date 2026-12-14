
import './About.css';

const astrologerHighlights = [
  'वैदिक ज्योतिष मार्गदर्शन',
  'व्यक्तिगत कुंडली विश्लेषण',
  'करियर एवं विवाह परामर्श',
  'ग्रह दोष एवं ज्योतिषीय उपाय'
];

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-content">

        <span className="about-eyebrow">
          ASTRO MITRA
        </span>

        <h2>
          हमारे बारे में
        </h2>

        <p className="about-description">
          ज्योतिषाचार्य संजय मित्रा

         ज्योतिषाचार्य संजय मित्रा वैदिक ज्योतिष के क्षेत्र में 20 वर्षों से अधिक का अनुभव रखते हैं। ज्योतिष के गहन अध्ययन और व्यावहारिक अनुभव के माध्यम से वे जन्मकुंडली, ग्रहों की स्थिति, दशा एवं गोचर का विश्लेषण कर जीवन के विभिन्न पहलुओं को समझने में मार्गदर्शन प्रदान करते हैं।

         कंप्यूटर में मास्टर डिग्री प्राप्त संजय मित्रा आधुनिक शिक्षा और पारंपरिक वैदिक ज्योतिष के समन्वय में विश्वास रखते हैं। Astro Mitra के माध्यम से उनका उद्देश्य प्रामाणिक ज्योतिषीय ज्ञान को सरल भाषा में लोगों तक पहुँचाना और उन्हें जीवन के महत्वपूर्ण निर्णयों में उचित मार्गदर्शन देना है।
        </p>

        <div className="about-highlights">
          {astrologerHighlights.map((item) => (
            <div className="about-highlight" key={item}>
              <span className="about-check">✦</span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <a
  href="https://wa.me/919315617614?text=Namaste%2C%20mujhe%20jyotish%20paramarsh%20lena%20hai."
  className="about-btn"
  target="_blank"
  rel="noopener noreferrer"
>
  हमसे परामर्श करें
  <span> → </span>
</a>

      </div>

    </section>
  );
}

export default About;
