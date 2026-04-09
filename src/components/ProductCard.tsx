import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ZoomIn, ZoomOut, X } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const constraintsRef = useRef(null);

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.5, 4));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.5, 1));

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="group relative flex flex-col"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 rounded-2xl mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          
          <button
            onClick={() => setIsZoomOpen(true)}
            className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 backdrop-blur text-black p-3 rounded-full hover:bg-white shadow-lg z-10"
            title="Zoom Image"
          >
            <ZoomIn className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-0 opacity-100 lg:translate-y-16 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-all duration-300 bg-black text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-gray-900 shadow-xl z-20"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
        
        <div className="flex flex-col flex-1">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-medium text-lg text-gray-900">{product.name}</h3>
            <span className="font-medium text-lg">{product.price.toFixed(2)} DH</span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <p className="text-gray-500 text-sm">{product.category}</p>
            {product.colors && (
              <div className="flex gap-1.5">
                {product.colors.map(color => (
                  <div 
                    key={color} 
                    className="w-4 h-4 rounded-full border border-gray-200 shadow-sm"
                    style={{ backgroundColor: color }}
                    title="Available color"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm"
          >
            <button 
              onClick={() => { setIsZoomOpen(false); setScale(1); }} 
              className="absolute top-6 right-6 text-white/70 hover:text-white z-50 p-2"
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full z-50 border border-white/10">
              <button 
                onClick={handleZoomOut} 
                disabled={scale <= 1}
                className="text-white hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed p-2 transition-colors"
              >
                <ZoomOut className="w-6 h-6" />
              </button>
              <div className="text-white/80 font-mono text-sm w-12 text-center">
                {Math.round(scale * 100)}%
              </div>
              <button 
                onClick={handleZoomIn} 
                disabled={scale >= 4}
                className="text-white hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed p-2 transition-colors"
              >
                <ZoomIn className="w-6 h-6" />
              </button>
            </div>

            <div ref={constraintsRef} className="w-full h-full overflow-hidden flex items-center justify-center p-4 md:p-12">
              <motion.img
                src={product.image}
                alt={product.name}
                drag={scale > 1}
                dragConstraints={constraintsRef}
                animate={{ scale }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="max-w-full max-h-full object-contain cursor-grab active:cursor-grabbing rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
