import React from 'react';

interface ToggleSwitchProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ 
  label, 
  checked, 
  onChange, 
  className = "" 
}) => {
  return (
    <div className={`skeuo-toggle-container ${className}`}>
      <label className="toggle">
        <input 
          type="checkbox" 
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
        />
        <div className="button"></div>
        <div className="label">{label || (checked ? 'ON' : 'OFF')}</div>
      </label>

      <style>{`
        .skeuo-toggle-container {
          display: flex;
          justify-content: center;
          align-items: center;
          --brand: #F59E0B;
        }

        .toggle {
          box-shadow:
            inset 0 0 15px 5px rgba(0, 0, 0, 0.4),
            inset 0 2px 1px 1px rgba(255, 255, 255, 0.1),
            inset 0 -2px 1px 0 rgba(0, 0, 0, 0.5);
          border-radius: 12px;
          background: #1a1a1a;
          position: relative;
          height: 80px;
          width: 80px;
          cursor: pointer;
          display: inline-block;
        }

        .toggle:before {
          box-shadow: 0 0 10px 4px var(--brand);
          border-radius: 50%;
          background: var(--brand);
          position: absolute;
          opacity: 0;
          content: "";
          height: 60%;
          width: 60%;
          left: 20%;
          top: 20%;
          transition: opacity 0.3s ease;
          z-index: 0;
        }

        .toggle:has(input:checked):before {
          opacity: 0.2;
        }

        .toggle .button {
          filter: blur(0.5px);
          transition: all 300ms cubic-bezier(0.23, 1, 0.32, 1);
          box-shadow:
            0 8px 15px -4px rgba(0, 0, 0, 0.7),
            inset 0 -2px 3px -1px rgba(0, 0, 0, 0.4),
            0 -4px 10px -1px rgba(255, 255, 255, 0.05),
            inset 0 2px 3px -1px rgba(255, 255, 255, 0.05);
          border-radius: 50%;
          position: absolute;
          background: #222;
          display: block;
          height: 60px;
          width: 60px;
          left: 10px;
          top: 10px;
          z-index: 2;
        }

        .toggle .label {
          transition: all 300ms ease-out;
          text-shadow: 1px 1px 2px black;
          line-height: 80px;
          text-align: center;
          position: absolute;
          font-weight: 900;
          font-family: var(--font-headline);
          font-size: 10px;
          letter-spacing: 1px;
          display: block;
          opacity: 0.6;
          height: 100%;
          width: 100%;
          color: white;
          z-index: 3;
        }

        .toggle input {
          opacity: 0;
          position: absolute;
          cursor: pointer;
          z-index: 10;
          height: 100%;
          width: 100%;
          left: 0;
          top: 0;
        }

        .toggle input:active ~ .button {
          box-shadow:
            0 4px 10px -4px rgba(0, 0, 0, 0.8),
            inset 0 4px 10px 0 rgba(0, 0, 0, 0.6);
          transform: scale(0.95);
        }

        .toggle input:checked ~ .button {
          background: #2a2a2a;
          box-shadow:
            0 8px 15px -4px rgba(0, 0, 0, 0.7),
            inset 0 0 10px 2px var(--brand);
        }

        .toggle input:checked ~ .label {
          color: var(--brand);
          opacity: 1;
        }
      `}</style>
    </div>
  );
};
