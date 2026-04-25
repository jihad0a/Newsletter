import React from 'react';

interface SendButtonProps {
  onClick?: (e: React.FormEvent) => void;
  status: 'idle' | 'loading' | 'success' | 'error';
  defaultText: string;
  sentText: string;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export const SendButton: React.FC<SendButtonProps> = ({ 
  status, 
  defaultText, 
  sentText, 
  className = "",
  type = "submit"
}) => {
  const isSent = status === 'success';
  const isLoading = status === 'loading';

  return (
    <button
      type={type}
      className={`send-btn ${isSent ? 'is-sent' : ''} ${className}`}
      disabled={isLoading}
    >
      <div className="state state--default">
        <div className="icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p>
          {defaultText.split('').map((char, i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties}>{char === ' ' ? '\u00A0' : char}</span>
          ))}
        </p>
      </div>
      <div className="state state--sent">
        <div className="icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p>
          {sentText.split('').map((char, i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties}>{char === ' ' ? '\u00A0' : char}</span>
          ))}
        </p>
      </div>

      <style>{`
        .send-btn {
          --primary: #F59E0B;
          --neutral-1: #1a1a1a;
          --neutral-2: #131313;
          --radius: 9999px;

          cursor: pointer;
          border-radius: var(--radius);
          border: none;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all 0.3s ease;
          width: 100%;
          padding: 20px;
          height: 60px;
          font-family: var(--font-headline);
          font-weight: 800;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          background: #1a1a1a;
          color: white;
          overflow: hidden;
        }

        .send-btn:hover {
          transform: scale(1.02);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
        }

        .send-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: var(--radius);
          border: 1.5px solid rgba(245, 158, 11, 0.3);
          z-index: 0;
          transition: all 0.4s ease;
        }

        .send-btn.is-sent {
          background: var(--primary);
          color: black;
        }

        .state {
          padding-left: 29px;
          z-index: 2;
          display: flex;
          position: relative;
          align-items: center;
          justify-content: center;
        }

        .state p {
          display: flex;
          margin: 0;
        }

        .state p span {
          display: block;
          opacity: 1;
          animation: wave 1.5s ease infinite calc(var(--i) * 0.1s);
        }

        .send-btn:hover p span {
          animation: wave 0.5s ease forwards calc(var(--i) * 0.02s);
        }

        .state--sent {
          display: none;
        }

        .send-btn.is-sent .state--default {
          display: none;
        }

        .send-btn.is-sent .state--sent {
          display: flex;
        }

        .icon {
          position: absolute;
          left: 0;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .send-btn:hover .state--default .icon {
          transform: rotate(45deg) scale(1.1);
          color: var(--primary);
        }

        @keyframes wave {
          30% { transform: translateY(4px); }
          50% { transform: translateY(-3px); color: var(--primary); }
          100% { transform: translateY(0); }
        }

        @keyframes takeOff {
          0% { opacity: 1; }
          60% { opacity: 1; transform: translateX(70px) rotate(45deg) scale(2); }
          100% { opacity: 0; transform: translateX(160px) rotate(45deg) scale(0); }
        }

        .send-btn.is-sent .state--sent span {
          animation: slideUp 0.5s ease forwards calc(var(--i) * 0.05s);
        }

        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </button>
  );
};
