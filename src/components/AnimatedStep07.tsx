import { useEffect, useState } from 'react';

export default function AnimatedStep07() {
  const [showStat1, setShowStat1] = useState(false);
  const [showStat2, setShowStat2] = useState(false);
  const [showStat3, setShowStat3] = useState(false);
  const [inquiries, setInquiries] = useState(0);
  const [qualified, setQualified] = useState(0);
  const [booked, setBooked] = useState(0);

  useEffect(() => {
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const animateCount = (start: number, end: number, duration: number, setter: (val: number) => void) => {
      const startTime = Date.now();
      const tick = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOut(progress);
        const current = Math.round(start + (end - start) * easedProgress);
        setter(current);
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };
      tick();
    };

    const startAnimation = () => {
      setShowStat1(false);
      setShowStat2(false);
      setShowStat3(false);
      setInquiries(0);
      setQualified(0);
      setBooked(0);

      setTimeout(() => {
        setShowStat1(true);
        animateCount(0, 14, 1000, setInquiries);
      }, 0);

      setTimeout(() => {
        setShowStat2(true);
        animateCount(0, 9, 1000, setQualified);
      }, 300);

      setTimeout(() => {
        setShowStat3(true);
        animateCount(0, 6, 1000, setBooked);
      }, 600);
    };

    startAnimation();
    const loopInterval = setInterval(startAnimation, 5000);

    return () => clearInterval(loopInterval);
  }, []);

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex items-center justify-center px-8">
      <div className="w-full grid grid-cols-3 gap-8">
        <div
          className="text-center transition-opacity duration-[250ms]"
          style={{ opacity: showStat1 ? 1 : 0 }}
        >
          <div
            className="text-[36px] mb-1"
            style={{ color: '#0f1b2d', fontWeight: 700 }}
          >
            {inquiries}
          </div>
          <div
            className="text-[12px] uppercase"
            style={{ color: '#9ca3af', letterSpacing: '0.08em' }}
          >
            Inquiries
          </div>
        </div>

        <div
          className="text-center transition-opacity duration-[250ms]"
          style={{ opacity: showStat2 ? 1 : 0 }}
        >
          <div
            className="text-[36px] mb-1"
            style={{ color: '#0f1b2d', fontWeight: 700 }}
          >
            {qualified}
          </div>
          <div
            className="text-[12px] uppercase"
            style={{ color: '#9ca3af', letterSpacing: '0.08em' }}
          >
            Qualified Leads
          </div>
        </div>

        <div
          className="text-center transition-opacity duration-[250ms]"
          style={{ opacity: showStat3 ? 1 : 0 }}
        >
          <div
            className="text-[36px] mb-1"
            style={{ color: '#0f1b2d', fontWeight: 700 }}
          >
            {booked}
          </div>
          <div
            className="text-[12px] uppercase"
            style={{ color: '#9ca3af', letterSpacing: '0.08em' }}
          >
            Consultations Booked
          </div>
        </div>
      </div>
    </div>
  );
}
