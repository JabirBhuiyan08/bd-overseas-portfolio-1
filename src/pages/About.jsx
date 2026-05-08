import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Shield, Award, Globe, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const team = [
  { name: 'Ahmed Hossain', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face' },
  { name: 'Fatema Begum', role: 'Head of Visa Processing', img: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face' },
  { name: 'Karim Rahman', role: 'Immigration Specialist', img: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop&crop=face' },
  { name: 'Nasrin Akter', role: 'Student Affairs Manager', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face' },
];

const values = [
  { icon: Shield, title: 'Integrity', desc: 'We operate with complete transparency and honesty in all our dealings', color: 'text-blue-600 bg-blue-50' },
  { icon: Award, title: 'Excellence', desc: 'We strive for the highest quality in every service we provide', color: 'text-amber-600 bg-amber-50' },
  { icon: Heart, title: 'Compassion', desc: 'We genuinely care about our clients\' dreams and aspirations', color: 'text-rose-600 bg-rose-50' },
  { icon: Globe, title: 'Global Vision', desc: 'We connect local talent with global opportunities seamlessly', color: 'text-emerald-600 bg-emerald-50' },
];

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>About GlobeVisa Overseas - Trusted Overseas Consultancy Since 2005 | Bangladesh</title>
        <meta name="description" content="GlobeVisa Overseas is a government-approved, BOESL-certified overseas consultancy in Bangladesh with 18+ years of experience. Learn about our mission, vision, team and values." />
        <meta name="keywords" content="overseas consultancy Bangladesh, visa agency Dhaka, BOESL approved agency, immigration consultant Bangladesh, GlobeVisa about" />
        <meta property="og:title" content="About GlobeVisa Overseas - Our Story, Mission & Team" />
        <link rel="canonical" href="https://globevisa.com/about" />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&h=400&fit=crop" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mt-2 mb-4">{t.about.title}</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">{t.about.subtitle}</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">{t.nav.about}</span>
          </div>
        </div>
      </section>

      {/* Story & Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="font-display text-3xl font-bold text-gray-900 mt-2 mb-6">Building Bridges to Global Opportunities</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in 2005, GlobeVisa Overseas has grown from a small visa consultancy to one of Bangladesh's most trusted overseas recruitment and immigration agencies. With our team of experienced professionals and strong network across 50+ countries, we have helped over 15,000 individuals and families achieve their overseas goals.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We are proud to be BOESL approved and hold multiple international certifications that demonstrate our commitment to ethical recruitment practices and client satisfaction.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { val: '2005', label: 'Established' },
                  { val: '50+', label: 'Countries' },
                  { val: '15K+', label: 'Clients' },
                ].map((s, i) => (
                  <div key={i} className="text-center bg-blue-50 rounded-2xl py-5 px-3">
                    <p className="font-display font-bold text-2xl text-blue-700">{s.val}</p>
                    <p className="text-gray-500 text-xs mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=300&h=300&fit=crop" alt="Team" className="rounded-2xl w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&h=300&fit=crop" alt="Office" className="rounded-2xl w-full object-cover mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-md border border-blue-50">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-5">
                <Target className="text-blue-700" size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-4">{t.about.mission}</h3>
              <p className="text-gray-600 leading-relaxed">{t.about.missionText}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-8 shadow-md text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
                <Eye className="text-white" size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">{t.about.vision}</h3>
              <p className="text-blue-100 leading-relaxed">{t.about.visionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gray-900">{t.about.values}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc, color }, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-white shadow-md border border-gray-100 card-hover">
                <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={26} />
                </div>
                <h4 className="font-semibold text-gray-900 text-lg mb-2">{title}</h4>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gray-900">{t.about.team}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 text-center card-hover group">
                <div className="h-52 overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h4 className="font-semibold text-gray-900">{member.name}</h4>
                  <p className="text-blue-600 text-sm mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
