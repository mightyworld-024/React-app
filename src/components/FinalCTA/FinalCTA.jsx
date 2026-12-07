
import { ArrowRight } from 'lucide-react';
import './FinalCTA.css';

function FinalCTA() {

  const WHATSAPP_NUMBER = '918053017614';

  const message = 'Namaste, main Astro Mitra par apni personal astrology consultation book karna chahta hoon. Kripya mujhe details batayein.';

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <section className="final-cta-section" id="final-cta">

      <div className="final-cta-overlay"></div>

      <div className="final-cta-content">

        <a
          href={whatsappLink}
          className="final-cta-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          अपनी परामर्श बुक करें
          <ArrowRight size={17} />
        </a>

      </div>

    </section>
  );
}

export default FinalCTA;
