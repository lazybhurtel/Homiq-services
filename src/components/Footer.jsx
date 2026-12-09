import { Link } from 'react-router-dom';
import Logo from './Logo';
import { site, nav } from '../data/site';
import { trades } from '../data/services';

export default function Footer() {
  const { phone, email, address, hours } = site.contact;
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="footer-tag">{site.tagline}.</p>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            <li><Link to="/services#plumbing">{trades.plumbing.name}</Link></li>
            <li><Link to="/services#electrical">{trades.electrical.name}</Link></li>
            <li><Link to="/request">Request a service</Link></li>
          </ul>
        </div>
        <div>
          <h2>Homiq</h2>
          <ul>
            {nav.filter((n) => n.to !== '/services').map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Get in touch</h2>
          <ul>
            {phone && <li><a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>}
            {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
            {address && <li>{address}</li>}
            {hours && <li>{hours}</li>}
            <li><Link to="/contact">Contact form</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="footer-base">© {new Date().getFullYear()} Homiq. All rights reserved.</p>
      </div>
    </footer>
  );
}
