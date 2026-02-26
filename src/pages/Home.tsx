import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import AnimatedStep01 from '../components/AnimatedStep01';
import AnimatedStep02 from '../components/AnimatedStep02';
import AnimatedStep03 from '../components/AnimatedStep03';
import AnimatedStep04 from '../components/AnimatedStep04';
import AnimatedStep05 from '../components/AnimatedStep05';
import AnimatedStep06 from '../components/AnimatedStep06';
import AnimatedStep07 from '../components/AnimatedStep07';

export default function Home() {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (activeStep !== null) {
      const interval = setInterval(() => {
        setActiveStep((prev) => {
          if (prev === null) return null;
          return prev === 6 ? 0 : prev + 1;
        });
      }, 4500);

      return () => clearInterval(interval);
    }
  }, [activeStep]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans relative">
      <Navigation scrolled={scrolled} onSectionClick={scrollToSection} />

      <section
        id="hero"
        className="h-screen flex flex-col items-center justify-start px-8 relative overflow-hidden pt-32"
        style={{
          background: '#FFFFFF'
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(184,151,42,0.5) 35px, rgba(184,151,42,0.5) 36px),
                             repeating-linear-gradient(-45deg, transparent, transparent 35px, rgba(184,151,42,0.5) 35px, rgba(184,151,42,0.5) 36px)`
          }}
        />
        <div className={`max-w-[840px] mx-auto text-center relative z-10 transition-all duration-1000 delay-100 ${visibleSections.has('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <p className="text-[11px] uppercase mb-8 font-light" style={{ color: '#B8972A', letterSpacing: '0.2em', fontFamily: 'Inter, system-ui, sans-serif' }}>
            AI-POWERED INTAKE SYSTEMS
          </p>
          <h1 className="text-[68px] font-light mb-8 leading-[1.15] tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 300, color: '#0D1B2A' }}>
            Where the right clients find the right <span className="italic text-gold">counsel.</span>
          </h1>
          <p className="text-[16px] font-light leading-[1.7] mb-16 max-w-[680px] mx-auto" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
            We build intelligent intake systems exclusively for immigration law firms across Ontario — ensuring every prospective client is met with the clarity and responsiveness their situation deserves.
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gold hover:bg-gold-dark font-medium px-10 py-5 transition-all duration-200 text-sm uppercase"
              style={{ borderRadius: '2px', letterSpacing: '0.1em', color: '#0D1B2A' }}
            >
              Book a Call
            </button>
            <button
              onClick={() => scrollToSection('solution')}
              className="border border-gold/40 hover:border-gold font-medium px-10 py-5 transition-all duration-200 text-sm uppercase"
              style={{ borderRadius: '2px', letterSpacing: '0.1em', background: 'transparent', color: '#0D1B2A' }}
            >
              Our Solutions
            </button>
          </div>

          <div className="grid grid-cols-3 gap-16 max-w-5xl mx-auto relative mt-16">
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-gold/30" style={{ transform: 'translateY(-50%)' }} />
            <div className="relative z-10 pr-4" style={{ background: '#FFFFFF' }}>
              <p className="text-[10px] uppercase mb-3 font-normal text-gold" style={{ letterSpacing: '3px' }}>WEBSITES</p>
              <p className="text-[13px] font-light leading-relaxed" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>Modern, trust-building websites designed for immigration law firms.</p>
            </div>
            <div className="relative z-10 px-4" style={{ background: '#FFFFFF' }}>
              <p className="text-[10px] uppercase mb-3 font-normal text-gold" style={{ letterSpacing: '3px' }}>AI INTAKE</p>
              <p className="text-[13px] font-light leading-relaxed" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>Intelligent agents that engage and qualify prospective clients automatically.</p>
            </div>
            <div className="relative z-10 pl-4" style={{ background: '#FFFFFF' }}>
              <p className="text-[10px] uppercase mb-3 font-normal text-gold" style={{ letterSpacing: '3px' }}>AUTOMATION</p>
              <p className="text-[13px] font-light leading-relaxed" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>End-to-end systems that route every qualified lead to your calendar.</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="what-we-build"
        className={`px-8 py-20 transition-all duration-1000 delay-200 ${visibleSections.has('what-we-build') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        style={{ background: '#FFFFFF' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-gold text-[10px] uppercase mb-8 font-normal" style={{ letterSpacing: '0.15em' }}>WHAT WE BUILD</p>
            <h2 className="text-[52px] font-light leading-tight tracking-tight max-w-4xl mx-auto mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#0D1B2A', fontWeight: 300 }}>
              Three systems. One seamless experience.
            </h2>
            <p className="text-[15px] font-light" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
              Every engagement includes all three components, built and managed by Summis.
            </p>
          </div>

          <div className="space-y-0">
            <div className="grid grid-cols-[60px_180px_1fr_280px] gap-8 items-baseline py-8 border-t border-gold/20">
              <span className="text-[13px] font-light text-gold" style={{ letterSpacing: '0.05em' }}>01</span>
              <h3 className="text-[15px] font-medium" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>WEBSITE</h3>
              <p className="text-[14px] font-normal leading-relaxed" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
                A modern, trust-building website designed specifically for immigration law firms — fast, professional, and conversion focused.
              </p>
              <p className="text-[13px] italic font-light text-right" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
                Your firm's first impression, handled.
              </p>
            </div>

            <div className="grid grid-cols-[60px_180px_1fr_280px] gap-8 items-baseline py-8 border-t border-gold/20">
              <span className="text-[13px] font-light text-gold" style={{ letterSpacing: '0.05em' }}>02</span>
              <h3 className="text-[15px] font-medium" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>AI INTAKE AGENT</h3>
              <p className="text-[14px] font-normal leading-relaxed" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
                An intelligent chat agent that engages every visitor, answers common questions, and qualifies prospective clients automatically.
              </p>
              <p className="text-[13px] italic font-light text-right" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
                24 hours a day, without lifting a finger.
              </p>
            </div>

            <div className="grid grid-cols-[60px_180px_1fr_280px] gap-8 items-baseline py-8 border-t border-gold/20 border-b">
              <span className="text-[13px] font-light text-gold" style={{ letterSpacing: '0.05em' }}>03</span>
              <h3 className="text-[15px] font-medium" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>AUTOMATION SYSTEM</h3>
              <p className="text-[14px] font-normal leading-relaxed" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
                A complete workflow that routes qualified leads, books consultations directly into your calendar, and delivers a weekly performance summary.
              </p>
              <p className="text-[13px] italic font-light text-right" style={{ color: '#0D1B2A', fontFamily: 'Inter, system-ui, sans-serif' }}>
                Every Monday, full visibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="solution"
        className={`px-8 transition-all duration-1000 delay-300 py-20 ${visibleSections.has('solution') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        style={{ background: '#FFFFFF' }}
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-24 items-start">
            <div className="relative min-h-[600px]">
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{ opacity: activeStep === null ? 1 : 0, pointerEvents: activeStep === null ? 'auto' : 'none' }}
              >
                <p className="text-gold text-[10px] uppercase font-normal mb-8" style={{ letterSpacing: '0.15em' }}>THE SOLUTION</p>
                <h2 className="text-[48px] font-light mb-8 leading-[1.2] tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 300, color: '#0D1B2A' }}>
                  A complete intake system that works while you sleep.
                </h2>
                <p className="leading-[1.7] font-normal text-[15px] mb-10" style={{ color: '#0D1B2A' }}>
                  From first website visit to booked consultation — automated, professional, and always on.
                </p>
                <div className="space-y-5 mb-12">
                  <div className="flex items-start gap-4">
                    <span className="text-gold mt-1" style={{ fontSize: '14px', fontWeight: 300 }}>—</span>
                    <p className="font-normal text-[15px] leading-[1.7]" style={{ color: '#0D1B2A' }}>Every inquiry handled professionally and on time.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-gold mt-1" style={{ fontSize: '14px', fontWeight: 300 }}>—</span>
                    <p className="font-normal text-[15px] leading-[1.7]" style={{ color: '#0D1B2A' }}>Every qualified lead routed directly to your calendar.</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-gold mt-1" style={{ fontSize: '14px', fontWeight: 300 }}>—</span>
                    <p className="font-normal text-[15px] leading-[1.7]" style={{ color: '#0D1B2A' }}>Every Monday a full summary of your intake activity.</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => {
                      setActiveStep(0);
                      setIsTransitioning(false);
                    }, 300);
                  }}
                  className="text-gold text-[14px] font-light flex items-center gap-2 hover:gap-3 transition-all duration-300 group"
                  style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                >
                  See How It Works
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>

              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{ opacity: activeStep !== null ? 1 : 0, pointerEvents: activeStep !== null ? 'auto' : 'none' }}
              >
                <div className="w-full aspect-[4/3] relative" style={{ border: '2px solid #b8962e', borderRadius: '2px', background: '#FFFFFF', maxWidth: '560px' }}>
                  <div className="absolute top-0 left-0 right-0 h-10 border-b flex items-center px-4" style={{ background: '#f5f5f5', borderColor: '#b8962e' }}>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: '#c9b382' }}></div>
                      <div className="w-3 h-3 rounded-full" style={{ background: '#c9b382' }}></div>
                      <div className="w-3 h-3 rounded-full" style={{ background: '#c9b382' }}></div>
                    </div>
                  </div>

                  <div className="absolute inset-0 top-10 overflow-hidden transition-opacity duration-300" style={{ opacity: activeStep === 0 ? 1 : 0 }}>
                    {activeStep === 0 && <AnimatedStep01 />}
                  </div>

                  <div className="absolute inset-0 top-10 overflow-hidden transition-opacity duration-300" style={{ opacity: activeStep === 1 ? 1 : 0 }}>
                    {activeStep === 1 && <AnimatedStep02 />}
                  </div>

                  <div className="absolute inset-0 top-10 overflow-hidden transition-opacity duration-300" style={{ opacity: activeStep === 2 ? 1 : 0 }}>
                    {activeStep === 2 && <AnimatedStep03 />}
                  </div>

                  <div className="absolute inset-0 top-10 overflow-hidden transition-opacity duration-300" style={{ opacity: activeStep === 3 ? 1 : 0 }}>
                    {activeStep === 3 && <AnimatedStep04 />}
                  </div>

                  <div className="absolute inset-0 top-10 overflow-hidden transition-opacity duration-300" style={{ opacity: activeStep === 4 ? 1 : 0 }}>
                    {activeStep === 4 && <AnimatedStep05 />}
                  </div>

                  <div className="absolute inset-0 top-10 overflow-hidden transition-opacity duration-300" style={{ opacity: activeStep === 5 ? 1 : 0 }}>
                    {activeStep === 5 && <AnimatedStep06 />}
                  </div>

                  <div className="absolute inset-0 top-10 overflow-hidden transition-opacity duration-300" style={{ opacity: activeStep === 6 ? 1 : 0 }}>
                    {activeStep === 6 && <AnimatedStep07 />}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    onClick={() => {
                      setIsTransitioning(true);
                      setTimeout(() => {
                        setActiveStep(null);
                        setIsTransitioning(false);
                      }, 300);
                    }}
                    className="text-gold text-[14px] font-light flex items-center gap-2 hover:gap-3 transition-all duration-300 group"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
                  >
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                    </svg>
                    Back
                  </button>

                  {activeStep === 0 && (
                    <p className="text-center mt-4 text-[14px] font-light" style={{ color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }}>
                      Every visitor lands on a website that reflects the quality of your practice before you say a word.
                    </p>
                  )}
                  {activeStep === 1 && (
                    <p className="text-center mt-4 text-[14px] font-light" style={{ color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }}>
                      The moment someone arrives, they are greeted professionally and immediately, at any hour of the day.
                    </p>
                  )}
                  {activeStep === 2 && (
                    <p className="text-center mt-4 text-[14px] font-light" style={{ color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }}>
                      Within seconds the agent understands what the visitor needs and routes them to the right conversation flow.
                    </p>
                  )}
                  {activeStep === 3 && (
                    <p className="text-center mt-4 text-[14px] font-light" style={{ color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }}>
                      Processing times, document requirements, eligibility questions — answered automatically before they reach your desk.
                    </p>
                  )}
                  {activeStep === 4 && (
                    <p className="text-center mt-4 text-[14px] font-light" style={{ color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }}>
                      A short series of questions determines whether this client is a fit, so every consultation on your calendar is worth your time.
                    </p>
                  )}
                  {activeStep === 5 && (
                    <p className="text-center mt-4 text-[14px] font-light" style={{ color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }}>
                      Qualified clients book directly into your calendar. No back and forth. No manual coordination required.
                    </p>
                  )}
                  {activeStep === 6 && (
                    <p className="text-center mt-4 text-[14px] font-light" style={{ color: '#6B7280', fontFamily: 'Inter, system-ui, sans-serif' }}>
                      Every Monday morning you receive a full summary — inquiries received, leads qualified, consultations booked. Full visibility, zero extra work.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-0">
              {[
                { num: '01', title: 'First Impression' },
                { num: '02', title: 'AI Agent Activates' },
                { num: '03', title: 'Situation Identified' },
                { num: '04', title: 'Questions Answered' },
                { num: '05', title: 'Lead Qualified' },
                { num: '06', title: 'Consultation Booked' },
                { num: '07', title: 'Weekly Summary Delivered' },
              ].map((step, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => {
                      setActiveStep(index);
                      setIsTransitioning(false);
                    }, 300);
                  }}
                  className={`py-6 px-8 border-l-2 cursor-pointer transition-all duration-300 ${
                    activeStep === index
                      ? 'border-gold'
                      : 'border-transparent'
                  }`}
                  style={{ opacity: activeStep === null || activeStep === index ? 1 : 0.4 }}
                >
                  <div className="flex items-center gap-6">
                    <span
                      className="text-[11px]"
                      style={{
                        color: activeStep === index ? '#B8972A' : '#9ca3af',
                        letterSpacing: '0.1em',
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontWeight: 300
                      }}
                    >
                      {step.num}
                    </span>
                    <h3
                      className="text-[15px] transition-all duration-300"
                      style={{
                        color: '#0D1B2A',
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontWeight: activeStep === index ? 700 : 300
                      }}
                    >
                      {step.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


      <section
        id="about"
        className={`py-20 px-8 transition-all duration-1000 delay-500 ${visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        style={{ background: '#FFFFFF' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <p className="text-gold text-[10px] uppercase mb-8 font-normal" style={{ letterSpacing: '0.15em' }}>ABOUT SUMMIS</p>
            <h2 className="text-[52px] font-light leading-tight tracking-tight max-w-4xl mx-auto" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#0D1B2A', fontWeight: 300 }}>
              Built for lawyers that serve what matters most.
            </h2>
          </div>

          <div className="flex gap-20 items-start mt-20">
            <div className="w-[60%] max-w-[720px] space-y-8">
              <p className="text-[20px] font-normal leading-[1.6]" style={{ color: '#0D1B2A' }}>
                That journey deserves a clear path forward.
              </p>
              <p className="text-[15px] font-normal leading-[1.7]" style={{ color: '#0D1B2A' }}>
                For the people seeking immigration legal help, finding the right lawyer is one of the most important steps in building a life in a new country. The quality of that first connection matters more than most firms realize.
              </p>
              <p className="text-[15px] font-normal leading-[1.7]" style={{ color: '#0D1B2A' }}>
                Summis was founded on the belief that the connection between an immigration client and the right legal counsel should never be lost to timing, process, or a missed message. We build intelligent intake systems exclusively for immigration law firms across Ontario, ensuring that every person who reaches out is met with the responsiveness their situation deserves.
              </p>
              <p className="text-[15px] font-normal text-gold leading-[1.7] mt-6">
                The legal expertise already exists in the firms we work with. We are here to make sure it reaches the people who need it.
              </p>
            </div>

            <div className="w-[40%] space-y-10">
              <div className="border-l border-gold/40 pl-8">
                <h3 className="text-[16px] font-medium mb-3" style={{ color: '#0D1B2A' }}>Immigration Only</h3>
                <p className="text-[14px] font-normal leading-[1.6]" style={{ color: '#0D1B2A' }}>One industry. One focus. Every system reflects deep expertise.</p>
              </div>

              <div className="border-l border-gold/40 pl-8">
                <h3 className="text-[16px] font-medium mb-3" style={{ color: '#0D1B2A' }}>Built to Last</h3>
                <p className="text-[14px] font-normal leading-[1.6]" style={{ color: '#0D1B2A' }}>Ongoing monitoring and weekly reporting on real intake data.</p>
              </div>

              <div className="border-l border-gold/40 pl-8">
                <h3 className="text-[16px] font-medium mb-3" style={{ color: '#0D1B2A' }}>Your Firm, Your System</h3>
                <p className="text-[14px] font-normal leading-[1.6]" style={{ color: '#0D1B2A' }}>Mapped to your process, not a generic template.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className={`py-20 px-8 transition-all duration-1000 delay-700 ${visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        style={{ background: '#FFFFFF' }}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-[52px] font-light mb-6 text-center leading-[1.2] tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 300, color: '#0D1B2A' }}>
            Ready to work smarter?
          </h2>
          <p className="text-[16px] mb-16 text-center font-normal" style={{ color: '#0D1B2A' }}>
            Get in touch — we respond within 24 hours.
          </p>
          <form className="space-y-4 max-w-[560px] mx-auto">
            <div>
              <label className="block text-[13px] font-normal mb-3" style={{ letterSpacing: '0.02em', color: '#0D1B2A' }}>Full Name</label>
              <input type="text" className="w-full px-5 h-[52px] border focus:outline-none focus:border-gold/40 transition-colors font-normal" style={{ borderRadius: '1px', background: '#FDFCFA', borderColor: '#E8E2D6', color: '#0D1B2A' }} placeholder="John Smith" />
            </div>
            <div>
              <label className="block text-[13px] font-normal mb-3" style={{ letterSpacing: '0.02em', color: '#0D1B2A' }}>Law Firm Name</label>
              <input type="text" className="w-full px-5 h-[52px] border focus:outline-none focus:border-gold/40 transition-colors font-normal" style={{ borderRadius: '1px', background: '#FDFCFA', borderColor: '#E8E2D6', color: '#0D1B2A' }} placeholder="Smith Immigration Law" />
            </div>
            <div>
              <label className="block text-[13px] font-normal mb-3" style={{ letterSpacing: '0.02em', color: '#0D1B2A' }}>Email</label>
              <input type="email" className="w-full px-5 h-[52px] border focus:outline-none focus:border-gold/40 transition-colors font-normal" style={{ borderRadius: '1px', background: '#FDFCFA', borderColor: '#E8E2D6', color: '#0D1B2A' }} placeholder="john@smithlaw.ca" />
            </div>
            <div>
              <label className="block text-[13px] font-normal mb-3" style={{ letterSpacing: '0.02em', color: '#0D1B2A' }}>Phone</label>
              <input type="tel" className="w-full px-5 h-[52px] border focus:outline-none focus:border-gold/40 transition-colors font-normal" style={{ borderRadius: '1px', background: '#FDFCFA', borderColor: '#E8E2D6', color: '#0D1B2A' }} placeholder="+1 (416) 555-0000" />
            </div>
            <button className="w-full bg-gold hover:bg-gold-dark font-medium h-[52px] transition-all duration-200 text-sm uppercase mt-8" style={{ borderRadius: '2px', letterSpacing: '0.1em', color: '#0D1B2A' }}>
              Send Message
            </button>
          </form>
          <Footer />
        </div>
      </section>
    </div>
  );
}
