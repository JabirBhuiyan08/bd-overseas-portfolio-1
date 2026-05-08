import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <section className="bg-gradient-to-r from-slate-900 to-blue-900 py-16 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h1 className="font-display text-4xl font-bold text-white mt-2 mb-3">{title}</h1>
        <p className="text-blue-200 text-base max-w-xl mx-auto">{subtitle}</p>
        <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 text-sm">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-white">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
}

export function Terms() {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>Terms & Conditions - GlobeVisa Overseas Bangladesh</title>
        <meta name="description" content="Read GlobeVisa Overseas terms and conditions. Understand your rights and obligations when using our visa processing, work permit, and immigration services." />
        <link rel="canonical" href="https://globevisa.com/terms" />
      </Helmet>

      <PageHero title={t.terms.title} subtitle={t.terms.subtitle} breadcrumb={t.nav.terms} />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-8 md:p-12 prose prose-gray max-w-none">
            <p className="text-gray-500 text-sm mb-8">Last updated: January 1, 2024</p>

            {[
              { title: '1. Acceptance of Terms', content: 'By accessing and using the services of GlobeVisa Overseas, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.' },
              { title: '2. Service Description', content: 'GlobeVisa Overseas provides visa processing, work permit facilitation, immigration consulting, student visa assistance, document attestation, air ticket booking, medical test arrangements, and manpower recruitment services. Our services are subject to applicable laws and regulations of Bangladesh and destination countries.' },
              { title: '3. Client Responsibilities', content: 'Clients are responsible for providing accurate and complete information required for visa and permit applications. Any false or misleading information may result in rejection of applications and forfeiture of fees paid. Clients must also meet the eligibility requirements set by destination country embassies.' },
              { title: '4. Fees and Payment', content: 'All service fees must be paid as agreed before processing begins. Fees are non-refundable once the processing has started, unless there is a proven error on our part. Government fees, embassy charges, and other third-party costs are separate and non-refundable.' },
              { title: '5. Processing Time', content: 'Processing times provided are estimates only. GlobeVisa Overseas cannot guarantee specific processing times as these depend on embassy and government processing schedules which are beyond our control.' },
              { title: '6. Visa Guarantee', content: 'While we strive for the highest success rate, GlobeVisa Overseas does not guarantee visa approval. Visa decisions are made solely by the respective government authorities. We do guarantee our best professional efforts and expertise in preparing your application.' },
              { title: '7. Confidentiality', content: 'We treat all client information with strict confidentiality. Your personal and financial information will not be shared with third parties except as required for processing your application or as required by law.' },
              { title: '8. Limitation of Liability', content: 'GlobeVisa Overseas shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services, including but not limited to visa rejections, delays, or changes in destination country immigration policies.' },
              { title: '9. Dispute Resolution', content: 'Any disputes arising from our services shall first be attempted to be resolved through mutual discussion. If unresolved, disputes shall be subject to the jurisdiction of courts in Dhaka, Bangladesh.' },
              { title: '10. Modifications', content: 'GlobeVisa Overseas reserves the right to modify these terms at any time. Continued use of our services after modifications constitutes acceptance of the updated terms.' },
            ].map((section, i) => (
              <div key={i} className="mb-8">
                <h2 className="font-display text-xl font-bold text-gray-900 mb-3">{section.title}</h2>
                <p className="text-gray-600 leading-relaxed">{section.content}</p>
              </div>
            ))}

            <div className="bg-blue-50 rounded-2xl p-6 mt-8 border border-blue-100">
              <p className="text-blue-800 text-sm font-medium">For questions about these terms, contact us at <a href="mailto:legal@globevisa.com" className="text-blue-600 underline">legal@globevisa.com</a> or call +880 1234-567890.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Policy() {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>Privacy Policy - GlobeVisa Overseas Bangladesh</title>
        <meta name="description" content="GlobeVisa Overseas privacy policy. Learn how we collect, use, and protect your personal information when you use our overseas consultancy services." />
        <link rel="canonical" href="https://globevisa.com/policy" />
      </Helmet>

      <PageHero title={t.policy.title} subtitle={t.policy.subtitle} breadcrumb={t.nav.policy} />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-8 md:p-12">
            <p className="text-gray-500 text-sm mb-8">Last updated: January 1, 2024</p>

            {[
              { title: '1. Information We Collect', content: 'We collect personal information including your name, contact details, passport information, educational qualifications, and employment history as necessary for processing your visa or work permit applications. We also collect information about how you use our website and services.' },
              { title: '2. How We Use Your Information', content: 'Your information is used to process visa and permit applications, communicate with you about your application status, improve our services, comply with legal obligations, and prevent fraud. We do not use your information for unrelated marketing purposes without your consent.' },
              { title: '3. Information Sharing', content: 'We share your information only with embassies, government agencies, and authorized partners necessary for processing your applications. We require all third parties to maintain the confidentiality and security of your information. We never sell your personal data to third parties.' },
              { title: '4. Data Security', content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and restricted access protocols.' },
              { title: '5. Data Retention', content: 'We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Application records are typically retained for 7 years after the completion of services.' },
              { title: '6. Your Rights', content: 'You have the right to access, correct, or delete your personal information. You may also object to certain processing activities or request data portability. To exercise these rights, contact our data protection officer at privacy@globevisa.com.' },
              { title: '7. Cookies', content: 'Our website uses cookies to enhance your browsing experience. You can control cookie settings through your browser. Disabling certain cookies may affect the functionality of our website.' },
              { title: '8. Children\'s Privacy', content: 'Our services are not directed at children under 18. We do not knowingly collect personal information from minors without parental consent.' },
              { title: '9. Changes to This Policy', content: 'We may update this privacy policy from time to time. We will notify you of significant changes via email or prominent notice on our website.' },
              { title: '10. Contact Us', content: 'For privacy concerns or to exercise your data rights, contact us at: GlobeVisa Overseas, 123 Motijheel C/A, Dhaka-1000. Email: privacy@globevisa.com. Phone: +880 1234-567890.' },
            ].map((section, i) => (
              <div key={i} className="mb-8">
                <h2 className="font-display text-xl font-bold text-gray-900 mb-3">{section.title}</h2>
                <p className="text-gray-600 leading-relaxed">{section.content}</p>
              </div>
            ))}

            <div className="bg-amber-50 rounded-2xl p-6 mt-8 border border-amber-100">
              <p className="text-amber-800 text-sm font-medium">Your privacy matters to us. For any privacy-related concerns, contact <a href="mailto:privacy@globevisa.com" className="text-amber-700 underline">privacy@globevisa.com</a></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
