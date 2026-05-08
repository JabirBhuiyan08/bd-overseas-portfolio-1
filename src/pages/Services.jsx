import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, FileText, Briefcase, GraduationCap, MapPin, Globe, Plane, Stethoscope, Users, FileCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const servicesList = [
  { icon: FileText, key: 'visa', path: '/services/visa-processing', color: 'from-blue-500 to-blue-700', img: 'https://images.unsplash.com/photo-1473492201326-7c01dd2e596b?w=500&h=280&fit=crop' },
  { icon: Briefcase, key: 'workPermit', path: '/services/work-permit', color: 'from-emerald-500 to-emerald-700', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=280&fit=crop' },
  { icon: GraduationCap, key: 'studentVisa', path: '/services/student-visa', color: 'from-purple-500 to-purple-700', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&h=280&fit=crop' },
  { icon: MapPin, key: 'tourismVisa', path: '/services/tourism-visa', color: 'from-rose-500 to-rose-700', img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=280&fit=crop' },
  { icon: Globe, key: 'immigration', path: '/services/immigration-consulting', color: 'from-indigo-500 to-indigo-700', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop' },
  { icon: FileCheck, key: 'documentAttestation', path: '/services/document-attestation', color: 'from-orange-500 to-orange-700', img: 'https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=500&h=280&fit=crop' },
  { icon: Plane, key: 'airTicket', path: '/services/air-ticket', color: 'from-sky-500 to-sky-700', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&h=280&fit=crop' },
  { icon: Stethoscope, key: 'medicalTest', path: '/services/medical-test', color: 'from-red-500 to-red-700', img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=280&fit=crop' },
  { icon: Users, key: 'manpower', path: '/services/manpower', color: 'from-teal-500 to-teal-700', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=280&fit=crop' },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>Our Services - Visa, Work Permit, Immigration | GlobeVisa Overseas Bangladesh</title>
        <meta name="description" content="Comprehensive overseas services including visa processing, work permit, student visa, tourism visa, immigration consulting, document attestation, air tickets, medical tests, and manpower recruitment." />
        <meta name="keywords" content="visa processing Bangladesh, work permit, student visa, tourism visa, immigration consulting, document attestation, air ticket booking, medical test visa, manpower recruitment" />
        <meta property="og:title" content="Our Services - GlobeVisa Overseas" />
        <meta property="og:description" content="Complete overseas solutions - visa, work permit, immigration, air tickets and more." />
        <link rel="canonical" href="https://globevisa.com/services" />
      </Helmet>

      {/* Page Hero */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1473492201326-7c01dd2e596b?w=1600&h=400&fit=crop" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mt-2 mb-4">{t.services.title}</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">{t.services.subtitle}</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">{t.nav.services}</span>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {servicesList.map(({ icon: Icon, key, path, color, img }, i) => (
              <Link key={i} to={path} className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <img src={img} alt={t.services[key]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${color} opacity-60`}></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Icon className="text-white" size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">{t.services[key]}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{t.services[`${key}Desc`]}</p>
                  <span className="inline-flex items-center gap-1 text-blue-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
