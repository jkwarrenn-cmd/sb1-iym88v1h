import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function TermsOfService() {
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
          Terms of Service
        </h1>
        <div className="text-sm mb-16" style={{ color: '#0D1B2A' }}>
          Effective Date: March 1, 2026 · Last Updated: March 1, 2026
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              1. Acceptance of Terms
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              By accessing summis.ca or engaging Summis for services, you agree to be bound by these Terms. These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              2. Description of Services
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Summis provides AI-powered client intake systems for immigration law firms, including website design and development, AI conversational agent configuration, lead qualification system setup, automated workflow integration, and ongoing performance reporting. Specific deliverables, timelines, and fees are set out in a separate Statement of Work.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              3. Client Responsibilities
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              You agree to provide accurate information, designate a point of contact, provide timely feedback to avoid project delays, and ensure your use of any system we deliver complies with applicable laws including the Law Society of Ontario's rules regarding client communications.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              4. Payment Terms
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Unless otherwise agreed in your service agreement: a deposit of 50% of the project fee is due upon signing, the remaining balance is due upon delivery, and monthly retainer fees are due on the first business day of each month. Late payments are subject to interest at 1.5% per month.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              5. Intellectual Property
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Upon receipt of full payment, you receive a perpetual, non-exclusive licence to use the deliverables we create for your firm. Summis retains ownership of underlying tools, frameworks, and methodologies. You retain ownership of all content and branding you provide to us.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              6. Confidentiality
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Each party agrees to keep confidential any non-public information disclosed by the other party. This obligation survives termination for two years.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              7. Limitation of Liability
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Summis's total liability for any claim shall not exceed the total fees paid in the three months preceding the claim. We are not liable for indirect, incidental, or consequential damages.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              8. No Legal or Regulatory Advice
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Summis provides technology and automation services only. Nothing we deliver constitutes legal advice, and our systems are not a substitute for professional legal judgment. You remain solely responsible for your firm's regulatory compliance.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              9. Termination
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Either party may terminate an ongoing engagement with 30 days written notice. You are responsible for fees incurred up to the termination date.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              10. Dispute Resolution
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              Disputes shall first be addressed through good faith negotiation. If unresolved within 30 days, disputes shall be submitted to binding arbitration in Toronto, Ontario, under the Arbitration Act, 1991 (Ontario).
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              11. Changes to These Terms
            </h2>
            <p className="leading-relaxed" style={{ color: '#0D1B2A' }}>
              We reserve the right to update these Terms at any time with notice posted on our website. Continued use of our services constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-xs tracking-[0.2em] uppercase text-gold mb-4 font-normal">
              12. Contact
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
