import { useEffect, useState } from 'react';

export default function AnimatedStep04() {
  const [text, setText] = useState('');

  const fullText = 'Processing typically takes 2 to 5 months depending on your application type.';

  useEffect(() => {
    const startAnimation = () => {
      setText('');

      let index = 0;
      const typeInterval = setInterval(() => {
        if (index < fullText.length) {
          setText(fullText.slice(0, index + 1));
          index++;
        } else {
          clearInterval(typeInterval);
        }
      }, 30);
    };

    startAnimation();
    const loopInterval = setInterval(startAnimation, 4500);

    return () => clearInterval(loopInterval);
  }, []);

  return (
    <div className="absolute inset-0 bg-white overflow-hidden flex items-end pb-7 pl-7">
      <div className="w-full max-w-md">
        <p className="text-[15px] leading-relaxed" style={{ color: '#0D1B2A', fontWeight: 400 }}>
          {text}
        </p>
      </div>
    </div>
  );
}
