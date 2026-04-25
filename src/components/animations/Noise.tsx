import React from 'react';

export const Noise: React.FC = () => {
  return (
    <div className="noise-overlay" aria-hidden="true">
      <style>{`
        .noise-overlay {
          position: fixed;
          top: -100%;
          left: -100%;
          right: -100%;
          bottom: -100%;
          width: 300%;
          height: 300%;
          background-image: url("https://grainy-gradients.vercel.app/noise.svg");
          background-repeat: repeat;
          opacity: 0.05;
          pointer-events: none;
          z-index: 9999;
          animation: noise-move 0.2s infinite steps(2);
          mix-blend-mode: overlay;
        }

        @keyframes noise-move {
          0% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -5%); }
          20% { transform: translate(-10%, 5%); }
          30% { transform: translate(5%, -10%); }
          40% { transform: translate(-5%, 15%); }
          50% { transform: translate(-10%, 5%); }
          60% { transform: translate(15%, 0); }
          70% { transform: translate(0, 10%); }
          80% { transform: translate(-15%, 0); }
          90% { transform: translate(10%, 5%); }
          100% { transform: translate(5%, 0); }
        }
      `}</style>
    </div>
  );
};
