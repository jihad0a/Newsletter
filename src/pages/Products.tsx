import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeleton } from '../components/ProductSkeleton';
import { Search, ChevronLeft, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TextReveal } from '../components/animations/TextReveal';

export default function Products() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'ALL';
  const initialFilter = queryParams.get('filter') || '';

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  
  const { products, loading } = useProducts({ 
    category: activeCategory,
    isNew: initialFilter === 'new-arrival',
    featured: initialFilter === 'best-seller'
  });

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const categories = ['ALL', 'DROP SHOULDER', 'OVERSIZED', 'GRAPHIC', 'ESSENTIAL'];
  
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPageTitle = () => {
    if (initialFilter === 'new-arrival') return 'NEW ARRIVALS';
    if (initialFilter === 'best-seller') return 'BEST SELLERS';
    if (activeCategory !== 'ALL') return activeCategory;
    return 'ALL ARCHIVE';
  };

  const stagerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const itemFadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <main className="pt-24 px-4 md:px-6 max-w-7xl mx-auto pb-20 min-h-screen">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/')}
        className="mb-8 flex items-center gap-2 group text-on-surface/60 hover:text-primary transition-colors uppercase"
      >
        <div className="w-8 h-8 rounded-full border border-on-surface/10 flex items-center justify-center group-hover:border-primary transition-colors">
          <ChevronLeft size={16} />
        </div>
        <span className="text-[10px] font-black tracking-[0.2em]">Return Home</span>
      </motion.button>

      <div className="space-y-12">
        {/* Title & Stats */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 overflow-hidden">
          <div className="space-y-2">
            <motion.div 
              initial={{ width: 0 }} 
              animate={{ width: 32 }} 
              className="h-1 bg-primary" 
            />
            <TextReveal 
              key={getPageTitle()}
              text={getPageTitle()}
              className="font-headline text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none text-on-surface"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 text-on-surface/40 text-[10px] font-black tracking-[0.2em] uppercase"
          >
            <span>{loading ? 'Scanning Archive...' : `${filteredProducts.length} Pieces Found`}</span>
          </motion.div>
        </div>

        {/* Categories & Search */}
        <div className="space-y-8">
          <motion.div 
            variants={stagerContainer}
            initial="hidden"
            animate="visible"
            className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {categories.map((cat, i) => (
              <motion.button
                key={cat}
                variants={itemFadeUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`flex-none px-6 py-3 rounded-full text-[10px] font-black font-headline tracking-widest uppercase transition-all border whitespace-nowrap leading-none ${activeCategory === cat ? 'bg-primary border-primary text-on-primary' : 'bg-surface border-on-surface/10 text-on-surface/60 hover:border-primary hover:text-primary'}`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="group max-w-2xl"
          >
            <div className="relative flex items-center">
              <Search className="absolute left-4 text-on-surface/40 group-focus-within:text-primary transition-colors" size={20} />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface border border-on-surface/5 rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-on-surface/30 focus:ring-1 focus:ring-primary transition-all font-bold tracking-widest uppercase text-xs" 
                placeholder="SEARCH THE ARCHIVE..." 
                type="text" 
              />
            </div>
          </motion.div>
        </div>

        {/* Product Grid */}
        <motion.div 
          variants={stagerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12"
        >
          {loading ? (
            Array(6).fill(0).map((_, i) => <ProductSkeleton key={i} />)
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  variants={itemFadeUp}
                  className="will-change-transform"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </motion.div>

        {!loading && filteredProducts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center space-y-4"
          >
            <p className="font-headline font-bold text-on-surface/40 uppercase tracking-widest">No pieces found in this archive.</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveCategory('ALL');}}
              className="text-primary font-headline font-bold text-xs border-b-2 border-primary pb-1 uppercase tracking-widest"
            >
              CLEAR FILTERS
            </button>
          </motion.div>
        )}
      </div>
    </main>
  );
}
