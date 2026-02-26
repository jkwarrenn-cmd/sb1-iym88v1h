import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t mt-32 pt-20 pb-12" style={{ borderColor: 'rgba(184, 151, 42, 0.2)' }}>
      <div className="grid grid-cols-4 gap-16 mb-16 max-w-5xl mx-auto">
        <div>
          <h3 className="text-gold text-[10px] uppercase mb-5 font-normal" style={{ letterSpacing: '0.15em' }}>Solutions</h3>
          <ul className="space-y-3 text-[13px] font-normal">
            <li>
              <a href="#" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                AI Intake Systems
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                Website Design
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                Workflow Automation
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-gold text-[10px] uppercase mb-5 font-normal" style={{ letterSpacing: '0.15em' }}>Company</h3>
          <ul className="space-y-3 text-[13px] font-normal">
            <li>
              <Link to="/about" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                About
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                Book a Call
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-gold text-[10px] uppercase mb-5 font-normal" style={{ letterSpacing: '0.15em' }}>Legal</h3>
          <ul className="space-y-3 text-[13px] font-normal">
            <li>
              <Link to="/privacy" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-gold text-[10px] uppercase mb-5 font-normal" style={{ letterSpacing: '0.15em' }}>Social</h3>
          <ul className="space-y-3 text-[13px] font-normal">
            <li>
              <a href="#" className="hover:text-gold transition-colors" style={{ color: '#0D1B2A' }}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center text-[13px] font-normal" style={{ color: '#0D1B2A' }}>
        © 2026 Summis. Toronto, Ontario.
      </div>
    </footer>
  );
}
