import React from 'react';

interface SparkleButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  icon?: React.ReactNode;
}

export const SparkleButton: React.FC<SparkleButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  disabled = false,
  type = "button",
  icon
}) => {
  const textString = typeof children === 'string' ? children : '';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`editorial-btn-container ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="btn-inner">
        {icon && <span className="btn-icon">{icon}</span>}
        <span className="btn-text" aria-hidden={!!textString}>
          {textString ? textString.split('').map((char, i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          )) : children}
        </span>
        {textString && <span className="sr-only">{textString}</span>}
      </div>
      
      <style>{`
        .editorial-btn-container {
          --brand-yellow: #F59E0B;
          --on-primary: #131313;
          --radius: 9999px;
          --transition: 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          --btn-pad-y: 1.2rem;
          --btn-pad-x: 2.5rem;
          --btn-min-h: 60px;
          
          cursor: pointer;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--btn-pad-y) var(--btn-pad-x);
          background-color: var(--brand-yellow);
          border: 2px solid #131313;
          border-radius: var(--radius);
          transition: all var(--transition);
          width: 100%;
          min-height: var(--btn-min-h);
          box-shadow: 0 4px 0px 0px #131313;
          overflow: hidden;
          outline: none;
        }

        .editorial-btn-container:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 0px 0px #131313;
          background-color: #fbbf24;
        }

        .editorial-btn-container:active:not(:disabled) {
          transform: translateY(2px);
          box-shadow: 0 0px 0px 0px #131313;
        }

        .btn-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          z-index: 1;
        }

        .btn-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--on-primary);
          transition: transform var(--transition);
        }

        .editorial-btn-container:hover .btn-icon {
          transform: scale(1.1) rotate(-8deg);
        }

        .btn-text {
          font-family: var(--font-headline);
          font-weight: 900;
          font-size: 0.85rem;
          letter-spacing: 0.15em;
          color: var(--on-primary);
          text-transform: uppercase;
          display: flex;
        }

        .btn-text span {
          display: inline-block;
          animation: floating-wave 2.2s ease-in-out infinite calc(var(--i) * 0.08s);
          will-change: transform;
        }

        @keyframes floating-wave {
          0%, 100% { transform: translateY(0) rotate(0); }
          25% { transform: translateY(-5px) rotate(-2deg); }
          75% { transform: translateY(2px) rotate(1deg); }
        }

        .editorial-btn-container:hover .btn-text span {
          animation-duration: 0.8s;
          color: #000;
        }
      `}</style>
    </button>
  );
};
