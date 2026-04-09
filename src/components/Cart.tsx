import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Loader2, ArrowLeft, CreditCard, Truck, Wallet } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

export const Cart: React.FC = () => {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout'>('cart');
  
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card' // 'card', 'cod', or 'paypal'
  });

  // Reset step when cart opens/closes
  React.useEffect(() => {
    if (!isCartOpen) {
      setTimeout(() => setCheckoutStep('cart'), 300);
    }
  }, [isCartOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    setIsCheckingOut(true);

    if (formData.paymentMethod === 'cod') {
      // Simulate COD processing
      setTimeout(() => {
        setIsCheckingOut(false);
        setIsCartOpen(false);
        clearCart();
        window.location.href = '/?checkout=success';
      }, 1500);
      return;
    }

    if (formData.paymentMethod === 'paypal') {
      // Open PayPal link in new tab
      window.open('https://paypal.me/HaramHamza', '_blank');
      
      // Simulate success after redirecting
      setTimeout(() => {
        setIsCheckingOut(false);
        setIsCartOpen(false);
        clearCart();
        window.location.href = '/?checkout=success';
      }, 1500);
      return;
    }

    // Stripe Checkout
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items, customerInfo: formData }),
      });
      
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('There was an issue with checkout. Please try again.');
      setIsCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                {checkoutStep === 'checkout' && (
                  <button 
                    onClick={() => setCheckoutStep('cart')}
                    className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}
                <h2 className="text-2xl font-display font-bold uppercase tracking-tight flex items-center gap-2">
                  {checkoutStep === 'cart' ? (
                    <><ShoppingBag className="w-6 h-6" /> Your Cart</>
                  ) : (
                    'Checkout'
                  )}
                </h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p className="font-medium">Your cart is empty</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-black underline underline-offset-4 hover:text-gray-600"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : checkoutStep === 'cart' ? (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-medium text-gray-900">{item.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border border-gray-200 rounded-full">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 hover:bg-gray-50 rounded-l-full transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 hover:bg-gray-50 rounded-r-full transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="font-medium">{(item.price * item.quantity).toFixed(2)} DH</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-bold uppercase tracking-widest text-sm text-gray-500">Shipping Information</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-shadow"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                      <input 
                        required
                        type="text" 
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-shadow"
                        placeholder="123 Main St"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                        <input 
                          required
                          type="text" 
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-shadow"
                          placeholder="Casablanca"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                        <input 
                          required
                          type="text" 
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-shadow"
                          placeholder="20000"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <h3 className="font-bold uppercase tracking-widest text-sm text-gray-500">Payment Method</h3>
                    <div className="space-y-3">
                      <label className={cn(
                        "flex items-center p-4 border rounded-xl cursor-pointer transition-all",
                        formData.paymentMethod === 'card' ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-300"
                      )}>
                        <input 
                          type="radio" 
                          name="paymentMethod" 
                          value="card"
                          checked={formData.paymentMethod === 'card'}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-black focus:ring-black border-gray-300"
                        />
                        <div className="ml-3 flex items-center gap-2">
                          <CreditCard className="w-5 h-5 text-gray-600" />
                          <span className="font-medium">Credit Card</span>
                        </div>
                      </label>
                      <label className={cn(
                        "flex items-center p-4 border rounded-xl cursor-pointer transition-all",
                        formData.paymentMethod === 'paypal' ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-300"
                      )}>
                        <input 
                          type="radio" 
                          name="paymentMethod" 
                          value="paypal"
                          checked={formData.paymentMethod === 'paypal'}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-black focus:ring-black border-gray-300"
                        />
                        <div className="ml-3 flex items-center gap-2">
                          <Wallet className="w-5 h-5 text-gray-600" />
                          <span className="font-medium">PayPal</span>
                        </div>
                      </label>
                      <label className={cn(
                        "flex items-center p-4 border rounded-xl cursor-pointer transition-all",
                        formData.paymentMethod === 'cod' ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-300"
                      )}>
                        <input 
                          type="radio" 
                          name="paymentMethod" 
                          value="cod"
                          checked={formData.paymentMethod === 'cod'}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-black focus:ring-black border-gray-300"
                        />
                        <div className="ml-3 flex items-center gap-2">
                          <Truck className="w-5 h-5 text-gray-600" />
                          <span className="font-medium">Payment on Delivery</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gray-100 p-6 bg-gray-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-600 font-medium">Subtotal</span>
                  <span className="text-2xl font-bold">{total.toFixed(2)} DH</span>
                </div>
                {checkoutStep === 'cart' ? (
                  <button
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-4 px-6 rounded-full font-medium text-white transition-all flex items-center justify-center gap-2 bg-black hover:bg-gray-900 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    disabled={isCheckingOut}
                    className={cn(
                      "w-full py-4 px-6 rounded-full font-medium text-white transition-all flex items-center justify-center gap-2",
                      isCheckingOut ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-900 hover:shadow-lg hover:-translate-y-0.5"
                    )}
                  >
                    {isCheckingOut ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : formData.paymentMethod === 'cod' ? (
                      'Complete Order'
                    ) : formData.paymentMethod === 'paypal' ? (
                      'Pay with PayPal'
                    ) : (
                      'Pay Securely'
                    )}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
