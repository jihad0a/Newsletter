import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Check, Loader2 } from 'lucide-react';
import { Product } from '../../types';

interface PremiumAddToCartProps {
  product: Product;
  onClick: () => void;
  isInCart?: boolean;
  className?: string;
}

export const PremiumAddToCart: React.FC<PremiumAddToCartProps> = ({
  product,
  onClick,
  isInCart = false,
  className = ""
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleAction = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isInCart || isAdding || showSuccess) return;

    setIsAdding(true);
    onClick();

    // Simulate localized "adding" animation delay
    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 800);
  };

  return (
    <motion.button
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleAction}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative overflow-hidden group h-[54px] w-full rounded-xl font-headline font-black text-[11px] tracking-[0.2em] uppercase transition-all duration-500 flex items-center justify-center gap-2 ${
        isInCart 
          ? 'bg-surface-container-high text-on-surface/40 border border-on-surface/5 cursor-default' 
          : showSuccess
          ? 'bg-green-500 text-white'
          : 'bg-primary text-on-primary border-2 border-[#131313]'
      } ${className}`}
    >
      {/* Liquid Ripple Background */}
      {!isInCart && !showSuccess && (
        <motion.div
          animate={{
            left: isHovered ? mousePos.x - 100 : -200,
            top: isHovered ? mousePos.y - 100 : -200,
            opacity: isHovered ? 1 : 0.2, // Keep a subtle presence even when not hovered
            scale: isHovered ? 1 : 0.8,
          }}
          transition={{ type: 'spring', damping: 25, stiffness: 150, mass: 0.5 }}
          className="absolute w-[200px] h-[200px] bg-white/30 rounded-full blur-3xl pointer-events-none z-0"
        />
      )}

      {/* Content Shifter */}
      <AnimatePresence mode="wait">
        {isInCart ? (
          <motion.div
            key="incart"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 z-10"
          >
            <Check size={16} />
            <span>IN CART</span>
          </motion.div>
        ) : showSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="flex items-center gap-2 z-10"
          >
            <Check size={18} strokeWidth={3} />
            <span>ADDED</span>
          </motion.div>
        ) : isAdding ? (
          <motion.div
            key="adding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 z-10"
          >
            <Loader2 size={16} className="animate-spin" />
            <span>ADDING...</span>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex items-center gap-2 z-10"
          >
            <motion.div
              animate={{
                x: [0, -2, 2, -2, 0],
                rotate: [0, -5, 5, -5, 0],
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2, 
                ease: "easeInOut",
                delay: Math.random() * 2 // Stagger if multiple buttons exist
              }}
            >
              <ShoppingBag size={16} />
            </motion.div>
            <span>ADD TO CART</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Shimmer Line */}
      {!isInCart && !showSuccess && (
        <motion.div 
          animate={{ x: ['-100%', '200%'] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-white/40 z-10"
        />
      )}
    </motion.button>
  );
};
