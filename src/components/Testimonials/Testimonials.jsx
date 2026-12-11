
import "./Testimonials.css";

const testimonials = [
  {
    name: "Ashish Solanki",
    image: "/images/testimonials/Warm Studio Portrait of a Smiling Man-1.png",
    review: "यहाँ ग्राहक का वास्तविक अनुभव और प्रतिक्रिया दिखाई जाएगी।",
  },
  {
    name: "Anshit Sharma",
    image: "/images/testimonials/Warm Portrait of a Smiling Young Man-2.png",
    review: "यहाँ ज्योतिषीय परामर्श से जुड़ा ग्राहक का अनुभव जोड़ें।",
  },
  {
    name: "Reena Meheta",
    image: "/images/testimonials/Smiling in Purple Traditional Elegance-3.png",
    review: "यहाँ ग्राहक की प्रतिक्रिया और उनके अनुभव का विवरण जोड़ें।",
  },
  {
    name: "Neha Verma",
    image: "/images/testimonials/Warm Portrait in Burgundy Embroidery-4.png",
    review: "यहाँ Astro Mitra की सेवा के बारे में वास्तविक प्रतिक्रिया जोड़ें।",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">

        {/* Section Heading */}
        <div className="testimonials-heading">
          <span>ASTRO MITRA</span>

          <h2>हमारे ग्राहकों के अनुभव</h2>

          <p>
            हमारे ग्राहकों के अनुभव और उनकी प्रतिक्रियाएं
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>

              {/* Stars */}
              <div className="testimonial-stars">
                ★ ★ ★ ★ ★
              </div>

              {/* Review */}
              <div className="testimonial-quote">
                “{item.review}”
              </div>

              {/* Customer Details */}
              <div className="testimonial-author">

                <div className="author-avatar">
                  <img
                    src={item.image}
                    alt={`${item.name} portrait`}
                    loading="lazy"
                  />
                </div>

                <div className="author-details">
                  <h3>{item.name}</h3>
                  <p>Astro Mitra Customer</p>
                </div>

                <span className="testimonial-verified">
                  ✦
                </span>

              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
