import { Link } from 'react-router-dom';
import { Globe, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center">
                <Globe className="text-white" size={22} />
              </div>
              <div>
                <span className="font-display font-bold text-xl block leading-tight">GlobeVisa</span>
                <span className="text-amber-400 text-xs font-medium">Overseas</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">{t.footer.tagline}</p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-slate-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors group">
                  <Icon size={15} className="text-slate-400 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: t.nav.home },
                { to: '/services', label: t.nav.services },
                { to: '/about', label: t.nav.about },
                { to: '/contact', label: t.nav.contact },
                { to: '/terms', label: t.nav.terms },
                { to: '/policy', label: t.nav.policy },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-amber-400 text-sm transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-amber-500 rounded-full"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t.footer.ourServices}</h3>
            <ul className="space-y-2">
              {[
                { to: '/services/visa-processing', label: t.services.visa },
                { to: '/services/work-permit', label: t.services.workPermit },
                { to: '/services/student-visa', label: t.services.studentVisa },
                { to: '/services/immigration-consulting', label: t.services.immigration },
                { to: '/services/air-ticket', label: t.services.airTicket },
                { to: '/services/manpower', label: t.services.manpower },
              ].map(s => (
                <li key={s.to}>
                  <Link to={s.to} className="text-slate-400 hover:text-amber-400 text-sm transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 bg-amber-500 rounded-full"></span>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t.footer.contactInfo}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">123 Motijheel C/A, Dhaka-1000, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-amber-400 flex-shrink-0" />
                <a href="tel:+8801234567890" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">+880 1234-567890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-amber-400 flex-shrink-0" />
                <a href="mailto:info@globevisa.com" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">info@globevisa.com</a>
              </li>
            </ul>
            {/* License badge */}
            <div className="mt-5 bg-slate-800/80 rounded-xl p-3 border border-slate-700">
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Licensed & Certified</p>
              <p className="text-xs text-amber-400 font-medium">BOESL Approved | Govt. Reg. No: 12345</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-slate-500 text-xs">© 2024 GlobeVisa Overseas. {t.footer.rights}</p>
          <p className="text-slate-600 text-xs">{t.footer.made}</p>
        </div>
      </div>
    </footer>
  );
}
