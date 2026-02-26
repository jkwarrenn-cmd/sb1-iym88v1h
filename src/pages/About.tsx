import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';

export default function About() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans" style={{ background: '#F5F0E8' }}>
      <Navigation scrolled={scrolled} />

      <div className="flex flex-col px-12 pt-32 pb-16 max-w-7xl mx-auto">
        <div className="mb-8 text-left">
          <p className="text-gold text-xs uppercase tracking-widest mb-4 font-medium">About Summis</p>
          <h1 className="text-5xl font-normal leading-tight tracking-tight" style={{ fontFamily: "'Cormorant Garamond', serif", color: '#0D1B2A' }}>
            Built for firms that serve <span className="italic font-light text-gold">what matters most.</span>
          </h1>
        </div>

        <div className="w-full border-t border-gold/30 my-8"></div>

        <div className="flex gap-16 items-start">
          <div className="w-[60%] max-w-[720px] space-y-6">
            <p className="text-2xl font-semibold leading-relaxed" style={{ color: '#0D1B2A' }}>
              That journey deserves a clear path forward.
            </p>
            <p className="text-base font-light leading-relaxed" style={{ color: '#0D1B2A' }}>
              For the people seeking immigration legal help, finding the right lawyer is one of the most important steps in building a life in a new country. The quality of that first connection matters more than most firms realize.
            </p>
            <p className="text-base font-light leading-relaxed" style={{ color: '#0D1B2A' }}>
              Summis was founded on the belief that the connection between an immigration client and the right legal counsel should never be lost to timing, process, or a missed message. We build intelligent intake systems exclusively for immigration law firms across Ontario, ensuring that every person who reaches out is met with the responsiveness their situation deserves.
            </p>
            <p className="text-base italic text-gold leading-relaxed mt-4">
              The legal expertise already exists in the firms we work with. We are here to make sure it reaches the people who need it.
            </p>
          </div>

          <div className="w-[40%] space-y-8">
            <div className="border-l-2 border-gold pl-6">
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#0D1B2A' }}>Immigration Only</h3>
              <p className="text-sm font-light" style={{ color: '#0D1B2A' }}>One industry. One focus. Every system reflects deep expertise.</p>
            </div>

            <div className="border-l-2 border-gold pl-6">
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#0D1B2A' }}>Built to Last</h3>
              <p className="text-sm font-light" style={{ color: '#0D1B2A' }}>Ongoing monitoring and weekly reporting on real intake data.</p>
            </div>

            <div className="border-l-2 border-gold pl-6">
              <h3 className="text-lg font-semibold mb-2" style={{ color: '#0D1B2A' }}>Your Firm, Your System</h3>
              <p className="text-sm font-light" style={{ color: '#0D1B2A' }}>Mapped to your process, not a generic template.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
