import React, { useState, memo, useEffect } from 'react';
import { Menu, Search, ShoppingCart, X, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { motion, AnimatePresence } from 'motion/react';
import CartDrawer from '../components/CartDrawer';
import MenuDrawer from '../components/MenuDrawer';
import WishlistDrawer from '../components/WishlistDrawer';
import Logo from '../components/Logo';
import { Magnetic } from '../components/animations/Magnetic';

export default function Navbar() {
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    const handleOpenWishlist = () => setIsWishlistOpen(true);
    window.addEventListener('open-wishlist', handleOpenWishlist);
    return () => window.removeEventListener('open-wishlist', handleOpenWishlist);
  }, []);

  return (
    <>
      <header className="fixed top-0 z-[1000] w-full h-[60px] flex justify-between items-center px-6 bg-surface/90 backdrop-blur-md border-b border-on-surface/5 shadow-sm">
        <div className="flex items-center gap-4">
          <Magnetic strength={0.2}>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(true)}
              className="p-2 text-on-surface/70 hover:text-primary transition-colors duration-300 cursor-pointer active:scale-95"
            >
              <Menu size={24} />
            </motion.button>
          </Magnetic>
        </div>
        
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <Magnetic strength={0.15}>
            <Link to="/" className="flex flex-col items-center justify-center h-10 md:h-12 group">
              <Logo className="h-full transition-transform duration-500 will-change-transform" />
              <motion.div 
                className="h-[2px] bg-primary w-0 group-hover:w-full transition-all duration-500"
              />
            </Link>
          </Magnetic>
        </div>

        <div className="flex items-center gap-2 md:gap-4 z-20">
          <Magnetic strength={0.2}>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 relative text-on-surface/70 hover:text-primary transition-all duration-300 cursor-pointer group will-change-transform"
            >
              <motion.div
                key={wishlist.length}
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 0.3 }}
                className="will-change-transform"
              >
                <Heart size={22} className={wishlist.length > 0 ? 'text-primary' : ''} fill={wishlist.length > 0 ? 'currentColor' : 'none'} />
              </motion.div>
              {wishlist.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 bg-primary text-on-primary text-[8px] font-bold w-3 h-3 flex items-center justify-center rounded-full will-change-transform"
                >
                  {wishlist.length}
                </motion.span>
              )}
            </motion.button>
          </Magnetic>

          <Magnetic strength={0.2}>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsCartOpen(true)}
              className="p-2 relative duration-150 cursor-pointer group will-change-transform"
            >
              <motion.div
                key={totalItems}
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 0.3 }}
                className="will-change-transform"
              >
                <ShoppingCart size={22} className="text-on-surface/70 group-hover:text-primary" />
              </motion.div>
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0 right-0 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full will-change-transform"
                >
                  {totalItems}
                </motion.span>
              )}
            </motion.button>
          </Magnetic>
        </div>
      </header>

      <AnimatePresence>
        {isCartOpen && <CartDrawer onClose={() => setIsCartOpen(false)} />}
        {isMenuOpen && <MenuDrawer onClose={() => setIsMenuOpen(false)} />}
        {isWishlistOpen && <WishlistDrawer onClose={() => setIsWishlistOpen(false)} />}
      </AnimatePresence>
    </>
  );
}