import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data); // Show all products
        setLoading(false);
      } catch (err) {
        console.error(err);
        // Fallback for demo if backend isn't running
        setProducts([
          { _id: '1', name: 'Premium UI Kit', price: 49, category: 'Templates', description: 'A modern UI kit for Figma and React.', imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800' },
          { _id: '2', name: 'SaaS Dashboard', price: 99, category: 'Admin Panel', description: 'Complete dashboard template with Dark Mode.', imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
          { _id: '5', name: 'Premium Basmati Rice', price: 15, category: 'Groceries', description: 'Long-grain aromatic basmati rice.', imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800' },
          { _id: '6', name: 'Whole Wheat Flour', price: 10, category: 'Groceries', description: 'Organic stone-ground whole wheat flour.', imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800' },
          { _id: '7', name: 'Lays Classic Chips', price: 2, category: 'Groceries', description: 'Crispy salted potato chips.', imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800' },
          { _id: '8', name: 'Kurkure Masala Munch', price: 2, category: 'Groceries', description: 'Crunchy spicy corn-based snack.', imageUrl: 'https://images.unsplash.com/photo-1599490659223-930b4478707d?auto=format&fit=crop&q=80&w=800' },
          { _id: '9', name: 'Fresh Whole Milk', price: 4, category: 'Groceries', description: 'Pure farm-fresh whole milk (1L).', imageUrl: 'https://images.unsplash.com/photo-1550583724-125581bf274c?auto=format&fit=crop&q=80&w=800' },
          { _id: '10', name: 'Pure Organic Honey', price: 12, category: 'Groceries', description: 'Raw, unfiltered organic honey.', imageUrl: 'https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&q=80&w=800' },
          { _id: '11', name: 'Crunchy Muesli', price: 8, category: 'Groceries', description: 'Healthy breakfast muesli with nuts and seeds.', imageUrl: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&q=80&w=800' },
        ]);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <Hero />
      
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
              <p className="text-gray-500">Handpicked assets for your next project</p>
            </div>
            <button className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
              View All Products &rarr;
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
