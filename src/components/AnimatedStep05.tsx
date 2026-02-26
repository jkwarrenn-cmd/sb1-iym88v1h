import { useEffect, useState } from 'react';

export default function AnimatedStep05() {
  const [showRow1, setShowRow1] = useState(false);
  const [showCheck1, setShowCheck1] = useState(false);
  const [showRow2, setShowRow2] = useState(false);
  const [showCheck2, setShowCheck2] = useState(false);
  const [showRow3, setShowRow3] = useState(false);
  const [showCheck3, setShowCheck3] = useState(false);

  useEffect(() => {
    const startAnimation = () => {
      setShowRow1(false);
      setShowCheck1(false);
      setShowRow2(false);
      setShowCheck2(false);
      setShowRow3(false);
      setShowCheck3(false);

      setTimeout(() => {
        setShowRow1(true);
        setTimeout(() => setShowCheck1(true), 600);
      }, 0);

      setTimeout(() => {
        setShowRow2(true);
        setTimeout(() => setShowCheck2(true), 600);
      }, 700);

      setTimeout(() => {
        setShowRow3(true);
        setTimeout(() => setShowCheck3(true), 600);
      }, 1400);
    };

    startAnimation();
    const loopInterval = setInterval(startAnimation, 5000);

    return () => clearInterval(loopInterval);
  }, []);

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex items-center justify-center px-10">
      <div className="w-full space-y-6">
        <div
          className="transition-all duration-300"
          style={{
            opacity: showRow1 ? 1 : 0,
          }}
        >
          <div className="flex items-center justify-between">
            <p className="text-[14px]" style={{ color: '#0D1B2A' }}>
              Are you currently in Canada?
            </p>
            <div
              className="transition-opacity duration-300"
              style={{ opacity: showCheck1 ? 1 : 0 }}
            >
              <span style={{ color: '#16a34a', fontSize: '18px', fontWeight: 700 }}>✓</span>
            </div>
          </div>
        </div>

        <div
          className="transition-all duration-300"
          style={{
            opacity: showRow2 ? 1 : 0,
          }}
        >
          <div className="flex items-center justify-between">
            <p className="text-[14px]" style={{ color: '#0D1B2A' }}>
              Do you have a job offer?
            </p>
            <div
              className="transition-opacity duration-300"
              style={{ opacity: showCheck2 ? 1 : 0 }}
            >
              <span style={{ color: '#16a34a', fontSize: '18px', fontWeight: 700 }}>✓</span>
            </div>
          </div>
        </div>

        <div
          className="transition-all duration-300"
          style={{
            opacity: showRow3 ? 1 : 0,
          }}
        >
          <div className="flex items-center justify-between">
            <p className="text-[14px]" style={{ color: '#0D1B2A' }}>
              When do you need to start?
            </p>
            <div
              className="transition-opacity duration-300"
              style={{ opacity: showCheck3 ? 1 : 0 }}
            >
              <span style={{ color: '#16a34a', fontSize: '18px', fontWeight: 700 }}>✓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
