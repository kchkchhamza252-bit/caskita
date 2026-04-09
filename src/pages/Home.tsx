import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ZoomIn, ZoomOut, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export const Home: React.FC = () => {
  const featuredProducts = products.filter(p => p.featured);
  const location = useLocation();
  const { clearCart, addToCart } = useCart();
  
  // Spotlight Zoom State
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [spotlightScale, setSpotlightScale] = useState(1);
  const spotlightConstraintsRef = useRef(null);

  const handleSpotlightZoomIn = () => setSpotlightScale(prev => Math.min(prev + 0.5, 4));
  const handleSpotlightZoomOut = () => setSpotlightScale(prev => Math.max(prev - 0.5, 1));

  useEffect(() => {
    // Check for successful checkout
    const params = new URLSearchParams(location.search);
    if (params.get('checkout') === 'success') {
      clearCart();
      // In a real app, we'd show a nice toast notification here
      alert('Payment successful! Thank you for your order.');
      // Clean up URL
      window.history.replaceState({}, '', '/');
    }
    if (params.get('checkout') === 'cancel') {
      alert('Payment was cancelled.');
      window.history.replaceState({}, '', '/');
    }
  }, [location, clearCart]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.pinimg.com/1200x/fd/d1/d4/fdd1d4e9ef007ac234bf091671230abd.jpg" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-display text-[12vw] md:text-[8vw] leading-[0.85] font-black uppercase tracking-tighter text-white mb-6">
              Crown Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
                Everyday
              </span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium"
          >
            Premium headwear designed for the modern individual. Elevate your style with our curated collection of caps, hats, and beanies.
          </motion.p>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <button 
              onClick={() => {
                document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="featured" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              Featured Picks
            </h2>
            <p className="text-gray-500 max-w-xl">
              Our most popular styles, crafted with premium materials and designed for everyday wear.
            </p>
          </div>
          <Link 
            to="/research" 
            className="inline-flex items-center gap-2 font-medium border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Spotlight Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-black rounded-3xl overflow-hidden flex flex-col md:flex-row items-center shadow-2xl"
        >
          <div className="w-full md:w-1/2 p-12 md:p-16 lg:p-24 flex flex-col justify-center">
            <span className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-4 block">New Arrival</span>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6">
              Vintage Arizona Edition 76
            </h2>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed">
              Cap Outdoor Casual men and women
            </p>
            <button 
              onClick={() => {
                const product = products.find(p => p.id === 'cap-5');
                if (product) {
                  addToCart(product);
                }
              }}
              className="self-start bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              Shop Now - 100 DH
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full md:w-1/2 h-full min-h-[400px] relative bg-white group">
            <img 
              src="https://img.kwcdn.com/product/fancy/5c50857a-1065-46ca-9e3f-dfd17a24d89d.jpg?imageView2/2/w/800/q/70/format/avif" 
              alt="Cap Outdoor Casual men and women" 
              className="absolute inset-0 w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            
            <button
              onClick={() => setZoomedImage("https://img.kwcdn.com/product/fancy/5c50857a-1065-46ca-9e3f-dfd17a24d89d.jpg?imageView2/2/w/800/q/70/format/avif")}
              className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 backdrop-blur text-black p-3 rounded-full hover:bg-white shadow-lg z-10"
              title="Zoom Image"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Second Spotlight Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-100 rounded-3xl overflow-hidden flex flex-col md:flex-row-reverse items-center shadow-xl"
        >
          <div className="w-full md:w-1/2 p-12 md:p-16 lg:p-24 flex flex-col justify-center">
            <span className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-4 block">Trending Now</span>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter text-black mb-6">
              Vintage Embroidery Letter Cap
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Duckbill Cap for Men and Women, Versatile, Makes the Face Look Smaller, Baseball Cap
            </p>
            <button 
              onClick={() => {
                const product = products.find(p => p.id === 'cap-6');
                if (product) {
                  addToCart(product);
                }
              }}
              className="self-start bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-gray-900 transition-colors flex items-center gap-2"
            >
              Shop Now - 100 DH
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full md:w-1/2 h-full min-h-[400px] relative bg-white group">
            <img 
              src="https://img.kwcdn.com/product/open/2023-08-07/1691385346603-aef22b8db76c49e990fa8fcdbf739567-goods.jpeg?imageView2/2/w/800/q/70/format/avif" 
              alt="Vintage Embroidery Letter Cap" 
              className="absolute inset-0 w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            
            <button
              onClick={() => setZoomedImage("https://img.kwcdn.com/product/open/2023-08-07/1691385346603-aef22b8db76c49e990fa8fcdbf739567-goods.jpeg?imageView2/2/w/800/q/70/format/avif")}
              className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 backdrop-blur text-black p-3 rounded-full hover:bg-white shadow-lg z-10"
              title="Zoom Image"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm"
          >
            <button 
              onClick={() => { setZoomedImage(null); setSpotlightScale(1); }} 
              className="absolute top-6 right-6 text-white/70 hover:text-white z-50 p-2"
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full z-50 border border-white/10">
              <button 
                onClick={handleSpotlightZoomOut} 
                disabled={spotlightScale <= 1}
                className="text-white hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed p-2 transition-colors"
              >
                <ZoomOut className="w-6 h-6" />
              </button>
              <div className="text-white/80 font-mono text-sm w-12 text-center">
                {Math.round(spotlightScale * 100)}%
              </div>
              <button 
                onClick={handleSpotlightZoomIn} 
                disabled={spotlightScale >= 4}
                className="text-white hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed p-2 transition-colors"
              >
                <ZoomIn className="w-6 h-6" />
              </button>
            </div>

            <div ref={spotlightConstraintsRef} className="w-full h-full overflow-hidden flex items-center justify-center p-4 md:p-12">
              <motion.img
                src={zoomedImage}
                alt="Zoomed Product"
                drag={spotlightScale > 1}
                dragConstraints={spotlightConstraintsRef}
                animate={{ scale: spotlightScale }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="max-w-full max-h-full object-contain cursor-grab active:cursor-grabbing rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Brand Story / Banner */}
      <section className="bg-gray-100 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              The Caskita Standard
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              We believe that a cap is more than just an accessory—it's a statement. Every Caskita piece is crafted with meticulous attention to detail, using only the finest materials sourced from around the globe.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              From the structured fit of our classic snapbacks to the relaxed feel of our vintage dad hats, we design headwear that looks good, feels great, and lasts a lifetime.
            </p>
            <Link 
              to="/research" 
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-gray-900 transition-colors"
            >
              Read Our Story
            </Link>
          </div>
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&q=80&w=1000" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-white rounded-full flex items-center justify-center p-4 shadow-xl hidden md:flex">
              <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center text-center">
                <span className="font-display font-bold uppercase tracking-widest text-sm">Est. 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
