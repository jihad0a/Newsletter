import React, { useState } from 'react';
import { Instagram, MessageCircle, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Logo from './Logo';
import { SendButton } from './animations/SendButton';
import { TextReveal } from './animations/TextReveal';
import { Magnetic } from './animations/Magnetic';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      if (response.ok) {
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
       setStatus('error');
    }
  };

  return (
    <footer className="bg-surface text-on-surface pt-20 pb-10 px-6 border-t border-on-surface/5">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="h-10 md:h-12">
              <Logo className="h-full -ml-2" />
            </div>
            <div className="space-y-4">
              <TextReveal text="STAY IN THE DROP" className="font-headline font-bold text-xs tracking-widest text-on-surface uppercase" />
              <p className="text-on-surface/60 text-sm">Access to exclusive releases and editorial content.</p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-surface-container-high border-none rounded-sm px-4 py-4 text-xs font-headline font-bold text-on-surface placeholder:text-on-surface/30 focus:ring-1 focus:ring-primary outline-none transition-all" 
                  placeholder="EMAIL ADDRESS" 
                  type="email" 
                  disabled={status === 'loading'}
                />
                <SendButton 
                  status={status}
                  defaultText="SUBSCRIBE"
                  sentText="SUBSCRIBED"
                  className="min-w-[160px]"
                />
              </form>
              {status === 'success' && <p className="text-[10px] text-primary font-bold tracking-widest uppercase">WELCOME TO THE ARCHIVE.</p>}
              {status === 'error' && <p className="text-[10px] text-red-500 font-bold tracking-widest uppercase">ERROR. PLEASE TRY AGAIN.</p>}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <TextReveal text="SHOP" className="font-headline font-bold text-[10px] tracking-widest text-on-surface uppercase" />
              <ul className="space-y-2">
                <li><Link to="/collection?filter=new-arrival" className="text-on-surface/60 text-xs hover:text-primary transition-colors uppercase block">NEW ARRIVALS</Link></li>
                <li><Link to="/collection?filter=best-seller" className="text-on-surface/60 text-xs hover:text-primary transition-colors uppercase block">BEST SELLERS</Link></li>
                <li><button onClick={() => window.dispatchEvent(new CustomEvent('open-wishlist'))} className="text-on-surface/60 text-xs hover:text-primary transition-colors uppercase block text-left">WISHLIST</button></li>
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <TextReveal text="SUPPORT" className="font-headline font-bold text-[10px] tracking-widest text-on-surface uppercase" />
              <ul className="space-y-2">
                <li><Link to="/shipping" className="text-on-surface/60 text-xs hover:text-primary transition-colors uppercase block">SHIPPING</Link></li>
                <li><Link to="/returns" className="text-on-surface/60 text-xs hover:text-primary transition-colors uppercase block">RETURNS</Link></li>
                <li><Link to="/contact" className="text-on-surface/60 text-xs hover:text-primary transition-colors uppercase block">CONTACT</Link></li>
              </ul>
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-on-surface/5"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex items-center gap-6">
              <Magnetic distance={20}>
                <motion.a 
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.2, rotate: 5, color: '#E1306C' }} 
                  href="https://www.instagram.com/sty.tab/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface/40 transition-colors cursor-pointer inline-block"
                >
                  <Instagram size={20} />
                </motion.a>
              </Magnetic>
              <Magnetic distance={20}>
                <motion.a 
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  whileHover={{ scale: 1.2, rotate: 5, color: '#25D366' }} 
                  href="https://wa.me/8801632181321" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface/40 transition-colors cursor-pointer inline-block"
                >
                  <MessageCircle size={20} />
                </motion.a>
              </Magnetic>
            </div>
          </div>
          <p className="text-[10px] font-medium tracking-[0.2em] text-on-surface/30 uppercase text-center">
            © 2026 StyTab STREETWEAR. ALL RIGHTS RESERVED.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
