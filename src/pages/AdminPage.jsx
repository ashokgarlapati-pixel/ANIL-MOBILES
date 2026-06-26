import React, { useState, useEffect } from 'react';
import { Lock, LogOut, Plus, Trash2, Edit2, MessageCircle, Mail, HelpCircle, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock list of categories for selector
const categoriesList = [
  { id: 'mobiles', name: 'Mobiles', storageKey: 'teja_phonesData' },
  { id: 'electronics', name: 'Electronics', storageKey: 'teja_electronicsData' },
  { id: 'furniture', name: 'Furniture', storageKey: 'teja_furnitureData' },
  { id: 'jewellery', name: 'Jewellery', storageKey: 'teja_jewelleryData' },
  { id: 'fashion', name: 'Fashion', storageKey: 'teja_fashionData' },
];

export default function AdminPage() {
  // Authentication states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard navigation tab state: 'products' | 'offers' | 'queries'
  const [activeTab, setActiveTab] = useState('products');

  // Products manager state
  const [selectedCategory, setSelectedCategory] = useState(categoriesList[0]);
  const [productsList, setProductsList] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null); // null or product object
  const [showProductModal, setShowProductModal] = useState(false);
  const [productForm, setProductForm] = useState({
    id: '', name: '', price: '', originalPrice: '', tagline: '', description: '',
    image: '', category: '', visualType: 'suit', visualColor: 'from-slate-700 to-slate-900',
    specsInput: '' // Comma-separated specs label:value
  });

  // Offers manager state
  const [offersList, setOffersList] = useState([]);
  const [limitedDealsList, setLimitedDealsList] = useState([]);
  const [editingOffer, setEditingOffer] = useState(null); // null or offer object
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerForm, setOfferForm] = useState({
    id: '', name: '', category: 'Mobiles', price: '', originalPrice: '', discount: '',
    tagline: '', description: '', image: '', visualColor: 'from-blue-600 to-sky-400',
    isFlashSale: false, hoursLeft: 5
  });

  // Customer Queries state
  const [queriesList, setQueriesList] = useState([]);

  // Check login session on mount
  useEffect(() => {
    const session = sessionStorage.getItem('teja_admin_session');
    if (session === 'active') {
      setIsLoggedIn(true);
    }
  }, []);

  // Reload data lists when tab/category changes
  useEffect(() => {
    if (!isLoggedIn) return;
    loadProducts();
    loadOffers();
    loadQueries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, selectedCategory]);

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'ashokgarlapati89@gmail.com' && password === 'nanna@579') {
      setIsLoggedIn(true);
      sessionStorage.setItem('teja_admin_session', 'active');
      setLoginError('');
    } else {
      setLoginError('Invalid email address or password.');
    }
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('teja_admin_session');
  };

  // Data Loading Helpers
  const loadProducts = () => {
    try {
      const raw = localStorage.getItem(selectedCategory.storageKey);
      if (raw) {
        setProductsList(JSON.parse(raw));
      } else {
        setProductsList([]);
      }
    } catch (e) {
      console.error("Error loading products:", e);
      setProductsList([]);
    }
  };

  const loadOffers = () => {
    try {
      const rawOffers = localStorage.getItem('teja_offersData');
      if (rawOffers) setOffersList(JSON.parse(rawOffers));
    } catch (e) {
      console.error("Error loading offers:", e);
      setOffersList([]);
    }
    try {
      const rawFlash = localStorage.getItem('teja_limitedDeals');
      if (rawFlash) setLimitedDealsList(JSON.parse(rawFlash));
    } catch (e) {
      console.error("Error loading flash deals:", e);
      setLimitedDealsList([]);
    }
  };

  const loadQueries = () => {
    try {
      const raw = localStorage.getItem('teja_queries');
      if (raw) {
        setQueriesList(JSON.parse(raw));
      } else {
        setQueriesList([]);
      }
    } catch (e) {
      console.error("Error loading queries:", e);
      setQueriesList([]);
    }
  };

  // ----------------------------------------------------------------------
  // CRUD FOR PRODUCTS
  // ----------------------------------------------------------------------
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      id: 'prod-' + Date.now(),
      name: '',
      price: '',
      originalPrice: '',
      tagline: '',
      description: '',
      image: '',
      category: selectedCategory.name,
      visualType: 'suit',
      visualColor: 'from-slate-700 to-slate-900',
      specsInput: 'Material:Premium Blend,Care:Dry Clean Only'
    });
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    const specsStr = (prod.specs || []).map(s => `${s.label}:${s.val}`).join(',');
    setProductForm({
      ...prod,
      specsInput: specsStr
    });
    setShowProductModal(true);
  };

  const handleDeleteProduct = (prodId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    const updated = productsList.filter(p => p.id !== prodId);
    localStorage.setItem(selectedCategory.storageKey, JSON.stringify(updated));
    setProductsList(updated);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    
    // Parse specsInput
    const parsedSpecs = productForm.specsInput
      .split(',')
      .map(part => {
        const split = part.split(':');
        return { label: split[0] || 'Specification', val: split[1] || 'Standard' };
      });

    const newProduct = {
      id: productForm.id,
      name: productForm.name,
      category: productForm.category || selectedCategory.name,
      price: productForm.price,
      priceNumber: parseInt(productForm.price.replace(/[^\d]/g, '')) || 0,
      originalPrice: productForm.originalPrice || '',
      originalPriceNumber: productForm.originalPrice ? (parseInt(productForm.originalPrice.replace(/[^\d]/g, '')) || 0) : 0,
      tagline: productForm.tagline,
      description: productForm.description,
      image: productForm.image || 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
      visualType: productForm.visualType,
      visualColor: productForm.visualColor,
      specs: parsedSpecs,
    };

    let updatedList = [];
    if (editingProduct) {
      // Edit
      updatedList = productsList.map(p => p.id === editingProduct.id ? newProduct : p);
    } else {
      // Add
      updatedList = [newProduct, ...productsList];
    }

    localStorage.setItem(selectedCategory.storageKey, JSON.stringify(updatedList));
    setProductsList(updatedList);
    setShowProductModal(false);
  };

  // ----------------------------------------------------------------------
  // CRUD FOR OFFERS
  // ----------------------------------------------------------------------
  const handleOpenAddOffer = (isFlash = false) => {
    setEditingOffer(null);
    setOfferForm({
      id: 'offer-' + Date.now(),
      name: '',
      category: 'Mobiles',
      price: '',
      originalPrice: '',
      discount: '10% OFF',
      tagline: '',
      description: '',
      image: '',
      visualColor: 'from-blue-600 to-sky-400',
      isFlashSale: isFlash,
      hoursLeft: 5
    });
    setShowOfferModal(true);
  };

  const handleOpenEditOffer = (offer, isFlash) => {
    setEditingOffer(offer);
    setOfferForm({
      ...offer,
      isFlashSale: isFlash,
      hoursLeft: offer.hoursLeft || 5
    });
    setShowOfferModal(true);
  };

  const handleDeleteOffer = (id, isFlash) => {
    if (!window.confirm('Are you sure you want to delete this offer?')) return;
    
    if (isFlash) {
      const updated = limitedDealsList.filter(d => d.id !== id);
      localStorage.setItem('teja_limitedDeals', JSON.stringify(updated));
      setLimitedDealsList(updated);
    } else {
      const updated = offersList.filter(d => d.id !== id);
      localStorage.setItem('teja_offersData', JSON.stringify(updated));
      setOffersList(updated);
    }
  };

  const handleSaveOffer = (e) => {
    e.preventDefault();

    if (offerForm.isFlashSale) {
      const newFlash = {
        id: offerForm.id,
        name: offerForm.name,
        category: offerForm.category,
        price: offerForm.price,
        originalPrice: offerForm.originalPrice,
        discount: offerForm.discount,
        hoursLeft: parseInt(offerForm.hoursLeft) || 5,
        image: offerForm.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
        text: offerForm.tagline || `${offerForm.name} Deal`
      };

      let updated = [];
      if (editingOffer) {
        updated = limitedDealsList.map(d => d.id === editingOffer.id ? newFlash : d);
      } else {
        updated = [newFlash, ...limitedDealsList];
      }
      localStorage.setItem('teja_limitedDeals', JSON.stringify(updated));
      setLimitedDealsList(updated);
    } else {
      const newOffer = {
        id: offerForm.id,
        name: offerForm.name,
        category: offerForm.category,
        price: offerForm.price,
        originalPrice: offerForm.originalPrice,
        discount: offerForm.discount,
        priceNumber: parseInt(offerForm.price.replace(/[^\d]/g, '')) || 0,
        originalPriceNumber: parseInt(offerForm.originalPrice.replace(/[^\d]/g, '')) || 0,
        tagline: offerForm.tagline,
        description: offerForm.description,
        image: offerForm.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
        visualColor: offerForm.visualColor,
        visualType: 'sphere',
        specs: [{ label: 'Offer Product', val: 'Limited Stock' }]
      };

      let updated = [];
      if (editingOffer) {
        updated = offersList.map(d => d.id === editingOffer.id ? newOffer : d);
      } else {
        updated = [newOffer, ...offersList];
      }
      localStorage.setItem('teja_offersData', JSON.stringify(updated));
      setOffersList(updated);
    }

    setShowOfferModal(false);
  };

  // ----------------------------------------------------------------------
  // CRUD FOR QUERIES
  // ----------------------------------------------------------------------
  const handleDeleteQuery = (id) => {
    if (!window.confirm('Delete this user query from logs?')) return;
    const updated = queriesList.filter(q => q.id !== id);
    localStorage.setItem('teja_queries', JSON.stringify(updated));
    setQueriesList(updated);
  };

  const handleQueryWhatsApp = (query) => {
    const waNumber = query.phone.replace(/[^\d]/g, '');
    const text = `Hello ${query.name}! This is Teja Digitals responding to your enquiry about our ${query.category} collection. How can we assist you further?`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Reset all database caches to initial static files
  const handleResetDatabase = () => {
    if (!window.confirm('WARNING: This will delete all customized edits and reset all product lists to factory default values. Proceed?')) return;
    localStorage.removeItem('teja_phonesData');
    localStorage.removeItem('teja_electronicsData');
    localStorage.removeItem('teja_furnitureData');
    localStorage.removeItem('teja_jewelleryData');
    localStorage.removeItem('teja_fashionData');
    localStorage.removeItem('teja_offersData');
    localStorage.removeItem('teja_limitedDeals');
    localStorage.removeItem('teja_queries');
    window.location.reload();
  };

  // ----------------------------------------------------------------------
  // RENDER SECURITY SCREEN
  // ----------------------------------------------------------------------
  if (!isLoggedIn) {
    return (
      <div className="w-full min-h-screen bg-luxury-black text-white flex items-center justify-center p-6 relative">
        <div className="absolute inset-0 bg-noise pointer-events-none z-30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }} />

        {/* Login Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 md:p-12 max-w-md w-full border border-white/10 bg-black/60 rounded-3xl relative z-10 text-center shadow-2xl"
        >
          {/* Badge */}
          <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 mx-auto mb-6 shadow-[0_0_15px_rgba(14,165,233,0.25)]">
            <Lock className="w-6 h-6" />
          </div>

          <h2 className="font-display font-extrabold text-2xl tracking-wider text-white uppercase mb-2">
            Admin Console
          </h2>
          <p className="text-slate-400 font-sans text-xs font-light mb-8">
            Access credentials required to manage showroom collections
          </p>

          <form onSubmit={handleLogin} className="space-y-6 text-left">
            <div className="flex flex-col">
              <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ashokgarlapati89@gmail.com"
                className="px-4 py-3.5 rounded-xl bg-black/50 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500/50 font-sans"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] font-sans font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">Security Key</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="px-4 py-3.5 rounded-xl bg-black/50 border border-white/10 text-white text-sm focus:outline-none focus:border-sky-500/50 font-sans"
                required
              />
            </div>

            {loginError && (
              <p className="text-rose-400 text-xs font-sans mt-2 flex items-center gap-1.5 justify-center">
                <span>⚠️</span> {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:shadow-[0_0_20px_rgba(14,165,233,0.3)] text-white font-sans text-xs font-bold tracking-[0.25em] uppercase transition-all duration-300 cursor-pointer"
            >
              Authenticate Portal
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // ----------------------------------------------------------------------
  // RENDER ADMIN DASHBOARD
  // ----------------------------------------------------------------------
  return (
    <div className="w-full min-h-screen bg-neutral-950 text-white p-6 md:p-12 relative">
      <div className="absolute inset-0 bg-noise pointer-events-none z-30" />

      {/* Header Dashboard Banner */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/5 pb-8 mb-8 relative z-10">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-display font-extrabold text-lg shadow-lg shadow-sky-500/10">
            A
          </div>
          <div className="text-left">
            <h1 className="font-display font-black text-2xl tracking-wider uppercase text-white">
              Teja Admin Panel
            </h1>
            <p className="text-slate-400 font-sans text-xs font-light tracking-wide">
              Authenticated Session: <span className="text-sky-300 font-bold">ashokgarlapati89@gmail.com</span>
            </p>
          </div>
        </div>

        {/* Global Reset and Logout options */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handleResetDatabase}
            className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-rose-500/40 bg-white/2 hover:bg-rose-500/5 text-slate-400 hover:text-rose-400 font-sans text-[10px] font-bold tracking-[0.15em] uppercase flex items-center space-x-1.5 transition-all duration-300 cursor-pointer"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Reset Default Lists</span>
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:text-white hover:bg-rose-600 hover:shadow-[0_0_15px_rgba(244,63,94,0.4)] font-sans text-[10px] font-bold tracking-[0.15em] uppercase flex items-center space-x-1.5 transition-all duration-300 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout Portal</span>
          </button>
        </div>
      </div>

      {/* Tabs list row */}
      <div className="max-w-7xl mx-auto flex flex-wrap gap-2 mb-8 relative z-10 border-b border-white/5 pb-4">
        {[
          { id: 'products', name: 'Showroom Products', icon: Database },
          { id: 'offers', name: 'Festival Offers', icon: TagIcon },
          { id: 'queries', name: 'Customer Enquiries', icon: Mail }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 rounded-xl font-sans text-[10px] font-bold tracking-[0.2em] uppercase flex items-center space-x-2.5 transition-all duration-300 cursor-pointer ${
                isActive 
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/10' 
                  : 'bg-white/3 border border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* ----------------------------------------------------------------------
          TAB: SHOWROOM PRODUCTS
          ---------------------------------------------------------------------- */}
      {activeTab === 'products' && (
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Sub-selector Category list */}
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
            <div className="flex space-x-2 bg-black/40 border border-white/5 p-1 rounded-xl">
              {categoriesList.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-[9px] font-sans font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    selectedCategory.id === cat.id 
                      ? 'bg-white/10 text-white font-extrabold' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <button
              onClick={handleOpenAddProduct}
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] text-white font-sans text-[10px] font-bold tracking-[0.15em] uppercase flex items-center space-x-1.5 transition-all duration-300 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add {selectedCategory.name}</span>
            </button>
          </div>

          {/* Products List Grid/Table */}
          <div className="glass-panel border border-white/5 rounded-3xl overflow-hidden bg-black/30">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02] text-slate-400 font-sans text-[9px] font-extrabold tracking-[0.2em] uppercase">
                    <th className="p-5">Product</th>
                    <th className="p-5">Tagline</th>
                    <th className="p-5">Offer Price</th>
                    <th className="p-5">Actual Price</th>
                    <th className="p-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {productsList.map((prod) => (
                    <tr key={prod.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors duration-300">
                      <td className="p-5 flex items-center space-x-4">
                        <img src={prod.image} alt={prod.name} className="w-12 h-12 object-cover rounded-lg border border-white/10 shrink-0" />
                        <div>
                          <span className="text-[8px] font-mono tracking-widest text-slate-500 block">ID: {prod.id}</span>
                          <span className="text-sm font-display font-bold text-white block">{prod.name}</span>
                        </div>
                      </td>
                      <td className="p-5 text-slate-400 font-sans text-xs max-w-xs truncate">
                        {prod.tagline}
                      </td>
                      <td className="p-5 font-mono text-sm text-sky-300 font-bold">
                        {prod.price}
                      </td>
                      <td className="p-5 font-mono text-xs text-slate-500 line-through">
                        {prod.originalPrice || '—'}
                      </td>
                      <td className="p-5 text-right">
                        <div className="inline-flex space-x-2">
                          <button
                            onClick={() => handleOpenEditProduct(prod)}
                            className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 hover:text-white hover:bg-sky-500 transition-colors duration-300 cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod.id)}
                            className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:text-white hover:bg-rose-500 transition-colors duration-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {productsList.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-slate-500 font-sans text-xs">
                        No products available in this category. Click "+ Add" to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ----------------------------------------------------------------------
          TAB: FESTIVAL OFFERS
          ---------------------------------------------------------------------- */}
      {activeTab === 'offers' && (
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header Row: Standard deals */}
          <div className="flex items-center justify-between gap-6 mb-6">
            <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
              Core Grid Offers (8 Cards)
            </h3>
            <button
              onClick={() => handleOpenAddOffer(false)}
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] text-white font-sans text-[10px] font-bold tracking-[0.15em] uppercase flex items-center space-x-1.5 transition-all duration-300 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Grid Offer</span>
            </button>
          </div>

          <div className="glass-panel border border-white/5 rounded-3xl overflow-hidden bg-black/30 mb-12">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02] text-slate-400 font-sans text-[9px] font-extrabold tracking-[0.2em] uppercase">
                  <th className="p-5">Deal Product</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Deal Price</th>
                  <th className="p-5">Struck Price</th>
                  <th className="p-5">Discount</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {offersList.map((offer) => (
                  <tr key={offer.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors duration-300">
                    <td className="p-5 flex items-center space-x-4">
                      <img src={offer.image} alt={offer.name} className="w-12 h-12 object-cover rounded-lg border border-white/10 shrink-0" />
                      <span className="text-sm font-display font-bold text-white block">{offer.name}</span>
                    </td>
                    <td className="p-5 text-slate-400 text-xs font-sans">{offer.category}</td>
                    <td className="p-5 font-mono text-sm text-amber-300 font-bold">{offer.price}</td>
                    <td className="p-5 font-mono text-xs text-slate-500 line-through">{offer.originalPrice}</td>
                    <td className="p-5"><span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-[10px] text-rose-400 font-bold">{offer.discount}</span></td>
                    <td className="p-5 text-right">
                      <div className="inline-flex space-x-2">
                        <button
                          onClick={() => handleOpenEditOffer(offer, false)}
                          className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 hover:text-white hover:bg-sky-500 transition-colors duration-300 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteOffer(offer.id, false)}
                          className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:text-white hover:bg-rose-500 transition-colors duration-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Limited Time deals */}
          <div className="flex items-center justify-between gap-6 mb-6">
            <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
              Limited Flash Offers (3 Horizontal)
            </h3>
            <button
              onClick={() => handleOpenAddOffer(true)}
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] text-white font-sans text-[10px] font-bold tracking-[0.15em] uppercase flex items-center space-x-1.5 transition-all duration-300 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Flash Offer</span>
            </button>
          </div>

          <div className="glass-panel border border-white/5 rounded-3xl overflow-hidden bg-black/30">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02] text-slate-400 font-sans text-[9px] font-extrabold tracking-[0.2em] uppercase">
                  <th className="p-5">Flash Product</th>
                  <th className="p-5">Category</th>
                  <th className="p-5">Deal Price</th>
                  <th className="p-5">Struck Price</th>
                  <th className="p-5">Countdown (Hrs)</th>
                  <th className="p-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {limitedDealsList.map((deal) => (
                  <tr key={deal.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors duration-300">
                    <td className="p-5 flex items-center space-x-4">
                      <img src={deal.image} alt={deal.name} className="w-12 h-12 object-cover rounded-lg border border-white/10 shrink-0" />
                      <span className="text-sm font-display font-bold text-white block">{deal.name}</span>
                    </td>
                    <td className="p-5 text-slate-400 text-xs font-sans">{deal.category}</td>
                    <td className="p-5 font-mono text-sm text-amber-300 font-bold">{deal.price}</td>
                    <td className="p-5 font-mono text-xs text-slate-500 line-through">{deal.originalPrice}</td>
                    <td className="p-5 font-mono text-xs text-rose-400 font-bold">{deal.hoursLeft} Hours left</td>
                    <td className="p-5 text-right">
                      <div className="inline-flex space-x-2">
                        <button
                          onClick={() => handleOpenEditOffer(deal, true)}
                          className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 hover:text-white hover:bg-sky-500 transition-colors duration-300 cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteOffer(deal.id, true)}
                          className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:text-white hover:bg-rose-500 transition-colors duration-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* ----------------------------------------------------------------------
          TAB: CUSTOMER ENQUIRIES
          ---------------------------------------------------------------------- */}
      {activeTab === 'queries' && (
        <div className="max-w-7xl mx-auto relative z-10 animate-fade-in">
          
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
              Submitted User Enquiries
            </h3>
            <span className="px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 font-mono text-xs font-bold">
              {queriesList.length} Queries Logged
            </span>
          </div>

          <div className="space-y-6">
            {queriesList.map((q) => (
              <div
                key={q.id}
                className="glass-panel p-6 rounded-3xl border border-white/5 bg-white/[0.01] hover:border-sky-500/10 transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6"
              >
                {/* Query details */}
                <div className="text-left w-full md:w-auto">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-display font-extrabold text-base text-white">{q.name}</span>
                    <span className="text-[9px] font-mono tracking-widest text-slate-500">DATE: {q.date}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-[9px] text-sky-400 font-bold uppercase">{q.category}</span>
                  </div>
                  <div className="text-sky-300 font-mono text-xs font-bold mb-3">{q.phone}</div>
                  <p className="text-slate-400 font-sans text-xs font-light max-w-2xl leading-relaxed bg-black/30 p-4 rounded-xl border border-white/5">
                    {q.message}
                  </p>
                </div>

                {/* Query actions */}
                <div className="flex md:flex-col gap-3 shrink-0 w-full md:w-auto">
                  <button
                    onClick={() => handleQueryWhatsApp(q)}
                    className="w-full md:w-auto px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] text-white font-sans text-[9px] font-bold tracking-[0.15em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white/10" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={() => handleDeleteQuery(q.id)}
                    className="w-full md:w-auto px-4 py-3 rounded-xl border border-white/10 hover:border-rose-500 bg-white/2 hover:bg-rose-500/5 text-slate-400 hover:text-rose-400 font-sans text-[9px] font-bold tracking-[0.15em] uppercase flex items-center justify-center space-x-1.5 transition-all duration-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>

              </div>
            ))}

            {queriesList.length === 0 && (
              <div className="glass-panel p-16 rounded-3xl border border-white/5 bg-black/40 text-center text-slate-500 font-sans text-xs">
                No user enquiries logged yet in the database.
              </div>
            )}
          </div>

        </div>
      )}

      {/* ----------------------------------------------------------------------
          MODAL: PRODUCT CREATION & UPDATE
          ---------------------------------------------------------------------- */}
      <AnimatePresence>
        {showProductModal && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProductModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 25 }}
              className="glass-panel max-w-xl w-full rounded-3xl border border-white/10 bg-neutral-900 p-8 max-h-[85vh] overflow-y-auto relative z-10 shadow-2xl"
            >
              <h3 className="font-display font-extrabold text-lg text-white uppercase tracking-wider mb-6 pb-2 border-b border-white/5">
                {editingProduct ? 'Edit Showroom Product' : 'Add New Product'}
              </h3>

              <form onSubmit={handleSaveProduct} className="space-y-5 text-left text-xs">
                <div className="flex flex-col">
                  <label className="text-slate-400 font-sans font-semibold mb-2">Product Name</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="e.g. Ultra Slim LED"
                    className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Offer Price (Discounted)</label>
                    <input
                      type="text"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      placeholder="e.g. ₹89,999"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                      required
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Actual Price (Original)</label>
                    <input
                      type="text"
                      value={productForm.originalPrice || ''}
                      onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                      placeholder="e.g. ₹99,999"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-slate-400 font-sans font-semibold mb-2">Tagline</label>
                  <input
                    type="text"
                    value={productForm.tagline}
                    onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })}
                    placeholder="e.g. Infinite Contrast. Smart Eco."
                    className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-slate-400 font-sans font-semibold mb-2">Description</label>
                  <textarea
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    rows={3}
                    placeholder="Provide details about premium properties..."
                    className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50 resize-none"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-slate-400 font-sans font-semibold mb-2">Image URL</label>
                  <input
                    type="text"
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    placeholder="Unsplash or direct image asset URL"
                    className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Visual SVG Type</label>
                    <select
                      value={productForm.visualType}
                      onChange={(e) => setProductForm({ ...productForm, visualType: e.target.value })}
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                    >
                      <option value="titanium">Titanium Phone</option>
                      <option value="foldable">Foldable Phone</option>
                      <option value="sphere">Electric Sphere</option>
                      <option value="chair">Abstract Chair</option>
                      <option value="table">Abstract Table</option>
                      <option value="wardrobe">Wardrobe Outline</option>
                      <option value="necklace">Necklace Pendant</option>
                      <option value="ring">Gold Diamond Ring</option>
                      <option value="coat">Designer Coat</option>
                      <option value="suit">Tailored Suit</option>
                    </select>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Gradient Accent Color</label>
                    <input
                      type="text"
                      value={productForm.visualColor}
                      onChange={(e) => setProductForm({ ...productForm, visualColor: e.target.value })}
                      placeholder="e.g. from-indigo-500 to-purple-600"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-slate-400 font-sans font-semibold mb-2 flex items-center gap-1">
                    <span>Specifications (Format: Label:Value, comma-separated)</span>
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                  </label>
                  <input
                    type="text"
                    value={productForm.specsInput}
                    onChange={(e) => setProductForm({ ...productForm, specsInput: e.target.value })}
                    placeholder="e.g. Size:65 Inch,Refresh:120Hz,Sound:40W"
                    className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50 font-mono text-[10px]"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-sky-500 text-white hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all cursor-pointer font-bold uppercase tracking-wider"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------------------------
          MODAL: FESTIVAL OFFER CREATION & UPDATE
          ---------------------------------------------------------------------- */}
      <AnimatePresence>
        {showOfferModal && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOfferModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 25 }}
              className="glass-panel max-w-xl w-full rounded-3xl border border-white/10 bg-neutral-900 p-8 max-h-[85vh] overflow-y-auto relative z-10 shadow-2xl"
            >
              <h3 className="font-display font-extrabold text-lg text-white uppercase tracking-wider mb-6 pb-2 border-b border-white/5">
                {editingOffer ? 'Edit Festival Offer' : 'Add New Offer'}
              </h3>

              <form onSubmit={handleSaveOffer} className="space-y-5 text-left text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Offer Product Name</label>
                    <input
                      type="text"
                      value={offerForm.name}
                      onChange={(e) => setOfferForm({ ...offerForm, name: e.target.value })}
                      placeholder="e.g. iPad Air M2"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                      required
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Category Segment</label>
                    <select
                      value={offerForm.category}
                      onChange={(e) => setOfferForm({ ...offerForm, category: e.target.value })}
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50 cursor-pointer"
                    >
                      <option value="Mobiles">Mobiles</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Furniture">Furniture</option>
                      <option value="Jewellery">Jewellery</option>
                      <option value="Fashion">Fashion</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Offer Price</label>
                    <input
                      type="text"
                      value={offerForm.price}
                      onChange={(e) => setOfferForm({ ...offerForm, price: e.target.value })}
                      placeholder="e.g. ₹49,999"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                      required
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Original Price</label>
                    <input
                      type="text"
                      value={offerForm.originalPrice}
                      onChange={(e) => setOfferForm({ ...offerForm, originalPrice: e.target.value })}
                      placeholder="e.g. ₹59,900"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                      required
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Discount Label</label>
                    <input
                      type="text"
                      value={offerForm.discount}
                      onChange={(e) => setOfferForm({ ...offerForm, discount: e.target.value })}
                      placeholder="e.g. 16% OFF"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-slate-400 font-sans font-semibold mb-2">Tagline / Short Text</label>
                  <input
                    type="text"
                    value={offerForm.tagline}
                    onChange={(e) => setOfferForm({ ...offerForm, tagline: e.target.value })}
                    placeholder="e.g. Adaptive screen size deal"
                    className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-slate-400 font-sans font-semibold mb-2">Image URL</label>
                  <input
                    type="text"
                    value={offerForm.image}
                    onChange={(e) => setOfferForm({ ...offerForm, image: e.target.value })}
                    placeholder="Unsplash direct link or specs photo"
                    className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                  />
                </div>

                {offerForm.isFlashSale ? (
                  <div className="flex flex-col">
                    <label className="text-slate-400 font-sans font-semibold mb-2">Hours Left (Flash Count)</label>
                    <input
                      type="number"
                      value={offerForm.hoursLeft}
                      onChange={(e) => setOfferForm({ ...offerForm, hoursLeft: e.target.value })}
                      placeholder="e.g. 5"
                      className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                      required
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-slate-400 font-sans font-semibold mb-2">Description</label>
                      <textarea
                        value={offerForm.description}
                        onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                        rows={2}
                        placeholder="Detailed specifications info..."
                        className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50 resize-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-slate-400 font-sans font-semibold mb-2">Visual Glow Color</label>
                      <input
                        type="text"
                        value={offerForm.visualColor}
                        onChange={(e) => setOfferForm({ ...offerForm, visualColor: e.target.value })}
                        placeholder="e.g. from-blue-600 to-sky-400"
                        className="px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:border-sky-500/50"
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-3 pt-4 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => setShowOfferModal(false)}
                    className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-sky-500 text-white hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all cursor-pointer font-bold uppercase tracking-wider"
                  >
                    Save Offer
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Simple local Tag icon since Tag might not be in Lucide ES bundle
function TagIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
      <path d="M6 6h.01" />
    </svg>
  );
}
