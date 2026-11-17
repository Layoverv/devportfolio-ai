import SectionTitle from '../../../components/Common/SectionTitle.jsx';
import SocialLinks from '../../../components/Common/SocialLinks.jsx';

/** Redes sociales (mínimo dos). Los enlaces se configuran en profile.js. */
export default function SocialMedia() {
  return (
    <section className="section" id="redes">
      <div className="container">
        <SectionTitle
          eyebrow="redes sociales"
          title="Encuéntrame en línea"
          subtitle="Sígueme o revisa mi trabajo en estas plataformas."
        />
        <div className="social-media">
          <SocialLinks showLabels />
        </div>
      </div>
    </section>
  );
}
