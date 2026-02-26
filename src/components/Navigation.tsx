import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

interface NavigationProps {
  scrolled: boolean;
  onSectionClick?: (id: string) => void;
}

export default function Navigation({ scrolled, onSectionClick }: NavigationProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNavClick = (section: string) => {
    if (isHome && onSectionClick) {
      onSectionClick(section);
    } else {
      window.location.href = `/#${section}`;
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md border-b' : ''}`} style={{ background: scrolled ? 'rgba(247, 247, 245, 0.98)' : '#F7F7F5', borderColor: scrolled ? 'rgba(184, 151, 42, 0.2)' : 'transparent', marginTop: '-8px', height: '72px' }}>
      <div className="max-w-7xl mx-auto px-8 py-4 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <Logo />
        </Link>
        <div className="hidden md:flex items-center gap-12">
          <button
            onClick={() => handleNavClick('hero')}
            className="hover:text-gold transition-colors text-[13px] font-light tracking-wide"
            style={{ letterSpacing: '0.03em', color: '#0D1B2A' }}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('solution')}
            className="hover:text-gold transition-colors text-[13px] font-light tracking-wide"
            style={{ letterSpacing: '0.03em', color: '#0D1B2A' }}
          >
            Solutions
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="hover:text-gold transition-colors text-[13px] font-light tracking-wide"
            style={{ letterSpacing: '0.03em', color: '#0D1B2A' }}
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="hover:text-gold transition-colors text-[13px] font-light tracking-wide"
            style={{ letterSpacing: '0.03em', color: '#0D1B2A' }}
          >
            Contact
          </button>
        </div>
        <button
          onClick={() => handleNavClick('contact')}
          className="bg-gold hover:bg-gold-dark font-medium px-8 py-3 transition-all duration-200 text-[12px] uppercase"
          style={{ borderRadius: '2px', letterSpacing: '0.1em', color: '#0D1B2A' }}
        >
          Book a Call
        </button>
      </div>
    </nav>
  );
}
