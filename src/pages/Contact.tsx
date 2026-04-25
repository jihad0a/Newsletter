import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, MessageCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SendButton } from '../components/animations/SendButton';
import { TextReveal } from '../components/animations/TextReveal';
import { Magnetic } from '../components/animations/Magnetic';

export default function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        console.error('Contact submission failed:', result.error || 'Unknown error');
        setStatus('error');
      }
    } catch (error) {
      console.error('Contact submit error:', error);
      setStatus('error');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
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
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 32 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-1 bg-primary"
            />
            <div className="overflow-hidden">
              <TextReveal text="GET IN TOUCH" className="font-headline text-5xl font-black tracking-tighter uppercase text-on-surface" />
            </div>
            <p className="text-on-surface/60 max-w-md leading-relaxed">
              Have questions about a drop or your order? Our support team is available 24/7 to assist with your archive.
            </p>
          </motion.div>

          <div className="space-y-8">
            {[
              { icon: Mail, title: 'Email', value: 'stytab00@gmail.com' },
              { icon: MessageCircle, title: 'WhatsApp', value: '+8801632181321' },
              { icon: MapPin, title: 'Studio', value: 'Chattogram' }
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="flex items-start gap-6 group"
              >
                <Magnetic distance={40}>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 transition-colors group-hover:bg-primary group-hover:text-on-primary cursor-pointer"
                  >
                    <item.icon size={20} />
                  </motion.div>
                </Magnetic>
                <div>
                  <h3 className="font-headline font-bold text-xs tracking-widest uppercase text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-on-surface/60 text-sm whitespace-pre-line">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-surface-container rounded-3xl p-8 md:p-12 border border-on-surface/5 shadow-xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-on-surface/40 uppercase ml-1">Name</label>
                <input
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-surface-container-low border border-on-surface/5 rounded-lg p-4 text-sm focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-widest text-on-surface/40 uppercase ml-1">Email</label>
                <input
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-surface-container-low border border-on-surface/5 rounded-lg p-4 text-sm focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface"
                  placeholder="Your Email"
                  type="email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-on-surface/40 uppercase ml-1">Subject</label>
              <input
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-surface-container-low border border-on-surface/5 rounded-lg p-4 text-sm focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface"
                placeholder="Order Inquiry"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest text-on-surface/40 uppercase ml-1">Message</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-surface-container-low border border-on-surface/5 rounded-lg p-4 text-sm focus:ring-1 focus:ring-primary outline-none min-h-[150px] transition-all text-on-surface"
                placeholder="How can we help?"
              />
            </div>
            <SendButton
              status={status}
              defaultText="SEND MESSAGE"
              sentText="MESSAGE SENT"
              className="min-h-[60px]"
            />
            {status === 'success' && <p className="text-[10px] text-primary text-center font-bold tracking-widest uppercase">Thank you. We'll be in touch.</p>}
            {status === 'error' && <p className="text-[10px] text-red-500 text-center font-bold tracking-widest uppercase">Failed. Try again.</p>}
          </form>
        </motion.section>
      </div>
    </main>
  );
}
