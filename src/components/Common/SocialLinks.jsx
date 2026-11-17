import { profile } from '../../data/profile.js';
import './Common.css';

/** Lista de redes sociales. size: 'normal' | 'small' */
export default function SocialLinks({ size = 'normal', showLabels = false }) {
  return (
    <ul className={`social social--${size}`}>
      {profile.socialLinks.map((social) => (
        <li key={social.name}>
          <a
            href={social.url}
            target={social.url.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            aria-label={social.name}
            title={social.name}
            className="social__link"
          >
            <img src={social.icon} alt="" />
            {showLabels && <span>{social.name}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
