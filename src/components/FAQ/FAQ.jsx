
import { useState } from "react";
import "./FAQ.css";

const faqItems = [
  {
    question: "क्या कुंडली सही होती है?",
    answer:
      "जन्म कुंडली वैदिक ज्योतिष के सिद्धांतों पर आधारित होती है। यह ग्रहों की स्थिति और पारंपरिक ज्योतिषीय मान्यताओं के अनुसार जीवन के विभिन्न पहलुओं को समझने में सहायता करती है।",
  },
  {
    question: "कुंडली विश्लेषण में कितना समय लगता है?",
    answer:
      "कुंडली का विस्तृत विश्लेषण सामान्यतः 15 से 30 मिनट में किया जाता है। जटिल प्रश्नों या विस्तृत परामर्श के लिए थोड़ा अधिक समय लग सकता है।",
  },
  {
    question: "क्या जन्म समय जरूरी है?",
    answer:
      "सटीक जन्म समय कुंडली विश्लेषण के लिए महत्वपूर्ण होता है। इससे लग्न, भाव और ग्रहों की स्थिति का अधिक सटीक आकलन करने में सहायता मिलती है।",
  },
  {
    question: "ऑनलाइन कुंडली Consultation कैसे होती है?",
    answer:
      "आप WhatsApp के माध्यम से अपनी जन्म तिथि, जन्म समय और जन्म स्थान साझा कर सकते हैं। इसके बाद निर्धारित पैकेज के अनुसार ऑनलाइन परामर्श दिया जाता है।",
  },
  {
    question: "क्या फल सभी के लिए समान हो सकते हैं?",
    answer:
      "नहीं। प्रत्येक व्यक्ति की जन्म कुंडली अलग होती है। इसलिए ज्योतिषीय व्याख्या भी व्यक्ति की जन्म जानकारी और ग्रहों की स्थिति के अनुसार अलग-अलग होती है।",
  },
  {
    question: "क्या सवालों का चयन कुंडली के आधार पर किया जाता है?",
    answer:
      "आप अपनी आवश्यकताओं और जीवन से जुड़े प्रश्नों के अनुसार विषय चुन सकते हैं। कुंडली के आधार पर संबंधित ज्योतिषीय पहलुओं का विश्लेषण किया जाता है।",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="faq-layout">

          {/* LEFT CELESTIAL ARTWORK */}
          <div className="faq-visual">
            <img
              src="public\images\astro-mitra-faq-celestial-panel.png"
              alt="Astro Mitra golden zodiac wheel with Om symbol"
              className="faq-visual-image"
            />
          </div>

          {/* RIGHT FAQ CONTENT */}
          <div className="faq-content">

            {/* HEADING */}
            <div className="faq-heading">
              <div className="faq-brand">
                <span />
                ASTRO MITRA
                <span />
              </div>

              <h2>FAQ</h2>

              <p>अक्सर पूछे जाने वाले सवाल</p>

              <div className="faq-heading-divider">
                <span />
                <span className="faq-lotus">❀</span>
                <span />
              </div>
            </div>

            {/* QUESTIONS */}
            <div className="faq-list">
              {faqItems.map((item, index) => {
                const isOpen = activeIndex === index;

                return (
                  <article
                    className={`faq-item ${isOpen ? "active" : ""}`}
                    key={index}
                  >
                    <button
                      className="faq-question"
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span className="faq-question-icon">?</span>

                      <span className="faq-question-text">
                        {item.question}
                      </span>

                      <span
                        className="faq-toggle"
                        aria-hidden="true"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className="faq-answer-wrapper"
                      id={`faq-answer-${index}`}
                      aria-hidden={!isOpen}
                    >
                      <div className="faq-answer-inner">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
