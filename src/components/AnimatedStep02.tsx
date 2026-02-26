import { useEffect, useState } from 'react';

export default function AnimatedStep02() {
  const [showBubble, setShowBubble] = useState(false);
  const [showDots, setShowDots] = useState(false);
  const [text, setText] = useState('');

  const fullText = 'Hi, I am here to help. What brings you in today?';

  useEffect(() => {
    const startAnimation = () => {
      setShowBubble(false);
      setShowDots(false);
      setText('');

      setTimeout(() => {
        setShowBubble(true);
        setShowDots(true);

        setTimeout(() => {
          setShowDots(false);

          let index = 0;
          const typeInterval = setInterval(() => {
            if (index < fullText.length) {
              setText(fullText.slice(0, index + 1));
              index++;
            } else {
              clearInterval(typeInterval);
            }
          }, 35);
        }, 1000);
      }, 0);
    };

    startAnimation();
    const loopInterval = setInterval(startAnimation, 5500);

    return () => clearInterval(loopInterval);
  }, []);

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex items-center justify-center">
      {showBubble && (
        <div
          className="rounded-2xl px-6 py-5 shadow-lg"
          style={{
            width: '80%',
            maxWidth: '450px',
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          }}
        >
          {showDots && (
            <div className="flex gap-1.5">
              <div
                className="w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: '#9CA3AF',
                  animationDelay: '0ms',
                }}
              />
              <div
                className="w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: '#9CA3AF',
                  animationDelay: '150ms',
                }}
              />
              <div
                className="w-2 h-2 rounded-full animate-bounce"
                style={{
                  backgroundColor: '#9CA3AF',
                  animationDelay: '300ms',
                }}
              />
            </div>
          )}
          {text && (
            <div className="text-[15px] leading-relaxed" style={{ color: '#0D1B2A' }}>
              {text}
              <span className="inline-block w-0.5 h-4 ml-1 bg-current animate-pulse" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
