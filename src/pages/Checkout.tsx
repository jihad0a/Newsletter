import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CreditCard, Loader2, Check, MapPin, Phone, User, Mail, Hash } from 'lucide-react';
import { motion } from 'motion/react';
import { SmartImage } from '../components/SmartImage';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, subtotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    district: 'Chattogram',
    address: '',
    postalCode: '',
  });

  const deliveryCharge = formData.district === 'Chattogram' ? 70 : 130;
  const total = subtotal + deliveryCharge;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    setIsSubmitting(true);

    const orderNumber = `ST-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderData = {
      orderDetails: {
        order_number: orderNumber,
        full_name: formData.fullName.trim(),
        mobile: formData.mobile.trim(),
        email: formData.email.trim() || null,
        city: formData.city.trim(),
        address: formData.address.trim(),
        postal_code: formData.postalCode.trim() || null,
        district: formData.district,
        payment_method: 'COD',
        subtotal: subtotal,
        delivery_charge: deliveryCharge,
        total: total,
        status: 'pending'
      },
      items: cart
    };

    try {
      // Note: vercel.json routes /api/orders to /api/submit-order
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (result.success) {
        clearCart();
        navigate('/order-success');
      } else {
        // Detailed error for debugging
        console.error('Order Error:', result.error);
        alert(`Order failed: ${result.error}. Please check your connection or contact support.`);
      }
    } catch (error) {
      console.error('Checkout network error:', error);
      alert('Network error. Please check your internet connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="pt-40 text-center space-y-6 px-6">
        <div className="text-4xl font-black font-headline text-on-surface/10 uppercase">EMPTY ARCHIVE</div>
        <p className="font-medium text-sm text-on-surface/40 uppercase tracking-widest">Select items to proceed with extraction</p>
        <button 
          onClick={() => navigate('/products')} 
          className="bg-primary text-on-primary px-8 py-4 rounded-full font-black text-[10px] tracking-[0.2em] uppercase shadow-xl shadow-primary/20"
        >
          Back to Collection
        </button>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <main className="pt-24 pb-40 px-6 max-w-2xl mx-auto">
      <motion.header 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 mb-16"
      >
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 rounded-full border border-on-surface/10 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-headline text-3xl font-black tracking-tighter uppercase text-on-surface">CHECKOUT</h1>
      </motion.header>

      <motion.form 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        onSubmit={handleSubmit} 
        className="space-y-16"
      >
        {/* Delivery Details */}
        <motion.section variants={itemVariants} className="space-y-8">
          <h2 className="text-primary text-[10px] font-black tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1 h-3 bg-primary inline-block" />
            1. LOGISTICS DATA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
            {[
              { label: 'Full Name', key: 'fullName', placeholder: 'Identification Name', type: 'text', icon: <User size={14}/> },
              { label: 'Mobile Number', key: 'mobile', placeholder: 'Primary Contact', type: 'tel', icon: <Phone size={14}/> },
              { label: 'Email (Optional)', key: 'email', placeholder: 'Notification Channel', type: 'email', icon: <Mail size={14}/>, full: true },
              { label: 'City', key: 'city', placeholder: 'Operational Hub', type: 'text', icon: <MapPin size={14}/> },
              { label: 'District', key: 'district', placeholder: 'Select District', type: 'select', icon: <MapPin size={14}/>, options: ['Chattogram', 'Barishal', 'Dhaka', 'Khulna', 'Mymensingh', 'Rajshahi', 'Rangpur', 'Sylhet'] },
              { label: 'Postal Code', key: 'postalCode', placeholder: 'Zone Code', type: 'text', icon: <Hash size={14}/> },
              { label: 'Full Delivery Address', key: 'address', placeholder: 'Exact Drop Location', type: 'text', icon: <MapPin size={14}/>, full: true },
            ].map((field) => (
              <div key={field.key} className={`space-y-2 ${field.full ? 'sm:col-span-2' : ''}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-primary/60">{field.icon}</span>
                  <label className="text-[10px] font-black text-on-surface uppercase tracking-[0.2em]">{field.label}</label>
                </div>
                {field.type === 'select' ? (
                  <select
                    required
                    className="w-full bg-surface-container-low border-2 border-on-surface/20 rounded-xl px-4 py-5 text-sm focus:border-primary focus:bg-surface-container-high text-on-surface transition-all outline-none font-medium"
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => setFormData({...formData, [field.key]: e.target.value})}
                    disabled={isSubmitting}
                  >
                    {field.options?.map(option => (
                      <option key={option} value={option}>{option.toUpperCase()}</option>
                    ))}
                  </select>
                ) : (
                  <input 
                    required={field.label !== 'Email (Optional)'}
                    type={field.type}
                    inputMode={field.type === 'tel' ? 'tel' : field.type === 'email' ? 'email' : 'text'}
                    className="w-full bg-surface-container-low border-2 border-on-surface/20 rounded-xl px-4 py-5 text-sm focus:border-primary focus:bg-surface-container-high placeholder:text-on-surface/20 text-on-surface transition-all outline-none font-medium" 
                    placeholder={field.placeholder.toUpperCase()} 
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) => setFormData({...formData, [field.key]: e.target.value})}
                    disabled={isSubmitting}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.section>

        {/* Order Summary Preview */}
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex justify-between items-end">
             <h2 className="text-primary text-[10px] font-black tracking-[0.3em] uppercase flex items-center gap-2">
              <span className="w-1 h-3 bg-primary inline-block" />
              2. PREVIEW ARCHIVE
            </h2>
            <span className="text-[10px] font-bold text-on-surface/30 uppercase">{cart.length} ITEMS</span>
          </div>
          <div className="bg-surface-container/50 rounded-2xl p-6 border border-on-surface/5 backdrop-blur-sm">
            <div className="flex flex-wrap gap-3 pb-6 border-b border-on-surface/5">
              {cart.map((item, i) => (
                <div key={i} className="relative group">
                  <div className="w-16 h-20 rounded-lg overflow-hidden border border-on-surface/10 bg-surface">
                    <SmartImage 
                      src={item.product.images[0]} 
                      className="w-full h-full" 
                      alt={item.product.name} 
                      aspectRatio="w-full h-full"
                    />
                  </div>
                  <span className="absolute -top-2 -right-2 bg-primary text-on-primary text-[8px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface">
                    {item.quantity}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-6 space-y-3">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <span className="text-on-surface/40">Item Subtotal</span>
                <span className="text-base font-black text-on-surface">৳{subtotal}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <span className="text-on-surface/40">Delivery Charge</span>
                <span className="text-base font-black text-on-surface">৳{deliveryCharge}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-on-surface/5">
                <span className="text-xs font-black text-primary uppercase tracking-widest">Total Valuation</span>
                <span className="text-2xl font-headline font-black text-primary tracking-tighter">৳{total}</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Payment Method */}
        <motion.section variants={itemVariants} className="space-y-6">
          <h2 className="text-primary text-[10px] font-black tracking-[0.3em] uppercase flex items-center gap-2">
            <span className="w-1 h-3 bg-primary inline-block" />
            3. SETTLEMENT MODE
          </h2>
          <div className="bg-primary/5 rounded-2xl p-6 border-2 border-primary/20 flex items-center justify-between relative overflow-hidden group">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-lg shadow-primary/20">
                <CreditCard size={24} />
              </div>
              <div>
                <p className="font-headline font-black text-sm text-on-surface uppercase tracking-tight">CASH ON DELIVERY (COD)</p>
                <p className="text-[10px] text-on-surface/40 font-bold uppercase tracking-widest">Settle upon secure arrival</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-inner">
              <Check size={14} className="text-on-primary font-bold" />
            </div>
          </div>
        </motion.section>

        {/* Action Button */}
        <motion.div variants={itemVariants} className="pt-8">
          <button 
            disabled={isSubmitting}
            type="submit"
            className="w-full h-20 bg-primary text-on-primary rounded-full font-headline font-black text-xs tracking-[0.4em] uppercase shadow-2xl transition-all duration-500 flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                ENCRYPTING ORDER...
              </>
            ) : (
              <>
                CONFIRM ORDER
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </>
            )}
          </button>
          <p className="text-[10px] text-center mt-6 text-on-surface/30 font-bold uppercase tracking-[0.2em] px-8">
            Transaction protected by StyTab Security Protocol & Editorial Terms
          </p>
        </motion.div>
      </motion.form>
    </main>
  );
}
