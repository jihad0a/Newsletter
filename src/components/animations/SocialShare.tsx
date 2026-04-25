import React, { useState } from 'react';
import { Share2, Instagram, MessageCircle, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Magnetic } from './Magnetic';

interface SocialShareProps {
  url?: string;
  title?: string;
  className?: string;
}

export const SocialShare: React.FC<SocialShareProps> = ({ 
  url,
  title = "Check this out on StyTab!",
  className = "" 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const currentUrl = url ?? (typeof window !== 'undefined' ? window.location.href : '');

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          url: currentUrl,
        });
      } catch (err) {
        console.error("Error sharing:", err);
        setIsOpen(!isOpen);
      }
    } else {
      setIsOpen(!isOpen);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = {
    instagram: 'https://www.instagram.com/sty.tab/',
    whatsapp: `https://wa.me/8801632181321?text=${encodeURIComponent(`${title} ${currentUrl}`)}`
  };

  return (
    <div className={`social-share-group relative ${className}`}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: -80, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute left-1/2 -translate-x-1/2 bg-surface-container p-3 rounded-2xl shadow-2xl flex gap-4 z-50 border border-on-surface/5 backdrop-blur-md"
          >
            <Magnetic distance={20}>
              <a href={shareLinks.instagram} target="_blank" rel="noopener noreferrer" 
                 className="social-tool-icon hover:bg-[#E1306C] hover:text-white transition-all transform hover:scale-110">
                <Instagram size={20} />
              </a>
            </Magnetic>

            <Magnetic distance={20}>
              <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" 
                 className="social-tool-icon hover:bg-[#25D366] hover:text-white transition-all transform hover:scale-110">
                <MessageCircle size={20} />
              </a>
            </Magnetic>

            <Magnetic distance={20}>
              <button 
                onClick={copyToClipboard}
                className="social-tool-icon hover:bg-primary hover:text-on-primary transition-all transform hover:scale-110"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </Magnetic>
            
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-surface-container" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        onClick={handleShare}
        whileTap={{ scale: 0.95 }}
        className="share-main-btn group relative overflow-hidden"
      >
        <div className="share-btn-content relative z-10">
          <span className="text-primary font-headline font-black text-[10px] tracking-[0.2em] uppercase transition-all group-hover:tracking-[0.3em]">SHARE EDITORIAL</span>
          <Share2 size={16} className="text-primary group-hover:rotate-12 transition-transform" />
        </div>
      </motion.button>

      <style>{`
        .share-main-btn {
          background: #131313;
          border: 1px solid rgba(245, 158, 11, 0.2);
          padding: 16px 24px;
          border-radius: 9999px;
          cursor: pointer;
          width: 100%;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        .share-main-btn:hover {
          transform: translateY(-2px);
          background: #1a1a1a;
          border-color: #F59E0B;
        }

        .share-btn-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .social-tool-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: white;
          color: black;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          border: none;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};
