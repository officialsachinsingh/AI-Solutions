import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: '1px solid #1A1A1A' }} className="bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-block mb-5">
              <Logo size={36} showText={true} />
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Empowering businesses with cutting-edge AI solutions. From automation to enterprise intelligence, we build what's next.
            </p>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-text-muted text-xs">
                <MapPin className="w-3.5 h-3.5 text-gold" />
                <span>Sunderland, United Kingdom</span>
              </div>
              <div className="flex items-center gap-2 text-text-muted text-xs">
                <Mail className="w-3.5 h-3.5 text-gold" />
                <span>hello@ai-solutions.co.uk</span>
              </div>
            </div>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-text-muted mb-4">Company</h4>
            <ul className="space-y-3">
              {[['About', '/about'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['Gallery', '/gallery']].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-text-secondary text-sm hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-text-muted mb-4">Resources</h4>
            <ul className="space-y-3">
              {[['Blog', '/blog'], ['Events', '/events'], ['Contact', '/contact']].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-text-secondary text-sm hover:text-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-text-muted mb-4">Stay Updated</h4>
            <p className="text-text-secondary text-sm mb-4">Get the latest AI insights and company news.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="input-field flex-1 text-xs py-2.5"
              />
              <button className="gold-btn px-4 py-2.5 text-xs shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="divider mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-text-muted text-xs">
          <span>© {year} AI-Solutions Ltd. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link to="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
