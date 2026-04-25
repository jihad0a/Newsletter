import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain';
}

export const SmartImage = ({ 
  src, 
  alt, 
  className = "", 
  priority = false,
  aspectRatio = "aspect-square",
  objectFit = "cover"
}: SmartImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Reset state when src changes
    setIsLoaded(false);
    setError(false);

    if (!src) return;

    const img = new Image();
    img.src = src;
    
    const handleLoad = async () => {
      try {
        if ('decode' in img) {
          await img.decode();
        }
        if (mounted) {
          setIsLoaded(true);
        }
      } catch (e) {
        if (mounted) {
          setIsLoaded(true); // Fallback to normal load if decode fails
        }
      }
    };

    let mounted = true;

    if (img.complete) {
      handleLoad();
    } else {
      img.onload = handleLoad;
      img.onerror = () => {
        if (mounted) setError(true);
      };
    }

    return () => {
      mounted = false;
    };
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${className} bg-surface-container/50`}>
      {/* Loading Skeleton/Placeholder */}
      <AnimatePresence>
        {!isLoaded && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-br from-surface-container to-surface-container/30 animate-pulse flex items-center justify-center"
          >
            <div className="w-12 h-12 border-2 border-primary/10 border-t-primary/40 rounded-full animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error State */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-container text-on-surface/20">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        </div>
      )}

      {/* Actual Image */}
      <motion.img
        src={src}
        alt={alt}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ 
          opacity: isLoaded ? 1 : 0,
          scale: isLoaded ? 1 : 1.05
        }}
        transition={{ 
          opacity: { duration: 0.8, ease: "easeOut" },
          scale: { duration: 1.5, ease: [0.16, 1, 0.3, 1] }
        }}
        className={`w-full h-full object-${objectFit} will-change-transform`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
      
      {/* Glossy Overlay for Premium Look */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 to-transparent opacity-30" />
    </div>
  );
};
