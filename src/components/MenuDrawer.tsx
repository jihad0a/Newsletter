import React from 'react';
import { motion } from 'motion/react';
import { X, Home, ShoppingBag, Zap, Info, Mail, Instagram, MessageCircle, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MenuDrawerProps {
  onClose: () => void;
}

const navLinks = [
  { name: 'HOME', path: '/', icon: Home },
  { name: 'ARCHIVE', path: '/products', icon: ShoppingBag },
  { name: 'BEST SELLER', path: '/collection?filter=best-seller', icon: ShoppingBag },
  { name: 'NEW ARRIVALS', path: '/collection?filter=new-arrival', icon: Zap },
  { name: 'WISHLIST', path: '#', icon: Heart, isWishlist: true },
  { name: 'ABOUT US', path: '/about', icon: Info },
  { name: 'CONTACT', path: '/contact', icon: Mail },
];

export default function MenuDrawer({ onClose }: MenuDrawerProps) {
  return (
    <div className="fixed inset-0 z-[1000] flex">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close navigation overlay"
        className="absolute inset-0 bg-black/35 backdrop-blur-sm"
      />

      <motion.aside
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'spring', damping: 24, stiffness: 200 }}
        className="relative h-full w-[88%] max-w-[360px] bg-surface shadow-2xl border-r border-on-surface/10 overflow-y-auto"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-on-surface/10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.4em] uppercase text-on-surface/50">Navigation</p>
            <h2 className="mt-2 text-2xl font-black uppercase text-on-surface">Menu</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-container-high text-on-surface/80 hover:text-primary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="px-6 py-8 space-y-3">
          {navLinks.map((link, index) => {
            const itemClasses = 'w-full flex items-center gap-4 rounded-3xl border border-on-surface/10 bg-surface-container-high px-4 py-4 text-left text-on-surface transition-colors hover:border-primary hover:text-primary';

            return link.isWishlist ? (
              <motion.button
                key={link.name}
                type="button"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new CustomEvent('open-wishlist'));
                }}
                className={`${itemClasses} justify-between`}
              >
                <div className="flex items-center gap-4">
                  <link.icon size={22} className="min-w-[22px]" />
                  <span className="text-base font-bold uppercase tracking-[0.18em]">{link.name}</span>
                </div>
                <span className="text-lg">→</span>
              </motion.button>
            ) : (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
              >
                <Link to={link.path} onClick={onClose} className={itemClasses}>
                  <div className="flex items-center gap-4">
                    <link.icon size={22} className="min-w-[22px]" />
                    <span className="text-base font-bold uppercase tracking-[0.18em]">{link.name}</span>
                  </div>
                  <span className="text-lg">→</span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="px-6 pb-8 mt-auto">
          <div className="flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="https://www.instagram.com/sty.tab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-container text-on-surface/80 hover:bg-primary hover:text-on-primary transition-colors"
            >
              <Instagram size={20} strokeWidth={1.8} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="https://wa.me/8801632181321"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-container text-on-surface/80 hover:bg-primary hover:text-on-primary transition-colors"
            >
              <MessageCircle size={20} strokeWidth={1.8} />
            </motion.a>
          </div>

          <p className="mt-8 text-[10px] font-medium tracking-[0.2em] uppercase text-on-surface/40">
            © 2026 StyTab STREETWEAR
          </p>
        </div>
      </motion.aside>
    </div>
  );
}
