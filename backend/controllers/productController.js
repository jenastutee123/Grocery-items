const Product = require('../models/Product');
const mongoose = require('mongoose');

// Mock data for fallback when DB is not connected
const mockProducts = [
  { _id: '1', name: 'Premium UI Kit', price: 49, category: 'Templates', description: 'A modern UI kit for Figma and React.', imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800' },
  { _id: '2', name: 'SaaS Dashboard', price: 99, category: 'Admin Panel', description: 'Complete dashboard template with Dark Mode.', imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
  { _id: '5', name: 'Premium Basmati Rice', price: 15, category: 'Groceries', description: 'Long-grain aromatic basmati rice.', imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800' },
  { _id: '6', name: 'Whole Wheat Flour', price: 10, category: 'Groceries', description: 'Organic stone-ground whole wheat flour.', imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800' },
  { _id: '7', name: 'Lays Classic Chips', price: 2, category: 'Groceries', description: 'Crispy salted potato chips.', imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800' },
  { _id: '8', name: 'Kurkure Masala Munch', price: 2, category: 'Groceries', description: 'Crunchy spicy corn-based snack.', imageUrl: 'https://images.unsplash.com/photo-1599490659223-930b4478707d?auto=format&fit=crop&q=80&w=800' },
  { _id: '9', name: 'Fresh Whole Milk', price: 4, category: 'Groceries', description: 'Pure farm-fresh whole milk (1L).', imageUrl: 'https://images.unsplash.com/photo-1550583724-125581bf274c?auto=format&fit=crop&q=80&w=800' },
  { _id: '10', name: 'Pure Organic Honey', price: 12, category: 'Groceries', description: 'Raw, unfiltered organic honey.', imageUrl: 'https://images.unsplash.com/photo-1471943311424-646960669fbc?auto=format&fit=crop&q=80&w=800' },
  { _id: '11', name: 'Crunchy Muesli', price: 8, category: 'Groceries', description: 'Healthy breakfast muesli with nuts and seeds.', imageUrl: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&q=80&w=800' },
  { _id: '12', name: 'Organic Red Lentils', price: 3, category: 'Groceries', description: 'Nutritious organic red lentils (Pulses).', imageUrl: 'https://images.unsplash.com/photo-1585996838426-60de159b5cb2?auto=format&fit=crop&q=80&w=800' },
  { _id: '13', name: 'White Sugar', price: 2, category: 'Groceries', description: 'Pure refined white sugar.', imageUrl: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&q=80&w=800' },
  { _id: '14', name: 'Organic Jaggery', price: 4, category: 'Groceries', description: 'Unrefined healthy jaggery block.', imageUrl: 'https://images.unsplash.com/photo-1616645258469-813ef6a64391?auto=format&fit=crop&q=80&w=800' },
  { _id: '15', name: 'Fresh Curd', price: 2, category: 'Groceries', description: 'Creamy homemade-style fresh curd (Yogurt).', imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800' },
  { _id: '16', name: 'Farm Fresh Eggs', price: 3, category: 'Groceries', description: 'Pack of 6 organic farm fresh eggs.', imageUrl: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800' },
  { _id: '17', name: 'Sea Salt', price: 1, category: 'Groceries', description: 'Natural iodized sea salt.', imageUrl: 'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&q=80&w=800' },
  { _id: '18', name: 'Red Chilli Powder', price: 1, category: 'Groceries', description: 'Spicy sun-dried red chilli powder.', imageUrl: 'https://images.unsplash.com/photo-1588253518679-1296b44310ee?auto=format&fit=crop&q=80&w=800' },
  { _id: '19', name: 'Frozen Mixed Veggies', price: 5, category: 'Groceries', description: 'Mix of peas, carrots, and corn.', imageUrl: 'https://images.unsplash.com/photo-1590779033100-9f60702a0532?auto=format&fit=crop&q=80&w=800' },
  { _id: '20', name: 'Vanilla Ice Cream', price: 6, category: 'Groceries', description: 'Rich and creamy classic vanilla ice cream.', imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800' },
  { _id: '21', name: 'Sunflower Cooking Oil', price: 8, category: 'Groceries', description: 'Pure sunflower oil for cooking (1L).', imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800' }
];

// Get all products
exports.getProducts = async (req, res) => {
  try {
    // Check if connected to MongoDB
    if (mongoose.connection.readyState !== 1) {
      console.log('MongoDB not connected, returning mock data');
      return res.json(mockProducts);
    }
    const products = await Product.find();
    res.json(products.length > 0 ? products : mockProducts);
  } catch (err) {
    console.error('API Error:', err.message);
    res.json(mockProducts); // Fallback to mock data on error
  }
};

// Get single product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      const mockProduct = mockProducts.find(p => p._id === req.params.id);
      if (mockProduct) return res.json(mockProduct);
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    const mockProduct = mockProducts.find(p => p._id === req.params.id);
    if (mockProduct) return res.json(mockProduct);
    res.status(500).json({ message: err.message });
  }
};

// Create product (Admin only in real app)
exports.createProduct = async (req, res) => {
  const product = new Product({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    imageUrl: req.body.imageUrl,
    category: req.body.category,
    downloadUrl: req.body.downloadUrl,
  });

  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
