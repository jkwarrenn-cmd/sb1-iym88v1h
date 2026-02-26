import { useEffect, useState } from 'react';

export default function AnimatedStep03() {
  const [showOption1, setShowOption1] = useState(false);
  const [showOption2, setShowOption2] = useState(false);
  const [showOption3, setShowOption3] = useState(false);

  useEffect(() => {
    const startAnimation = () => {
      setShowOption1(false);
      setShowOption2(false);
      setShowOption3(false);

      setTimeout(() => setShowOption1(true), 0);
      setTimeout(() => setShowOption2(true), 250);
      setTimeout(() => setShowOption3(true), 500);
    };

    startAnimation();
    const loopInterval = setInterval(startAnimation, 4000);

    return () => clearInterval(loopInterval);
  }, []);

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex items-center justify-center px-10">
      <div className="w-full space-y-3">
        <div
          className="transition-all duration-300"
          style={{
            transform: showOption1 ? 'translateY(0)' : 'translateY(15px)',
            opacity: showOption1 ? 1 : 0,
          }}
        >
          <button
            className="w-full text-left px-5 py-4"
            style={{
              border: '1.5px solid #1a1a2e',
              backgroundColor: 'white',
              borderRadius: '10px',
              color: '#0D1B2A',
              fontSize: '14px',
              fontWeight: 700,
              height: '56px',
            }}
          >
            Work Permit
          </button>
        </div>

        <div
          className="transition-all duration-300"
          style={{
            transform: showOption2 ? 'translateY(0)' : 'translateY(15px)',
            opacity: showOption2 ? 1 : 0,
          }}
        >
          <button
            className="w-full text-left px-5 py-4"
            style={{
              border: '1.5px solid #1a1a2e',
              backgroundColor: 'white',
              borderRadius: '10px',
              color: '#0D1B2A',
              fontSize: '14px',
              fontWeight: 700,
              height: '56px',
            }}
          >
            Family Sponsorship
          </button>
        </div>

        <div
          className="transition-all duration-300"
          style={{
            transform: showOption3 ? 'translateY(0)' : 'translateY(15px)',
            opacity: showOption3 ? 1 : 0,
          }}
        >
          <button
            className="w-full text-left px-5 py-4"
            style={{
              border: '1.5px solid #1a1a2e',
              backgroundColor: 'white',
              borderRadius: '10px',
              color: '#0D1B2A',
              fontSize: '14px',
              fontWeight: 700,
              height: '56px',
            }}
          >
            Something Else
          </button>
        </div>
      </div>
    </div>
  );
}
