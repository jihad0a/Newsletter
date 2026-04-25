import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const navigate = useNavigate();

  return (
    <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto space-y-16">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 group text-on-surface/60 hover:text-primary transition-colors"
      >
        <div className="w-8 h-8 rounded-full border border-on-surface/10 flex items-center justify-center group-hover:border-primary transition-colors">
          <ArrowLeft size={16} />
        </div>
        <span className="text-[10px] font-black tracking-[0.2em] uppercase">Back</span>
      </motion.button>
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6"
      >
        <motion.div 
          initial={{ height: 0 }}
          animate={{ height: 48 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-1 bg-primary mb-4" 
        />
        <h1 className="font-headline text-3xl md:text-7xl font-black tracking-tight md:tracking-tighter uppercase leading-none text-on-surface">
          ARCHITECTURAL <br /> STREETWEAR
        </h1>
        <p className="text-on-surface/60 text-lg leading-relaxed font-body">
          StyTab was founded on the principle of structural integrity in fashion. We don't just make T-shirts; we engineer silhouettes that define the modern urban landscape.
        </p>
      </motion.section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-4"
        >
          <h2 className="font-headline text-2xl font-bold uppercase tracking-tight text-on-surface">OUR PHILOSOPHY</h2>
          <p className="text-on-surface/60 text-sm leading-relaxed">
            Every drop is a study in proportion and materiality. We source the highest grade heavyweight cotton to ensure our oversized fits maintain their shape, drop after drop.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="space-y-4"
        >
          <h2 className="font-headline text-2xl font-bold uppercase tracking-tight text-on-surface">THE ARCHIVE</h2>
          <p className="text-on-surface/60 text-sm leading-relaxed">
            Our collections are released in limited quantities. Once a drop is archived, it is never restocked. This ensures the exclusivity and value of every StyTab piece in your collection.
          </p>
        </motion.div>
      </section>

      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
      >
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1.5 }}
          src="https://github.com/jihad0a/StyTab-image/blob/main/Minimalist_studio_fashion_202604151302.png" 
          className="w-full h-full object-cover" 
          alt="Studio" 
        />
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
      </motion.section>
    </main>
  );
}
