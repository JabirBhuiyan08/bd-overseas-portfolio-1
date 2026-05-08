import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const serviceLinks = [
  { path: '/services/visa-processing', key: 'visa' },
  { path: '/services/work-permit', key: 'workPermit' },
  { path: '/services/student-visa', key: 'studentVisa' },
  { path: '/services/tourism-visa', key: 'tourismVisa' },
  { path: '/services/immigration-consulting', key: 'immigration' },
  { path: '/services/document-attestation', key: 'documentAttestation' },
  { path: '/services/air-ticket', key: 'airTicket' },
  { path: '/services/medical-test', key: 'medicalTest' },
  { path: '/services/manpower', key: 'manpower' },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location]);

  const langs = [
    { code: 'en', label: 'EN', full: 'English' },
    { code: 'bn', label: 'বাং', full: 'বাংলা' },
    { code: 'ar', label: 'عر', full: 'العربية' },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-blue-900 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Phone size={13} />
            <span>+880 1234-567890 | info@globevisa.com</span>
          </div>
          <div className="flex items-center gap-1">
            {langs.map(l => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-all ${
                  lang === l.code
                    ? 'bg-amber-500 text-white'
                    : 'text-blue-200 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-blue-100'
          : 'bg-white shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-blue-300 transition-shadow">
                <Globe className="text-amber-400" size={22} />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-blue-900 block leading-tight">GlobeVisa</span>
                <span className="text-xs text-amber-600 font-medium block leading-tight">Overseas</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              <NavLink to="/" className={({isActive}) => `nav-link px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive ? 'text-blue-700' : 'text-gray-700 hover:text-blue-700'}`}>
                {t.nav.home}
              </NavLink>

              {/* Services Dropdown */}
              <div className="relative group">
                <button className="nav-link px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-700 rounded-lg transition-colors flex items-center gap-1">
                  {t.nav.services}
                  <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                </button>
                <div className="dropdown-menu absolute top-full mt-1 w-64 bg-white rounded-xl shadow-2xl border border-blue-50 py-2 z-50">
                  {serviceLinks.map((s) => (
                    <Link
                      key={s.path}
                      to={s.path}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      {t.services[s.key]}
                    </Link>
                  ))}
                </div>
              </div>

              <NavLink to="/about" className={({isActive}) => `nav-link px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive ? 'text-blue-700' : 'text-gray-700 hover:text-blue-700'}`}>
                {t.nav.about}
              </NavLink>
              <NavLink to="/contact" className={({isActive}) => `nav-link px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive ? 'text-blue-700' : 'text-gray-700 hover:text-blue-700'}`}>
                {t.nav.contact}
              </NavLink>

              <Link to="/contact" className="ml-3 bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-md hover:shadow-blue-300 transition-all duration-200 whitespace-nowrap">
                {t.nav.getQuote}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-blue-100 shadow-lg max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-3 space-y-1">
              <NavLink to="/" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium">
                {t.nav.home}
              </NavLink>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium flex justify-between items-center"
              >
                {t.nav.services}
                <ChevronDown size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="pl-4 space-y-1">
                  {serviceLinks.map((s) => (
                    <Link key={s.path} to={s.path} className="block px-3 py-1.5 text-sm text-gray-600 hover:text-blue-700 rounded-lg hover:bg-blue-50">
                      {t.services[s.key]}
                    </Link>
                  ))}
                </div>
              )}
              <NavLink to="/about" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium">
                {t.nav.about}
              </NavLink>
              <NavLink to="/contact" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium">
                {t.nav.contact}
              </NavLink>
              <NavLink to="/terms" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium">
                {t.nav.terms}
              </NavLink>
              <NavLink to="/policy" className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 font-medium">
                {t.nav.policy}
              </NavLink>
              <Link to="/contact" className="block mt-2 bg-gradient-to-r from-blue-700 to-blue-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full text-center shadow">
                {t.nav.getQuote}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
