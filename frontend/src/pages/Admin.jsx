import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Users, DollarSign, Calendar, Eye } from 'lucide-react';

const Admin = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders');
        setOrders(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalItems = orders.reduce((sum, order) => sum + order.items.reduce((iSum, item) => iSum + item.quantity, 0), 0);

  if (loading) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
        <p className="mt-4 text-gray-500">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-2">Manage your sales and customers in real-time.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-6">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
            <DollarSign size={32} />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total Revenue</div>
            <div className="text-3xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</div>
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-6">
          <div className="p-4 bg-green-50 text-green-600 rounded-2xl">
            <Package size={32} />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total Orders</div>
            <div className="text-3xl font-bold text-gray-900">{orders.length}</div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-6">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
            <Users size={32} />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total Items Sold</div>
            <div className="text-3xl font-bold text-gray-900">{totalItems}</div>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
          <button className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors text-sm">
            Export Data
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Customer</th>
                <th className="px-8 py-4">Items</th>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Total</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="font-bold text-gray-900">{order.customerName}</div>
                    <div className="text-sm text-gray-400">{order.customerEmail}</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="text-sm text-gray-600">
                      {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6 font-bold text-indigo-600">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full uppercase">
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
                      <Eye size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-8 py-20 text-center text-gray-500 italic">
                    No orders found yet. Start selling!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
