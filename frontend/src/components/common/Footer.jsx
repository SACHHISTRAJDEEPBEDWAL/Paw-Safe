// ========================================
// FOOTER COMPONENT
// ========================================
import { Link } from 'react-router-dom';
import { PawPrint, Heart, Mail, Phone, MapPin, Globe, MessageCircle, Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-dark)] text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl mb-4">
              <PawPrint className="w-7 h-7 text-[var(--accent)]" strokeWidth={2.5} />
              <span className="font-['Playfair_Display']">PawSafe</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 mb-6">
              Connecting hearts with paws. Every animal deserves a loving home and every rescue makes a difference.
            </p>
            <div className="flex gap-3">
              {[Globe, MessageCircle, Camera].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--primary)] transition-all duration-300 hover:scale-110">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5 font-['Playfair_Display']">Quick Links</h4>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/pets', 'Adopt a Pet'], ['/rescue', 'Rescue'], ['/lost-found', 'Lost & Found'], ['/donate', 'Donate']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-sm hover:text-[var(--accent)] transition-colors duration-200 hover:pl-1">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5 font-['Playfair_Display']">Resources</h4>
            <ul className="space-y-3">
              {[
                { title: 'Pet Care Tips', path: 'pet-care-tips' },
                { title: 'Volunteer Guide', path: 'volunteer-guide' },
                { title: 'Adoption Process', path: 'adoption-process' },
                { title: 'Emergency Help', path: 'emergency-help' },
                { title: 'Success Stories', path: 'success-stories' }
              ].map(item => (
                <li key={item.path}>
                  <Link to={`/resources/${item.path}`} className="text-sm hover:text-[var(--accent)] transition-colors duration-200 hover:pl-1">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-base mb-5 font-['Playfair_Display']">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                <span className="text-sm">CHRIST University, Lavasa Campus, Maharashtra</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="text-sm">+91-9876543210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                <span className="text-sm">help@pawsafe.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © 2026 PawSafe Rescue. Made with <Heart className="w-3 h-3 inline text-[var(--secondary)] fill-[var(--secondary)]" /> by Ricky Bedwal
          </p>
          <p className="text-xs text-gray-500">
            BCA Web Development • CHRIST University, Lavasa
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
