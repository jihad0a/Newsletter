import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Star, ChevronDown, Plus, Minus, Heart, ChevronLeft, ShoppingBag, Check } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { AnimatedLoader } from '../components/animations/AnimatedLoader';
import { TextReveal } from '../components/animations/TextReveal';
import { SparkleButton } from '../components/animations/SparkleButton';
import { Magnetic } from '../components/animations/Magnetic';
import { PremiumAddToCart } from '../components/animations/PremiumAddToCart';
import { SocialShare } from '../components/animations/SocialShare';
import { SmartImage } from '../components/SmartImage';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart, updateQuantity } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { product, loading, error } = useProduct(id || '');

  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('description');
  const [mainImage, setMainImage] = useState('');
  const [justAdded, setJustAdded] = useState(false);
  
  const buyNowRef = useRef<HTMLDivElement>(null);
  const isBuyNowInView = useInView(buyNowRef, { amount: 0.1 });
  const [scrolledPast, setScrolledPast] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] ?? '');
      setMainImage(product.images?.[0] ?? '');
    }
  }, [product]);

  const cartItem = product
    ? cart.find((item) => item.product.id === product.id && item.selectedSize === selectedSize)
    : undefined;
  const inCartQty = cartItem?.quantity ?? 0;
  const isInCart = inCartQty > 0;

  useEffect(() => {
    if (!product) return;
    setQuantity(isInCart ? inCartQty : 1);
  }, [product, selectedSize, isInCart, inCartQty]);

  useEffect(() => {
    const handleScroll = () => {
      if (buyNowRef.current) {
        const rect = buyNowRef.current.getBoundingClientRect();
        setScrolledPast(rect.top < 0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (loading) {
    return (
      <div className="pt-40 flex flex-col items-center justify-center space-y-8">
        <AnimatedLoader text="STYTAB" />
        <span className="text-[10px] font-black tracking-[0.3em] text-on-surface/40 uppercase">Decoding product data...</span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-40 text-center space-y-6 px-6">
        <div className="text-4xl font-black font-headline text-on-surface/20 uppercase">404</div>
        <div className="text-sm font-bold tracking-widest text-on-surface/60 uppercase">Archive Entry Not Found</div>
        <button onClick={() => navigate('/products')} className="text-primary font-black text-[10px] tracking-[0.2em] uppercase border-b border-primary pb-1">Back to Products</button>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (product.stock <= 0 || !selectedSize) return;
    if (isInCart) return;
    addToCart(product, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleBuyNow = () => {
    if (product.stock > 0) {
      handleAddToCart();
      navigate('/checkout');
    }
  };

  const showStickyBar = !isBuyNowInView && scrolledPast;

  return (
    <main className="pt-20 pb-32 max-w-7xl mx-auto px-4 lg:px-6 relative">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 group text-on-surface/60 hover:text-primary transition-colors"
      >
        <div className="w-8 h-8 rounded-full border border-on-surface/10 flex items-center justify-center group-hover:border-primary transition-colors">
          <ChevronLeft size={16} />
        </div>
        <span className="text-[10px] font-black tracking-[0.2em] uppercase">Return to Archives</span>
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Product Images */}
        <motion.section 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 max-w-md mx-auto lg:mx-0"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface-container shadow-xl will-change-transform">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={mainImage}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <SmartImage
                  src={mainImage || '/fallback-image.png'}
                  alt={product.name || 'Product image'}
                  className="w-full h-full"
                  priority={true}
                  aspectRatio="aspect-[3/4]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {Array.isArray(product.images) && product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto no-scrollbar justify-center">
              {product.images.map((img, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  onClick={() => setMainImage(img)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-20 h-24 flex-shrink-0 rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${mainImage === img ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'} will-change-transform`}
                >
                  <SmartImage 
                    src={img} 
                    className="w-full h-full" 
                    alt="thumbnail" 
                    aspectRatio="w-full h-full"
                  />
                </motion.div>
              ))}
            </div>
          )}
        </motion.section>

        {/* Product Info */}
        <div className="px-6 lg:px-0 space-y-8">
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <span className="inline-block w-0.5 h-4 bg-primary" />
              <span className="text-xs font-bold tracking-widest text-primary font-headline uppercase">{product.category}</span>
            </motion.div>
            <div className="overflow-hidden">
              <TextReveal 
                key={product.name}
                text={product.name}
                className="text-4xl font-black tracking-tighter text-on-surface font-headline leading-tight uppercase"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex text-primary">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-xs text-on-surface/40 font-medium tracking-wide">AUTHENTIC NOIR EDITORIAL</span>
              </div>
              <div className="flex items-center gap-2">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} 
                />
                <span className={`text-[10px] font-bold uppercase tracking-tighter ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex items-baseline gap-4"
            >
              <span className="text-3xl font-black text-primary font-headline tracking-tight">৳{product.price}</span>
              <span className="text-xl text-on-surface/20 line-through font-headline tracking-tight">৳{Math.round(product.price * 1.3)}</span>
            </motion.div>
          </div>

          {/* Size Selector */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold tracking-widest text-on-surface/60 uppercase">SELECT SIZE</span>
              <button className="text-[10px] font-bold text-primary underline underline-offset-4 uppercase">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(product.sizes) && product.sizes.length > 0 ? (
                product.sizes.map((size, i) => (
                  <motion.button 
                    key={size}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 flex items-center justify-center rounded-lg border transition-all text-xs font-bold ${selectedSize === size ? 'bg-primary border-primary text-on-primary' : 'bg-surface-container-low border-on-surface/5 text-on-surface hover:border-primary'}`}
                  >
                    {size}
                  </motion.button>
                ))
              ) : (
                <div className="w-full rounded-lg border border-on-surface/10 bg-surface-container-low px-4 py-3 text-xs font-bold text-on-surface/70 uppercase">
                  Size info unavailable
                </div>
              )}
            </div>
          </motion.div>

          {/* Quantity & Actions */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-between px-4 w-full sm:w-1/3 h-[60px] rounded-full border border-on-surface/10 bg-surface-container-low">
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => (isInCart ? updateQuantity(product.id, selectedSize, -1) : setQuantity((q) => Math.max(1, q - 1)))}
                  className="text-primary p-2 disabled:opacity-40"
                  disabled={product.stock <= 0}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </motion.button>
                <span className="font-bold text-sm text-on-surface" aria-live="polite">{isInCart ? inCartQty : quantity}</span>
                <motion.button
                  whileTap={{ scale: 0.8 }}
                  onClick={() => (isInCart ? updateQuantity(product.id, selectedSize, 1) : setQuantity((q) => q + 1))}
                  className="text-primary p-2 disabled:opacity-40"
                  disabled={product.stock <= 0}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </motion.button>
              </div>
              <div className="flex gap-2 flex-1">
                <PremiumAddToCart 
                  product={product as any}
                  onClick={handleAddToCart}
                  isInCart={isInCart}
                  className="flex-1 h-[60px] rounded-full"
                />
                <Magnetic distance={20}>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleWishlist(product)}
                    className={`w-[60px] h-[60px] rounded-full border-2 flex items-center justify-center transition-all ${isWishlisted ? 'bg-primary border-primary text-on-primary' : 'border-on-surface/10 text-on-surface/40 hover:border-primary hover:text-primary'}`}
                  >
                    <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                  </motion.button>
                </Magnetic>
              </div>
            </div>
            
            <div ref={buyNowRef} className="pt-2">
              <SparkleButton
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                icon={<span className="grid place-items-center"><ShoppingBag size={18} /></span>}
                className="w-full h-[60px] [--btn-min-h:60px] [--btn-pad-y:0.9rem] [--btn-pad-x:1.75rem] bg-primary"
              >
                BUY NOW
              </SparkleButton>
            </div>

            <SocialShare 
              title={`Check out the ${product.name} at StyTab!`}
              className="pt-4"
            />
          </div>

          {/* Accordions */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="pt-10 divide-y divide-primary/10"
          >
            {['description', 'delivery', 'size guide'].map((section) => (
              <div key={section} className="py-5">
                <button 
                  onClick={() => setActiveAccordion(activeAccordion === section ? null : section)}
                  className="w-full flex justify-between items-center group"
                >
                  <span className="text-xs font-black tracking-widest font-headline uppercase text-on-surface">{section}</span>
                  <motion.div
                    animate={{ rotate: activeAccordion === section ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="text-on-surface/40" size={20} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {activeAccordion === section && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 pb-4 space-y-6">
                        {section === 'description' ? (
                          <>
                            <p className="text-sm text-on-surface/80 leading-relaxed font-medium">
                              {product.description}
                            </p>
                            <div className="grid grid-cols-2 gap-4 pt-4">
                              <div className="p-3 rounded-xl bg-surface-container-high/50 border border-on-surface/5">
                                <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Material</div>
                                <div className="text-xs font-bold text-on-surface">100% Premium Cotton</div>
                              </div>
                              <div className="p-3 rounded-xl bg-surface-container-high/50 border border-on-surface/5">
                                <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Fit</div>
                                <div className="text-xs font-bold text-on-surface">Oversized Architectural</div>
                              </div>
                              <div className="p-3 rounded-xl bg-surface-container-high/50 border border-on-surface/5">
                                <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Weight</div>
                                <div className="text-xs font-bold text-on-surface">300 GSM Heavyweight</div>
                              </div>
                              <div className="p-3 rounded-xl bg-surface-container-high/50 border border-on-surface/5">
                                <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Origin</div>
                                <div className="text-xs font-bold text-on-surface">StyTab Studios</div>
                              </div>
                            </div>
                            <div className="pt-2 text-[10px] text-on-surface/40 font-medium italic">
                              SKU: {product.sku || 'ST-ARCH-001'}
                            </div>
                          </>
                        ) : (
                          <p className="text-sm text-on-surface/60 leading-relaxed">
                            {section === 'delivery' 
                              ? 'Standard delivery within 3-5 business days. Express shipping available at checkout. All orders include editorial tracking.' 
                              : 'Our pieces follow an architectural oversized fit. We recommend your true size for the intended silhouette, or one size down for a more standard fit.'}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Reviews Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-20 px-6 py-16 bg-surface-container rounded-3xl"
      >
        <div className="mb-12 flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-black tracking-tighter font-headline mb-2 text-on-surface uppercase"
          >
            REVIEWS
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl font-black text-primary font-headline mb-4"
          >
            4.9
          </motion.div>
          <div className="flex text-primary mb-2">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" />)}
          </div>
          <span className="text-[10px] font-bold text-on-surface/40 tracking-widest uppercase">Based on verified drop-shoulder enthusiasts</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { name: 'Marcus J.', date: '2 DAYS AGO', text: "The weight of this fabric is incredible. Truly premium street luxury. Best oversized fit I've found." },
            { name: 'Elena S.', date: '1 WEEK AGO', text: "Perfect architectural cut. Holds its shape perfectly after washing." }
          ].map((review, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-2xl bg-surface-container-low border border-on-surface/5 shadow-sm space-y-4"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-black tracking-tight text-on-surface uppercase">{review.name}</div>
                  <div className="text-[10px] font-medium text-on-surface/30 uppercase tracking-widest">{review.date}</div>
                </div>
                <div className="flex text-primary scale-75 origin-right">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" />)}
                </div>
              </div>
              <p className="text-sm text-on-surface/70 leading-relaxed italic">"{review.text}"</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Mobile Sticky Buy Bar (portal so it's always above Footer/overlays) */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {showStickyBar && (
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed bottom-0 left-0 right-0 z-[9999] p-4 bg-surface/90 backdrop-blur-xl border-t border-on-surface/10 md:hidden"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-black tracking-widest text-on-surface/40 uppercase truncate mb-0.5">{product.name}</div>
                    <div className="text-lg font-black text-primary font-headline">৳{product.price}</div>
                  </div>
                  <div className="flex-1">
                    <SparkleButton 
                      onClick={handleBuyNow}
                      disabled={product.stock <= 0}
                    >
                      BUY NOW
                    </SparkleButton>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </main>
  );
}
