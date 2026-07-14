import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
  { id: 'mobiles', name: 'Mobiles' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'furniture', name: 'Furniture' },
  { id: 'jewellery', name: 'Jewellery' },
  { id: 'fashion', name: 'Fashion' },
];

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', category: 'mobiles', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setErrorMessage('Please fill in all required fields.');
      setStatus('error');
      return;
    }

    setStatus('loading');

    // Save query to localStorage
    let queries = [];
    try {
      const stored = localStorage.getItem('anil_queries');
      queries = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(queries)) queries = [];
    } catch (e) {
      console.error("Error parsing anil_queries from localStorage:", e);
      queries = [];
    }
    const newQuery = {
      id: 'q-' + Date.now(),
      name: formData.name,
      phone: formData.phone,
      category: formData.category,
      message: formData.message,
      date: new Date().toLocaleString(),
    };
    queries.push(newQuery);
    localStorage.setItem('anil_queries', JSON.stringify(queries));

    // Simulate API loading call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', phone: '', category: 'mobiles', message: '' });
    }, 1500);
  };

  return (
    <section className="py-12 px-6 md:px-12 max-w-3xl mx-auto z-10 relative">
      
      {/* Form Glassmorphism Wrapper */}
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 bg-white/[0.01] shadow-2xl relative overflow-hidden">
        
        {/* Decorative background glows */}
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Title */}
        <div className="text-center mb-10">
          <h3 className="font-display font-extrabold text-2xl text-white uppercase tracking-wider mb-2">
            Send an Enquiry
          </h3>
          <p className="text-slate-400 font-sans text-xs font-light">
            Fill in the details below, and our business desk will connect with you within 2 hours.
          </p>
        </div>

        {/* Real Form Layout */}
        <form onSubmit={handleSubmit} className="space-y-6 text-left relative z-10">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name Input */}
            <div className="flex flex-col">
              <label htmlFor="name" className="text-[10px] font-sans font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className="px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500/50 transition-colors duration-300 font-sans"
                required
              />
            </div>

            {/* Phone Input */}
            <div className="flex flex-col">
              <label htmlFor="phone" className="text-[10px] font-sans font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +91 98765 43210"
                className="px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500/50 transition-colors duration-300 font-sans"
                required
              />
            </div>
          </div>

          {/* Product Category dropdown selection */}
          <div className="flex flex-col">
            <label htmlFor="category" className="text-[10px] font-sans font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">
              Product Interest
            </label>
            <div className="relative">
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500/50 transition-colors duration-300 font-sans appearance-none cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-neutral-900 text-white">
                    {cat.name}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                ▼
              </div>
            </div>
          </div>

          {/* Message Area */}
          <div className="flex flex-col">
            <label htmlFor="message" className="text-[10px] font-sans font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">
              Your Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us about custom configurations or requirements..."
              className="px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500/50 transition-colors duration-300 font-sans resize-none"
              required
            />
          </div>

          {/* Error Prompt */}
          {status === 'error' && (
            <div className="flex items-center space-x-2 text-rose-400 text-xs font-sans mt-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:shadow-[0_0_20px_rgba(14,165,233,0.3)] disabled:opacity-50 text-white font-sans text-xs font-bold tracking-[0.25em] uppercase flex items-center justify-center space-x-2.5 transition-all duration-300 cursor-pointer"
            >
              {status === 'loading' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry</span>
                </>
              )}
            </button>
          </div>

        </form>

        {/* Success animation checkmark particle overlay modal */}
        <AnimatePresence>
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-neutral-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-50"
            >
              {/* Spinning particle checks */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 shadow-[0_0_25px_rgba(16,185,129,0.35)]"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>

              <h4 className="font-display font-extrabold text-2xl text-white uppercase tracking-wider mb-3">
                Enquiry Sent!
              </h4>
              <p className="text-slate-400 font-sans text-sm font-light max-w-sm mb-8 leading-relaxed">
                Thank you for contacting us. Your message has been sent to our desk. Our styling coordinators will call you back shortly.
              </p>

              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-2.5 rounded-xl border border-white/10 bg-white/2 hover:bg-white/5 text-slate-300 hover:text-white font-sans text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
              >
                Close Message
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
