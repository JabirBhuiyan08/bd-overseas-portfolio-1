import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Star, Shield, Zap, Clock, DollarSign, Globe, Users, Award, TrendingUp, MapPin, Briefcase, GraduationCap, Plane, FileText, Stethoscope, Building2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useEffect, useRef } from 'react';

const stats = [
  { value: '15,000+', key: 'clients', icon: Users, color: 'text-blue-600' },
  { value: '50+', key: 'countries', icon: Globe, color: 'text-emerald-600' },
  { value: '18+', key: 'years', icon: Award, color: 'text-amber-600' },
  { value: '98%', key: 'success', icon: TrendingUp, color: 'text-purple-600' },
];

const serviceCards = [
  { icon: FileText, key: 'visa', path: '/services/visa-processing', color: 'bg-blue-50 text-blue-700', border: 'border-blue-100', img: 'https://images.unsplash.com/photo-1473492201326-7c01dd2e596b?w=400&h=200&fit=crop' },
  { icon: Briefcase, key: 'workPermit', path: '/services/work-permit', color: 'bg-emerald-50 text-emerald-700', border: 'border-emerald-100', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=200&fit=crop' },
  { icon: GraduationCap, key: 'studentVisa', path: '/services/student-visa', color: 'bg-purple-50 text-purple-700', border: 'border-purple-100', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop' },
  { icon: MapPin, key: 'tourismVisa', path: '/services/tourism-visa', color: 'bg-rose-50 text-rose-700', border: 'border-rose-100', img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=200&fit=crop' },
  { icon: Globe, key: 'immigration', path: '/services/immigration-consulting', color: 'bg-indigo-50 text-indigo-700', border: 'border-indigo-100', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop' },
  { icon: Plane, key: 'airTicket', path: '/services/air-ticket', color: 'bg-sky-50 text-sky-700', border: 'border-sky-100', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=200&fit=crop' },
];

const testimonials = [
  {
    name: 'Md. Rahim Uddin',
    country: 'Saudi Arabia',
    text: 'GlobeVisa helped me get my work permit for Saudi Arabia in just 3 weeks. Their service is exceptional and very professional!',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=rahim'
  },
  {
    name: 'Fatima Al-Hassan',
    country: 'Canada',
    text: 'I got my Canada PR through their immigration consulting. The team was always available and guided me through every step.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=fatima'
  },
  {
    name: 'Karim Abdullah',
    country: 'Malaysia',
    text: 'Best overseas consultancy in Dhaka! Got my student visa processed within 2 weeks. Highly recommend their services.',
    rating: 5,
    avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=karim'
  },
];

const partners = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Emirates_logo.svg/200px-Emirates_logo.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Qatar_Airways_Logo.svg/200px-Qatar_Airways_Logo.svg.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Air_Arabia_Logo_2014.svg/200px-Air_Arabia_Logo_2014.svg.png',
];

export default function Home() {
  const { t } = useLanguage();
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      <Helmet>
        <title>GlobeVisa Overseas - Your Gateway to Global Opportunities | Dhaka Bangladesh</title>
        <meta name="description" content="GlobeVisa Overseas - Trusted visa processing, work permit, student visa, immigration consulting and manpower recruitment agency in Bangladesh. 18+ years of experience, 15,000+ happy clients." />
        <meta name="keywords" content="overseas agency Bangladesh, visa processing Dhaka, work permit Bangladesh, student visa, immigration consultant, manpower recruitment, বিদেশ যাওয়া, ভিসা প্রসেসিং" />
        <meta property="og:title" content="GlobeVisa Overseas - Your Gateway to Global Opportunities" />
        <meta property="og:description" content="Trusted overseas consultancy in Bangladesh with 18+ years of experience helping thousands achieve their global dreams." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://globevisa.com" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=630&fit=crop" />
        <link rel="canonical" href="https://globevisa.com" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "GlobeVisa Overseas",
          "description": "Trusted visa processing, work permit, immigration consulting agency in Bangladesh",
          "url": "https://globevisa.com",
          "telephone": "+880-1234-567890",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Motijheel C/A",
            "addressLocality": "Dhaka",
            "addressCountry": "BD"
          }
        })}</script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] hero-gradient overflow-hidden flex items-center">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&h=900&fit=crop"
            alt="Global travel"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-blue-900/70"></div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                <Shield size={14} />
                <span>Government Licensed & BOESL Approved</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                {t.home.heroTitle.split(' ').slice(0, 3).join(' ')}
                <span className="block gold-gradient">{t.home.heroTitle.split(' ').slice(3).join(' ')}</span>
              </h1>

              <p className="text-blue-200 text-lg leading-relaxed mb-8 max-w-xl">
                {t.home.heroSubtitle}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/services" className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5">
                  {t.home.heroBtn1} <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5">
                  {t.home.heroBtn2}
                </Link>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap gap-4 mt-8">
                {['ISO Certified', '18+ Years', 'BOESL Approved'].map(badge => (
                  <div key={badge} className="flex items-center gap-1.5 text-green-400 text-sm">
                    <CheckCircle size={15} />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image card */}
            <div className="hidden lg:block">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=500&fit=crop"
                  alt="Professional team"
                  className="rounded-3xl shadow-2xl w-full object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <TrendingUp className="text-green-600" size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-xl">15,000+</p>
                      <p className="text-gray-500 text-xs">Successful Clients</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-amber-500 text-white rounded-2xl p-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Star size={16} fill="white" />
                    <span className="font-bold">4.9/5</span>
                  </div>
                  <p className="text-amber-100 text-xs">Client Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 40C1200 0 960 80 720 40C480 0 240 80 0 40L0 80Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 -mt-2 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ value, key, icon: Icon, color }, i) => (
              <div key={i} className="animate-on-scroll bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center card-hover" style={{ transitionDelay: `${i * 100}ms` }}>
                <Icon className={`${color} mx-auto mb-3`} size={32} />
                <p className="font-display font-bold text-3xl text-gray-900">{value}</p>
                <p className="text-gray-500 text-sm mt-1">{t.home.stats[key]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-pattern">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14 animate-on-scroll">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.services.title}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.services.subtitle}</p>
            <hr className="section-divider max-w-24 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCards.map(({ icon: Icon, key, path, color, border, img }, i) => (
              <Link key={i} to={path} className={`animate-on-scroll group bg-white rounded-2xl overflow-hidden shadow-md border ${border} card-hover`} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="h-44 overflow-hidden">
                  <img src={img} alt={t.services[key]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className={`inline-flex p-2.5 rounded-xl ${color} mb-3`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-blue-700 transition-colors">{t.services[key]}</h3>
                  <p className="text-gray-500 text-sm">{t.services[`${key}Desc`]}</p>
                  <div className="flex items-center gap-1 text-blue-600 text-sm font-medium mt-3 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg hover:shadow-blue-300">
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-blue-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">{t.home.whyUs}</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-2 mb-4">{t.home.whyUsSubtitle}</h2>
              <hr className="section-divider max-w-24 mt-6 mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { icon: Shield, key: 'trusted', color: 'bg-blue-500/20 text-blue-300' },
                  { icon: Zap, key: 'fast', color: 'bg-amber-500/20 text-amber-300' },
                  { icon: Clock, key: 'support', color: 'bg-green-500/20 text-green-300' },
                  { icon: DollarSign, key: 'affordable', color: 'bg-purple-500/20 text-purple-300' },
                ].map(({ icon: Icon, key, color }, i) => (
                  <div key={i} className="flex gap-4 animate-on-scroll" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className={`flex-shrink-0 w-11 h-11 rounded-xl ${color} flex items-center justify-center`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{t.home.features[key]}</h4>
                      <p className="text-slate-400 text-sm">{t.home.features[`${key}Desc`]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=500&fit=crop"
                alt="Our office"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mt-2">{t.home.testimonials}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t_item, i) => (
              <div key={i} className="animate-on-scroll bg-white rounded-2xl p-6 shadow-md border border-gray-100 card-hover" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(t_item.rating)].map((_, j) => (
                    <Star key={j} size={16} className="text-amber-400" fill="#f59e0b" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t_item.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t_item.avatar} alt={t_item.name} className="w-10 h-10 rounded-full bg-blue-100" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t_item.name}</p>
                    <p className="text-blue-600 text-xs">{t_item.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&h=400&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">{t.home.cta}</h2>
          <p className="text-blue-200 text-lg mb-8">{t.home.ctaSubtitle}</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-amber-500/40 hover:-translate-y-1 text-lg">
            {t.home.ctaBtn} <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
