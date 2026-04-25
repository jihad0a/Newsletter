import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholderSrc?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
}

export const ProgressiveImage: React.FC<ProgressiveImageProps> = ({
  src,
  alt,
  className = "",
  placeholderSrc,
  objectFit = 'cover'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string | null>(null);

  useEffect(() => {
    // Reset state when src changes
    setIsLoaded(false);
    
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setCurrentSrc(src);
      setIsLoaded(true);
    };
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Placeholder / Blur-up */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-0 bg-surface-container-high"
          >
            {placeholderSrc ? (
              <img
                src={placeholderSrc}
                alt={alt}
                className={`w-full h-full object-${objectFit} filter blur-xl scale-110`}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-surface-container-high to-surface-container animate-pulse" />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Image */}
      {currentSrc && (
        <motion.img
          src={currentSrc}
          alt={alt}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ 
            opacity: isLoaded ? 1 : 0,
            scale: isLoaded ? 1 : 1.05
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full h-full object-${objectFit} ${isLoaded ? 'relative' : 'absolute inset-0'}`}
          onLoad={() => setIsLoaded(true)}
        />
      )}
    </div>
  );
};
