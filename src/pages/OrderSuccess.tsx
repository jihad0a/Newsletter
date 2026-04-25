import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ShoppingBag, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export default function OrderSuccess() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <main className="min-h-[80vh] pt-24 pb-12 px-6 flex flex-col items-center justify-center max-w-lg mx-auto">
      <motion.div 
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: 'spring', 
          damping: 12, 
          stiffness: 200,
          delay: 0.2
        }}
        className="relative mb-8"
      >
        <motion.div 
          animate={{ 
            boxShadow: [
              "0 0 0 0px rgba(245, 158, 11, 0)",
              "0 0 0 20px rgba(245, 158, 11, 0.1)",
              "0 0 0 40px rgba(245, 158, 11, 0)"
            ]
          }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-24 h-24 rounded-full border-4 border-primary flex items-center justify-center bg-surface-container-low shadow-2xl shadow-primary/20"
        >
          <motion.div
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Check size={48} className="text-primary" strokeWidth={3} />
          </motion.div>
        </motion.div>
        <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full -z-10" />
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="text-center space-y-4 mb-10">
          <h1 className="font-headline text-4xl font-extrabold uppercase tracking-tight text-on-surface leading-none">Order Confirmed</h1>
          <p className="font-body text-on-surface/60 max-w-[280px] mx-auto text-sm leading-relaxed">
            Thank you for your order. We have received your archive request and will begin processing it shortly.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="w-full bg-surface-container-low rounded-xl p-6 border border-on-surface/5 space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />
          <div className="flex justify-between items-baseline group relative z-10">
            <span className="text-xs tracking-[0.3em] text-on-surface/40 uppercase font-black">Archive Ref</span>
            <span className="font-headline font-black text-primary tracking-tight text-xl uppercase">VERIFIED</span>
          </div>
          
          <motion.div 
            whileHover={{ x: 5 }}
            className="bg-surface-container rounded-lg p-4 flex items-center gap-4 relative z-10"
          >
            <Truck className="text-primary" />
            <div className="flex-1">
              <p className="text-[10px] uppercase font-bold tracking-widest text-on-surface/40">Shipment Status</p>
              <p className="text-sm font-black text-on-surface">PREPARING FOR DISPATCH</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="w-full mt-10 space-y-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/products')}
            className="w-full py-5 rounded-full bg-primary text-on-primary font-headline font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/30 active:scale-95 transition-all"
          >
            CONTINUE SHOPPING
          </motion.button>
          <motion.p className="text-[10px] text-center text-on-surface/30 uppercase tracking-[0.2em] pt-4"> Confirmation email is on its way. </motion.p>
        </motion.div>
      </motion.div>
    </main>
  );
}
