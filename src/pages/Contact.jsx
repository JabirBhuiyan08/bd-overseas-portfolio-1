import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact GlobeVisa Overseas - Dhaka Bangladesh | Free Consultation</title>
        <meta name="description" content="Contact GlobeVisa Overseas for free visa consultation. Visit us at Motijheel, Dhaka. Call +880 1234-567890 or email info@globevisa.com. Office hours: Sun-Thu 9AM-6PM." />
        <meta name="keywords" content="contact overseas agency Dhaka, visa consultation Bangladesh, GlobeVisa contact, overseas agency phone number" />
        <meta property="og:title" content="Contact GlobeVisa Overseas - Free Consultation" />
        <link rel="canonical" href="https://globevisa.com/contact" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact GlobeVisa Overseas",
          "url": "https://globevisa.com/contact"
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1423347834838-5162bb452ca4?w=1600&h=400&fit=crop" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mt-2 mb-4">{t.contact.title}</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">{t.contact.subtitle}</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">{t.nav.contact}</span>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-5">
              {[
                { icon: MapPin, label: t.contact.address, value: '123 Motijheel C/A, Dhaka-1000, Bangladesh', color: 'bg-blue-100 text-blue-700' },
                { icon: Phone, label: t.contact.phone2, value: '+880 1234-567890\n+880 1234-567891', color: 'bg-emerald-100 text-emerald-700' },
                { icon: Mail, label: t.contact.email2, value: 'info@globevisa.com\nsupport@globevisa.com', color: 'bg-amber-100 text-amber-700' },
                { icon: Clock, label: t.contact.hours, value: t.contact.hoursVal, color: 'bg-purple-100 text-purple-700' },
              ].map(({ icon: Icon, label, value, color }, i) => (
                <div key={i} className="flex gap-4 bg-white rounded-2xl p-5 shadow-md border border-gray-100">
                  <div className={`w-11 h-11 rounded-xl ${color} flex-shrink-0 flex items-center justify-center`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{label}</p>
                    <p className="text-gray-500 text-sm mt-0.5 whitespace-pre-line">{value}</p>
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-48 bg-blue-50 flex items-center justify-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.2620087!2d90.4074!3d23.7282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQzJzQxLjUiTiA5MMKwMjQnMjYuNiJF!5e0!3m2!1sen!2sbd!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Our Location"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <CheckCircle className="text-green-500 mb-4" size={60} />
                  <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-6 bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-800 transition-colors">
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
                  <p className="text-gray-500 text-sm mb-6">Fill out the form and we'll respond within 24 hours.</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.name} *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.email} *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.phone}</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm({...form, phone: e.target.value})}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="+880 1234-567890"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.subject} *</label>
                      <select
                        required
                        value={form.subject}
                        onChange={e => setForm({...form, subject: e.target.value})}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                      >
                        <option value="">Select subject</option>
                        <option>Visa Processing</option>
                        <option>Work Permit</option>
                        <option>Student Visa</option>
                        <option>Immigration Consulting</option>
                        <option>Air Ticket</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.message} *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={e => setForm({...form, message: e.target.value})}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-blue-300"
                  >
                    <Send size={18} />
                    {t.contact.send}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
