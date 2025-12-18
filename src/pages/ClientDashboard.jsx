import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import api from '../api/axios';
import { FaStore, FaShoppingCart, FaBox, FaUser } from 'react-icons/fa';
import { formatMoney } from '../utils/helpers';

function ClientDashboard() {
  const navigate = useNavigate();
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const fetchMyOrders = async () => {
    try {
      const response = await api.get(`/order/user/${user.id}`);
      setMyOrders(response.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: 'Browse Shop',
      description: 'Explore our products',
      icon: FaStore,
      color: 'bg-[#1a5f3f]',
      path: '/shop',
    },
    {
      title: 'My Cart',
      description: 'View items in cart',
      icon: FaShoppingCart,
      color: 'bg-blue-500',
      path: '/cart',
    },
    {
      title: 'My Orders',
      description: 'Track your orders',
      icon: FaBox,
      color: 'bg-purple-500',
      path: '/orders',
    },
    {
      title: 'My Profile',
      description: 'View your profile',
      icon: FaUser,
      color: 'bg-orange-500',
      path: '/profile',
    },
  ];

  return (
    <Layout>
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {user.firstName}!</h1>
        <p className="text-gray-600 mb-8">Start shopping or track your orders</p>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <div
                key={index}
                onClick={() => navigate(action.path)}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className={`${action.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="text-white text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{action.title}</h3>
                <p className="text-gray-600">{action.description}</p>
              </div>
            );
          })}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Orders</h2>
          {loading ? (
            <p className="text-gray-600">Loading orders...</p>
          ) : myOrders.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
              <button
                onClick={() => navigate('/shop')}
                className="px-6 py-2 bg-[#1a5f3f] text-white rounded-lg hover:bg-[#0f3d28]"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {myOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-800">{order.orderNumber}</p>
                      <p className="text-sm text-gray-600">{new Date(order.orderDate).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#1a5f3f]">{formatMoney(order.totalAmount)}</p>
                      <span className={`text-sm px-2 py-1 rounded ${
                        order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                        order.status === 'CONFIRMED' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default ClientDashboard;
