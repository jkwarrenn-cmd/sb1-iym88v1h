import { useEffect, useState } from 'react';

export default function AnimatedStep01() {
  const [showBar1, setShowBar1] = useState(false);
  const [showBar2, setShowBar2] = useState(false);
  const [showBar3, setShowBar3] = useState(false);

  useEffect(() => {
    const startAnimation = () => {
      setShowBar1(false);
      setShowBar2(false);
      setShowBar3(false);

      setTimeout(() => setShowBar1(true), 0);
      setTimeout(() => setShowBar2(true), 400);
      setTimeout(() => setShowBar3(true), 800);
    };

    startAnimation();
    const loopInterval = setInterval(startAnimation, 4000);

    return () => clearInterval(loopInterval);
  }, []);

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex items-center justify-center">
      <div className="w-full flex flex-col items-center px-12 space-y-5">
        <div
          className="transition-opacity duration-[350ms]"
          style={{
            width: '70%',
            height: '20px',
            backgroundColor: '#e2e8f0',
            borderRadius: '6px',
            opacity: showBar1 ? 1 : 0,
          }}
        />
        <div
          className="transition-opacity duration-[350ms]"
          style={{
            width: '50%',
            height: '14px',
            backgroundColor: '#e2e8f0',
            borderRadius: '6px',
            opacity: showBar2 ? 1 : 0,
          }}
        />
        <div
          className="flex gap-3 transition-opacity duration-[350ms]"
          style={{ opacity: showBar3 ? 1 : 0 }}
        >
          <div
            style={{
              width: '100px',
              height: '36px',
              backgroundColor: '#e2e8f0',
              borderRadius: '6px',
            }}
          />
          <div
            style={{
              width: '100px',
              height: '36px',
              backgroundColor: '#e2e8f0',
              borderRadius: '6px',
            }}
          />
        </div>
      </div>
    </div>
  );
}
