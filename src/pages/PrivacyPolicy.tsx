import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function PrivacyPolicy() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#F5F0E8' }}>
      <Navigation scrolled={scrolled} />
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gold hover:text-gold-muted transition-colors mb-12 mt-20"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm tracking-widest uppercase">Back to Home</span>
        </Link>

        <div className="text-gold text-xs tracking-[0.25em] uppercase mb-12 font-normal">
          Summis
        </div>

        <h1 className="text-4xl md:text-5xl font-normal mb-2 tracking-tight" style={{ color: '#0D1B2A' }}>
          Privacy Policy
        </h1>
        <div className="text-sm mb-16" style={{ color: '#0D1B2A' }}>
          Effective Date: March 1, 2026 · Last Updated: March 1, 2026
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              1. Introduction
            </h2>
            <div className="space-y-4">
              <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
                Summis ("we," "our," or "us") is an AI-powered client intake consultancy operating in Toronto, Ontario, Canada. This Privacy Policy explains how we collect, use, disclose, and protect information when you visit our website at summis.ca or engage our services.
              </p>
              <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
                We are committed to compliance with the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable Ontario privacy legislation.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              2. Information We Collect
            </h2>
            <div className="space-y-4">
              <p className="font-normal" style={{ color: '#0D1B2A' }}>Information you provide directly:</p>
              <ul className="list-disc list-inside space-y-2 leading-relaxed" style={{ color: '#0D1B2A' }}>
                <li>Name, law firm name, email address, and phone number when you submit our contact form or book a call</li>
                <li>Communications you send to us via email or through our website</li>
              </ul>

              <p className="font-normal mt-6" style={{ color: '#0D1B2A' }}>Information collected automatically:</p>
              <ul className="list-disc list-inside space-y-2 leading-relaxed" style={{ color: '#0D1B2A' }}>
                <li>Basic website analytics including pages visited, time on site, and general geographic location</li>
                <li>Device type and browser information</li>
                <li>Referring website or source</li>
              </ul>

              <p className="font-normal mt-6" style={{ color: '#0D1B2A' }}>Information collected through client engagements:</p>
              <ul className="list-disc list-inside space-y-2 leading-relaxed" style={{ color: '#0D1B2A' }}>
                <li>Business information necessary to deliver our services, including details about your law firm's intake processes, client volume, and technical requirements</li>
                <li>We do not collect personal information about your end clients (immigration applicants) as part of our service delivery</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              3. How We Use Your Information
            </h2>
            <div className="space-y-4">
              <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 leading-relaxed" style={{ color: '#0D1B2A' }}>
                <li>Respond to your inquiries and schedule consultations</li>
                <li>Deliver and improve the services we provide to your firm</li>
                <li>Send service-related communications, including project updates and weekly performance summaries</li>
                <li>Comply with legal obligations</li>
              </ul>
              <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
                We do not sell, rent, or trade your personal information to third parties.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              4. Disclosure of Information
            </h2>
            <div className="space-y-4">
              <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>We may share your information with:</p>
              <ul className="list-disc list-inside space-y-2 leading-relaxed" style={{ color: '#0D1B2A' }}>
                <li><span className="font-normal" style={{ color: '#0D1B2A' }}>Service providers</span> who assist in delivering our services, each bound by confidentiality obligations</li>
                <li><span className="font-normal" style={{ color: '#0D1B2A' }}>Legal or regulatory authorities</span> if required by law or court order</li>
                <li><span className="font-normal" style={{ color: '#0D1B2A' }}>Successors</span> in the event of a business transaction, with prior notice to affected parties</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              5. Data Retention
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              We retain your information for as long as necessary to fulfill the purposes described in this policy, or as required by applicable law. Client project data is retained for a minimum of two years following project completion.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              6. Your Rights
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Under PIPEDA, you have the right to access, correct, or request deletion of your personal information. To exercise any of these rights, contact us at hello@summis.ca.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              7. Security
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              We implement reasonable administrative, technical, and physical safeguards to protect your information. No method of internet transmission is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              8. Changes to This Policy
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              We may update this Privacy Policy from time to time and will post the updated version on our website with a revised effective date.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              9. Contact
            </h2>
            <div className="border-l-2 border-gold px-7 py-6" style={{ background: 'rgba(184, 151, 42, 0.05)' }}>
              <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
                <span className="font-normal" style={{ color: '#0D1B2A' }}>Summis</span><br />
                Toronto, Ontario, Canada<br />
                hello@summis.ca
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
