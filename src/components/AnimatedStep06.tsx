import { useEffect, useState } from 'react';

export default function AnimatedStep06() {
  const [showCard, setShowCard] = useState(false);
  const [drawCheck, setDrawCheck] = useState(false);
  const [showConfirmed, setShowConfirmed] = useState(false);
  const [showDate, setShowDate] = useState(false);

  useEffect(() => {
    const startAnimation = () => {
      setShowCard(false);
      setDrawCheck(false);
      setShowConfirmed(false);
      setShowDate(false);

      setTimeout(() => {
        setShowCard(true);
        setTimeout(() => setDrawCheck(true), 100);
        setTimeout(() => setShowConfirmed(true), 600);
        setTimeout(() => setShowDate(true), 1000);
      }, 0);
    };

    startAnimation();
    const loopInterval = setInterval(startAnimation, 4500);

    return () => clearInterval(loopInterval);
  }, []);

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex items-center justify-center px-10">
      <div
        className="text-center transition-all duration-[350ms] p-8"
        style={{
          width: '80%',
          maxWidth: '400px',
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          transform: showCard ? 'translateY(0)' : 'translateY(30px)',
          opacity: showCard ? 1 : 0,
        }}
      >
        <div className="relative mx-auto mb-6" style={{ width: '48px', height: '48px' }}>
          <svg
            className="w-full h-full"
            viewBox="0 0 48 48"
            style={{
              transform: 'rotate(-90deg)',
            }}
          >
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2"
              strokeDasharray="138"
              strokeDashoffset={drawCheck ? 0 : 138}
              style={{
                transition: 'stroke-dashoffset 500ms ease-out',
              }}
            />
          </svg>
          <div
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
            style={{
              opacity: drawCheck ? 1 : 0,
              transitionDelay: '250ms',
            }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="#16a34a"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <p
          className="text-[16px] mb-3 transition-opacity duration-[400ms]"
          style={{
            color: '#0D1B2A',
            fontWeight: 600,
            opacity: showConfirmed ? 1 : 0,
          }}
        >
          Consultation Confirmed
        </p>

        <p
          className="text-[14px] transition-opacity duration-[400ms]"
          style={{
            color: '#6B7280',
            opacity: showDate ? 1 : 0,
          }}
        >
          March 15, 2026 at 2:00 PM
        </p>
      </div>
    </div>
  );
}
