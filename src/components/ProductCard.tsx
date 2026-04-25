import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { PremiumAddToCart } from './animations/PremiumAddToCart';
import { Product } from '../types';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { SparkleButton } from './animations/SparkleButton';
import { LiquidButton } from './animations/LiquidButton';
import { SmartImage } from './SmartImage';

export const ProductCard: React.FC<{ product: Product }> = memo(({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  const [imageError, setImageError] = React.useState(false);
  
  // Ensure we have a valid image URL
  const imageUrl = product.images && product.images.length > 0 && product.images[0] 
    ? product.images[0] 
    : null;

  // Simplified motion values - removed complex 3D transforms
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Much simpler transforms - just subtle scale instead of 3D rotation
  const scale = useTransform([x, y], ([xVal, yVal]) => {
    const distance = Math.sqrt(Number(xVal) * Number(xVal) + Number(yVal) * Number(yVal));
    return 1 + Math.min(distance / 200, 0.05); // Max 5% scale increase
  });

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{
        scale: scale,
        willChange: 'transform'
      }}
      className="group"
    >
      <div className="bg-surface-container-low border border-on-surface/10 rounded-xl overflow-hidden aspect-[3/4] relative shadow-md will-change-transform translate-z-0">
        <Link to={`/product/${product.id}`}>
          {!imageUrl || imageError ? (
            <div className="w-full h-full bg-surface-container-high flex items-center justify-center p-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-on-surface/10 rounded-full mx-auto" />
                <div className="text-[10px] text-on-surface/60 font-bold">Image unavailable</div>
              </div>
            </div>
          ) : (
            <SmartImage 
              src={imageUrl}
              alt={product.name || 'Product image'} 
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 pointer-events-none" 
            />
          )}
        </Link>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className={`absolute top-4 right-4 bg-surface-container-low/80 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:text-primary ${isWishlisted ? 'opacity-100 text-primary' : ''} z-10`}
        >
          <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
        </motion.button>
        
        {/* Shine/Glare Layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-40 transition-opacity pointer-events-none" />
      </div>
      <div className="mt-6 space-y-2">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] text-primary font-bold tracking-[0.2em] uppercase">{product.category}</p>
            <Link to={`/product/${product.id}`}>
              <h3 className="font-headline text-lg font-extrabold text-on-surface uppercase tracking-tight hover:text-primary transition-colors">
                {product.name}
              </h3>
            </Link>
          </div>
          <span className="text-primary font-headline font-black text-xl">৳{product.price}</span>
        </div>
        <div className="product-card-actions flex gap-2 pt-2">
          <PremiumAddToCart 
            product={product}
            onClick={() => addToCart(product, product.sizes[0])}
            className="flex-1"
          />
          <div className="flex-1 h-[54px]">
            <Link 
              to={`/product/${product.id}`}
              className="block w-full h-full"
            >
              <LiquidButton className="w-full h-full [--liquid-pad-y:0.6rem] [--liquid-pad-x:1.25rem] [--btn-min-h:54px]">
                VIEW
              </LiquidButton>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

ProductCard.displayName = 'ProductCard';
