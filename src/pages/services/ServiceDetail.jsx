import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle, ArrowRight, Phone, Clock, DollarSign, FileText, Briefcase, GraduationCap, MapPin, Globe, Plane, Stethoscope, Users, FileCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const serviceData = {
  'visa-processing': {
    icon: FileText,
    img: 'https://images.unsplash.com/photo-1473492201326-7c01dd2e596b?w=800&h=400&fit=crop',
    key: 'visa',
    countries: ['Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Bahrain', 'Oman', 'Malaysia', 'Singapore', 'Canada', 'Australia'],
    features: ['Expert visa counseling', 'Document preparation', 'Application submission', 'Status tracking', 'Embassy liaison', 'Appeal support'],
    steps: ['Document collection', 'Application preparation', 'Embassy submission', 'Visa collection'],
    timeline: '2-4 weeks',
    fee: 'Starting from ৳5,000',
    successRate: '97%',
    seoTitle: 'Visa Processing Bangladesh | Fast & Reliable | GlobeVisa Overseas',
    seoDesc: 'Expert visa processing for all countries from Bangladesh. Saudi Arabia, UAE, Canada, Australia, Malaysia and more. 97% success rate. Fast processing from Dhaka.',
  },
  'work-permit': {
    icon: Briefcase,
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop',
    key: 'workPermit',
    countries: ['Saudi Arabia', 'UAE', 'Qatar', 'Malaysia', 'Singapore', 'South Korea', 'Japan', 'Germany'],
    features: ['Job placement assistance', 'Work permit processing', 'Employment contract review', 'Pre-departure briefing', 'Airport assistance', 'Post-arrival support'],
    steps: ['Job matching', 'Document verification', 'Work permit application', 'Pre-departure orientation'],
    timeline: '4-8 weeks',
    fee: 'Starting from ৳10,000',
    successRate: '95%',
    seoTitle: 'Work Permit Bangladesh | International Employment | GlobeVisa Overseas',
    seoDesc: 'Secure work permits for Saudi Arabia, UAE, Malaysia and more. Expert employment assistance from Bangladesh. Ethical recruitment. BOESL approved.',
  },
  'student-visa': {
    icon: GraduationCap,
    img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=400&fit=crop',
    key: 'studentVisa',
    countries: ['USA', 'UK', 'Canada', 'Australia', 'Malaysia', 'Germany', 'Japan', 'South Korea'],
    features: ['University selection', 'Application preparation', 'SOP writing', 'Financial documentation', 'Interview preparation', 'IELTS/TOEFL guidance'],
    steps: ['University selection', 'Application submission', 'Offer letter', 'Visa application'],
    timeline: '6-12 weeks',
    fee: 'Starting from ৳15,000',
    successRate: '92%',
    seoTitle: 'Student Visa Bangladesh | Study Abroad | GlobeVisa Overseas',
    seoDesc: 'Study in USA, UK, Canada, Australia from Bangladesh. Expert student visa assistance. University admissions, SOP writing, IELTS guidance.',
  },
  'tourism-visa': {
    icon: MapPin,
    img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop',
    key: 'tourismVisa',
    countries: ['Thailand', 'Malaysia', 'Singapore', 'Maldives', 'Dubai', 'Turkey', 'Europe (Schengen)', 'UK'],
    features: ['Tour package arrangement', 'Hotel booking', 'Travel insurance', 'Itinerary planning', 'Group tours', 'Family packages'],
    steps: ['Destination selection', 'Document preparation', 'Visa application', 'Travel arrangement'],
    timeline: '1-2 weeks',
    fee: 'Starting from ৳3,000',
    successRate: '98%',
    seoTitle: 'Tourist Visa Bangladesh | Travel Abroad | GlobeVisa Overseas',
    seoDesc: 'Tourist visas for Thailand, Malaysia, Dubai, Europe from Bangladesh. Best price travel packages. Group tours. Family vacation planning.',
  },
  'immigration-consulting': {
    icon: Globe,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
    key: 'immigration',
    countries: ['Canada', 'Australia', 'New Zealand', 'UK', 'USA', 'Germany', 'Portugal'],
    features: ['Eligibility assessment', 'Points calculation', 'PR application', 'Family sponsorship', 'Citizenship guidance', 'Appeals'],
    steps: ['Eligibility check', 'Document preparation', 'Application submission', 'PR/Citizenship grant'],
    timeline: '6-24 months',
    fee: 'Starting from ৳50,000',
    successRate: '89%',
    seoTitle: 'Immigration Consulting Bangladesh | PR Visa | GlobeVisa Overseas',
    seoDesc: 'Expert immigration consulting for Canada, Australia, New Zealand PR from Bangladesh. Points-based immigration assessment. Family sponsorship.',
  },
  'document-attestation': {
    icon: FileCheck,
    img: 'https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=800&h=400&fit=crop',
    key: 'documentAttestation',
    countries: ['All Countries'],
    features: ['Educational certificate attestation', 'NID/passport attestation', 'Birth certificate', 'Marriage certificate', 'Police clearance', 'MOFA attestation'],
    steps: ['Document collection', 'Ministry attestation', 'Embassy attestation', 'MOFA stamp'],
    timeline: '1-3 weeks',
    fee: 'Starting from ৳2,000',
    successRate: '100%',
    seoTitle: 'Document Attestation Bangladesh | MOFA | GlobeVisa Overseas',
    seoDesc: 'Official document attestation services in Bangladesh. Educational certificate, NID, marriage certificate, MOFA attestation. Fast processing.',
  },
  'air-ticket': {
    icon: Plane,
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=400&fit=crop',
    key: 'airTicket',
    countries: ['All Destinations Worldwide'],
    features: ['Best price guarantee', 'All airlines covered', 'Group bookings', 'Open-jaw tickets', '24/7 booking support', 'Refund assistance'],
    steps: ['Destination & date selection', 'Fare comparison', 'Booking confirmation', 'Ticket delivery'],
    timeline: 'Same day',
    fee: 'Best available rates',
    successRate: '100%',
    seoTitle: 'Air Ticket Booking Bangladesh | Cheap Flights | GlobeVisa Overseas',
    seoDesc: 'Cheapest air tickets from Bangladesh. All airlines, all destinations. Emirates, Qatar Airways, Biman Bangladesh. Group bookings available.',
  },
  'medical-test': {
    icon: Stethoscope,
    img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop',
    key: 'medicalTest',
    countries: ['Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Malaysia', 'Singapore'],
    features: ['GAMCA approved centers', 'Quick appointments', 'Report collection', 'Medical fitness certificate', 'Re-medical assistance', 'Health clearance'],
    steps: ['Appointment booking', 'Medical examination', 'Lab tests', 'Certificate collection'],
    timeline: '2-3 days',
    fee: 'Starting from ৳5,500',
    successRate: '99%',
    seoTitle: 'Medical Test Visa Bangladesh | GAMCA | GlobeVisa Overseas',
    seoDesc: 'GAMCA approved medical tests for Saudi Arabia, UAE, Qatar, Malaysia. Fast appointments, official medical certificates for visa processing.',
  },
  'manpower': {
    icon: Users,
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=400&fit=crop',
    key: 'manpower',
    countries: ['Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Malaysia', 'Singapore', 'Jordan', 'Bahrain'],
    features: ['Skilled worker placement', 'Unskilled worker placement', 'Technical workers', 'Healthcare professionals', 'Construction workers', 'Domestic workers'],
    steps: ['Demand letter verification', 'Worker selection', 'Training & orientation', 'Deployment'],
    timeline: '4-10 weeks',
    fee: 'As per demand',
    successRate: '96%',
    seoTitle: 'Manpower Recruitment Bangladesh | Overseas Jobs | GlobeVisa Overseas',
    seoDesc: 'Ethical manpower recruitment from Bangladesh for Saudi Arabia, UAE, Malaysia. Skilled, semi-skilled workers. BOESL approved agency.',
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const service = serviceData[slug];

  if (!service) {
    return (
      <div className="flex flex-col items-center justify-center min-h-96 text-center p-8">
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Service not found</h2>
        <Link to="/services" className="text-blue-600 hover:underline mt-2">← Back to Services</Link>
      </div>
    );
  }

  const Icon = service.icon;
  const serviceName = t.services[service.key];
  const serviceDesc = t.services[`${service.key}Desc`];

  return (
    <>
      <Helmet>
        <title>{service.seoTitle}</title>
        <meta name="description" content={service.seoDesc} />
        <meta name="keywords" content={`${serviceName} Bangladesh, overseas ${service.key}, GlobeVisa ${serviceName}`} />
        <meta property="og:title" content={service.seoTitle} />
        <meta property="og:description" content={service.seoDesc} />
        <meta property="og:image" content={service.img} />
        <link rel="canonical" href={`https://globevisa.com/services/${slug}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": serviceName,
          "description": service.seoDesc,
          "provider": { "@type": "Organization", "name": "GlobeVisa Overseas" },
          "areaServed": "Bangladesh"
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={service.img} alt={serviceName} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-blue-900/70"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-white">{t.nav.services}</Link>
              <span>/</span>
              <span className="text-white">{serviceName}</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center">
                <Icon className="text-white" size={28} />
              </div>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-3">{serviceName}</h1>
            <p className="text-blue-200 text-lg max-w-2xl">{serviceDesc}</p>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 divide-x divide-gray-100">
            {[
              { icon: Clock, label: 'Processing Time', value: service.timeline },
              { icon: DollarSign, label: 'Starting Fee', value: service.fee },
              { icon: CheckCircle, label: 'Success Rate', value: service.successRate },
            ].map(({ icon: Icon2, label, value }, i) => (
              <div key={i} className="flex items-center gap-3 py-5 px-6">
                <Icon2 className="text-blue-600 flex-shrink-0" size={22} />
                <div>
                  <p className="text-gray-500 text-xs">{label}</p>
                  <p className="font-semibold text-gray-900 text-sm">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Features */}
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">What's Included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-3 bg-green-50 rounded-xl p-3 border border-green-100">
                    <CheckCircle className="text-green-600 flex-shrink-0" size={18} />
                    <span className="text-gray-700 text-sm font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Our Process</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                {service.steps.map((step, i) => (
                  <div key={i} className="flex-1 text-center relative">
                    <div className="w-12 h-12 bg-blue-700 text-white rounded-2xl flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                      {i + 1}
                    </div>
                    <p className="text-gray-700 text-sm font-medium">{step}</p>
                    {i < service.steps.length - 1 && (
                      <div className="hidden sm:block absolute top-6 left-[calc(50%+24px)] right-[-50%] h-0.5 bg-blue-200"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Countries */}
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Covered Countries</h2>
              <div className="flex flex-wrap gap-2">
                {service.countries.map((country, i) => (
                  <span key={i} className="bg-blue-50 text-blue-700 border border-blue-100 rounded-full px-4 py-1.5 text-sm font-medium">
                    {country}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-5">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-6 text-white shadow-xl">
              <h3 className="font-display text-xl font-bold mb-2">Ready to Apply?</h3>
              <p className="text-blue-200 text-sm mb-6">Get a free consultation from our experts today.</p>
              <Link to="/contact" className="block w-full bg-amber-500 hover:bg-amber-400 text-white text-center font-semibold py-3 rounded-xl transition-colors mb-3">
                Get Free Consultation
              </Link>
              <a href="tel:+8801234567890" className="flex items-center justify-center gap-2 border border-white/30 text-white py-2.5 rounded-xl text-sm hover:bg-white/10 transition-colors">
                <Phone size={15} /> Call +880 1234-567890
              </a>
            </div>

            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
              <h4 className="font-semibold text-amber-900 mb-2">⚡ Fast Track Available</h4>
              <p className="text-amber-700 text-sm">Priority processing available for urgent cases. Contact us for details.</p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100">
              <h4 className="font-semibold text-gray-900 mb-3">Other Services</h4>
              <div className="space-y-2">
                {['visa-processing', 'work-permit', 'student-visa', 'immigration-consulting'].filter(s => s !== slug).map(s => (
                  <Link key={s} to={`/services/${s}`} className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm transition-colors">
                    <ArrowRight size={12} />
                    {t.services[serviceData[s]?.key]}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
