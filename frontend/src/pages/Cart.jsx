import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [checkoutStatus, setCheckoutStatus] = useState('idle'); // idle, processing, success
  const [customer, setCustomer] = useState({ name: '', email: '' });

  const handleCheckout = async (e) => {
    e.preventDefault();
    setCheckoutStatus('processing');
    
    try {
      const orderData = {
        customerName: customer.name,
        customerEmail: customer.email,
        items: cart.map(item => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: cartTotal
      };

      await axios.post('http://localhost:5000/api/orders', orderData);
      setCheckoutStatus('success');
      clearCart();
    } catch (err) {
      console.error('Checkout failed:', err);
      alert('Checkout failed. Please try again.');
      setCheckoutStatus('idle');
    }
  };

  if (checkoutStatus === 'success') {
    return (
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center">
        <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-600 rounded-full mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Successful!</h2>
          <p className="text-gray-500 mb-8 text-lg">Thank you for your purchase. Your order has been saved to our database.</p>
          <Link to="/store" className="inline-flex px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center">
        <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full mb-6">
            <ShoppingBag size={40} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your basket is empty</h2>
          <p className="text-gray-500 mb-8 text-lg">Looks like you haven't added anything to your basket yet.</p>
          <Link to="/store" className="inline-flex px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-10">Your Basket</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-6 hover:shadow-md transition-shadow">
              <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
              <div className="flex-1">
                <div className="text-xs font-bold text-indigo-500 uppercase mb-1">{item.category}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                <div className="text-gray-900 font-bold text-lg">${item.price}</div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-200 rounded-xl px-2 py-1 bg-gray-50">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="p-1 hover:text-indigo-600 transition-colors">
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="p-1 hover:text-indigo-600 transition-colors">
                    <Plus size={16} />
                  </button>
                </div>
                <button onClick={() => removeFromCart(item._id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
          
          <button onClick={clearCart} className="text-gray-500 hover:text-red-500 font-semibold transition-colors flex items-center space-x-2">
            <Trash2 size={18} />
            <span>Clear Basket</span>
          </button>
        </div>

        {/* Summary & Checkout Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm sticky top-32">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            
            <form onSubmit={handleCheckout} className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  required 
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  value={customer.name}
                  onChange={(e) => setCustomer({...customer, name: e.target.value})}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  required 
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  value={customer.email}
                  onChange={(e) => setCustomer({...customer, email: e.target.value})}
                  placeholder="john@example.com"
                />
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold uppercase text-sm italic">Free</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-indigo-600">${cartTotal.toFixed(2)}</span>
                </div>
              </div>
              
              <button 
                type="submit"
                disabled={checkoutStatus === 'processing'}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:bg-gray-400"
              >
                {checkoutStatus === 'processing' ? 'Processing...' : 'Place Order'}
              </button>
            </form>
            
            <p className="text-center text-gray-400 text-sm">
              Secure Checkout Powered by DigitalHub
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
