import React from 'react';

interface LiquidButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({ 
  children, 
  onClick, 
  className = "",
  type = "button"
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`liquid-container ${className}`}
    >
      <div className="liquid-bg">
        <span className="liquid-text">{children}</span>
      </div>
      <div className="liquid-drops">
        <div className="drop drop1"></div>
        <div className="drop drop2"></div>
        <div className="drop drop3"></div>
      </div>

      <svg style={{ visibility: 'hidden', position: 'absolute', width: 0, height: 0 }} xmlns="http://www.w3.org/2000/svg" version="1.1">
        <defs>
          <filter id="liquid-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="liquid-filter" />
            <feComposite in="SourceGraphic" in2="liquid-filter" operator="atop" />
          </filter>
        </defs>
      </svg>

      <style>{`
        .liquid-container {
          --primary: #F59E0B;
          text-align: center;
          display: flex;
          justify-content: center;
          width: 100%;
          position: relative;
          border: none;
          cursor: pointer;
          background-color: transparent;
          transition: transform 0.2s ease;
        }

        .liquid-container:hover {
          transform: translateY(-2px);
        }

        .liquid-bg {
          border-radius: 9999px;
          padding: var(--liquid-pad-y, 12px) var(--liquid-pad-x, 24px);
          z-index: 2;
          width: 100%;
          color: black;
          font-family: var(--font-headline);
          font-weight: 900;
          font-size: 10px;
          letter-spacing: 3px;
          text-transform: uppercase;
          background-color: var(--primary);
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
        }

        .liquid-container:hover .liquid-bg {
          background-color: var(--primary);
          filter: brightness(1.1);
          color: black;
          box-shadow: 0 0 20px rgba(245, 158, 11, 0.4);
        }

        .liquid-drops {
          filter: url("#liquid-filter");
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          right: 0;
          z-index: 1;
          opacity: 0.6;
          transition: opacity 0.3s ease;
        }

        .liquid-container:hover .liquid-drops {
          opacity: 1;
        }

        .drop {
          width: 24px;
          height: 32px;
          border-radius: 50%;
          position: absolute;
          left: 0;
          right: 0;
          top: 20px;
          margin: auto;
          background-color: var(--primary);
        }

        .drop1 {
          width: 90%;
          height: 20px;
          top: 10px;
          border-radius: 20px;
        }

        .drop2 {
          animation: drop-anim 1.5s cubic-bezier(1, 0.19, 0.66, 0.12) infinite;
        }

        .drop3 {
          animation: drop-anim 1.5s cubic-bezier(1, 0.19, 0.66, 0.12) 0.7s infinite;
        }

        @keyframes drop-anim {
          0% { top: 20px; opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100px; opacity: 0; }
        }

        .liquid-text {
          position: relative;
          z-index: 3;
        }
      `}</style>
    </button>
  );
};
