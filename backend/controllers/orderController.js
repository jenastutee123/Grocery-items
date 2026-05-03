const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, items, totalAmount } = req.body;
    
    const newOrder = new Order({
      customerName,
      customerEmail,
      items,
      totalAmount,
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error('Order Error:', err.message);
    res.status(400).json({ message: err.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
