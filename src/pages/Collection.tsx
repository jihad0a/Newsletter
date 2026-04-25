import React, { useMemo } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeleton } from '../components/ProductSkeleton';
import { motion, AnimatePresence } from 'motion/react';
import { TextReveal } from '../components/animations/TextReveal';
import { ArrowRight, Sparkles, TrendingUp, ChevronLeft } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';

export default function Collection() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const filter = queryParams.get('filter') || 'new-arrival';

  const { products: items, loading } = useProducts({});

  const collectionData = useMemo(() => {
    if (filter === 'best-seller') {
      return {
        title: 'BEST SELLERS',
        subtitle: 'THE MOST COVETED PIECES IN OUR ARCHIVE',
        description: 'A curated selection of our most popular silhouettes, engineered for the perfect fit and lasting durability.',
        icon: TrendingUp,
        accent: 'bg-primary/10 text-primary'
      };
    }
    return {
      title: 'NEW ARRIVALS',
      subtitle: 'THE LATEST DROP FROM THE NOIR EDITORIAL',
      description: 'Fresh silhouettes and architectural designs. Experience the cutting edge of modern streetwear.',
      icon: Sparkles,
      accent: 'bg-primary/10 text-primary'
    };
  }, [filter]);

  return (
    <main className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/')}
        className="mb-8 flex items-center gap-2 group text-on-surface/60 hover:text-primary transition-colors"
      >
        <div className="w-8 h-8 rounded-full border border-on-surface/10 flex items-center justify-center group-hover:border-primary transition-colors">
          <ChevronLeft size={16} />
        </div>
        <span className="text-[10px] font-black tracking-[0.2em] uppercase">Return Home</span>
      </motion.button>

      {/* Editorial Header */}
      <section className="py-12 md:py-24 space-y-12">
        <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
          <div className="flex-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${collectionData.accent} text-[10px] font-black tracking-[0.2em] uppercase`}
            >
              <collectionData.icon size={14} />
              {filter === 'best-seller' ? 'TRENDING NOW' : 'JUST DROPPED'}
            </motion.div>
            <div className="overflow-hidden">
              {collectionData.title.split(' ').map((word, i) => (
                <TextReveal 
                  key={i}
                  text={word}
                  className="font-headline text-3xl md:text-8xl font-black tracking-tight md:tracking-tighter uppercase leading-[0.85] text-on-surface inline-block mr-[0.2em]"
                />
              ))}
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-on-surface/60 text-sm md:text-lg max-w-md leading-relaxed"
            >
              {collectionData.description}
            </motion.p>
          </div>
          <div className="flex-1 w-full aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden bg-surface-container relative group will-change-transform">
            {loading ? (
              <div className="w-full h-full bg-[#1C1C1C] animate-pulse" />
            ) : (
              <>
                <SmartImage 
                  src={items[0]?.images?.[0] || '/collection-page-image.jpg'}
                  className="w-full h-full"
                  alt="Collection Hero"
                  priority={true}
                  aspectRatio="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent opacity-60" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="text-[10px] font-black tracking-[0.3em] text-on-surface/40 uppercase mb-2">Featured Piece</div>
                  <div className="text-2xl font-headline font-black text-on-surface uppercase tracking-tight">{items[0]?.name}</div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="px-6 max-w-7xl mx-auto"
      >
        <div className="flex justify-between items-end mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <TextReveal 
              text="THE COLLECTION"
              className="font-headline text-2xl font-black uppercase tracking-tight"
            />
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="h-1 bg-primary" 
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-[10px] font-black tracking-[0.2em] text-on-surface/40 uppercase"
          >
            {!loading && `${items.length} PIECES`}
          </motion.div>
        </div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
             hidden: { opacity: 0 },
             visible: {
               opacity: 1,
               transition: {
                 staggerChildren: 0.1,
                 delayChildren: 0.2,
               }
             }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        >
          {loading ? (
             Array(6).fill(0).map((_, i) => <ProductSkeleton key={i} />)
          ) : items.length > 0 ? (
            items.map((product, i) => (
                <motion.div
                  key={product.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
                    }
                  }}
                  className="will-change-transform"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center opacity-40">
                <p className="font-headline font-bold uppercase tracking-widest">No products found for this collection</p>
              </div>
            )}
        </motion.div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mt-32 px-6 max-w-7xl mx-auto"
      >
        <div className="bg-on-surface text-surface rounded-[2rem] p-12 md:p-20 overflow-hidden relative group">
          <div className="relative z-10 space-y-8 max-w-xl">
            <div className="overflow-hidden">
              <TextReveal 
                text="EXPLORE THE"
                className="font-headline text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter"
              />
              <TextReveal 
                text="FULL ARCHIVE"
                className="font-headline text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter"
              />
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-surface/60 text-sm md:text-lg leading-relaxed"
            >
              Discover our complete range of architectural streetwear, from essential basics to limited edition drops.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <Link 
                to="/products" 
                className="inline-flex items-center gap-4 bg-primary text-on-primary px-10 py-5 rounded-full font-headline font-black text-xs tracking-widest uppercase hover:brightness-110 transition-all group"
              >
                VIEW ALL PRODUCTS
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 hidden lg:block will-change-transform">
            <SmartImage 
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200" 
              className="w-full h-full grayscale group-hover:scale-110 transition-transform duration-[2000ms]"
              alt="Decorative"
              aspectRatio="w-full h-full"
            />
          </div>
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl" 
          />
        </div>
      </motion.section>
    </main>
  );
}
