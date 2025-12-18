import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import api from '../api/axios';
import { FaBox, FaTags, FaShoppingCart, FaUsers, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import { formatMoney } from '../utils/helpers';

function SellerDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [users, products, orders] = await Promise.all([
        api.get('/users/all'),
        api.get('/product/all'),
        api.get('/order/all'),
      ]);

      const revenue = orders.data.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

      setStats({
        totalUsers: users.data?.length || 0,
        totalProducts: products.data?.length || 0,
        totalOrders: orders.data?.length || 0,
        totalRevenue: revenue,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const crudOptions = [
    {
      title: 'Manage Products',
      description: 'Add, edit, and delete products',
      icon: FaBox,
      color: 'bg-blue-500',
      path: '/products',
    },
    {
      title: 'Manage Categories',
      description: 'Organize product categories',
      icon: FaTags,
      color: 'bg-green-500',
      path: '/categories',
    },
    {
      title: 'Manage Orders',
      description: 'Track and update order status',
      icon: FaShoppingCart,
      color: 'bg-purple-500',
      path: '/orders',
    },
    {
      title: 'Manage Users',
      description: 'View and manage users',
      icon: FaUsers,
      color: 'bg-yellow-500',
      path: '/users',
    },
    {
      title: 'Manage Locations',
      description: 'Add and organize locations',
      icon: FaMapMarkerAlt,
      color: 'bg-red-500',
      path: '/locations',
    },
  ];

  return (
    <Layout>
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Seller Dashboard</h1>
        <p className="text-gray-600 mb-8">Business overview and management</p>

        {/* Business Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalUsers}</p>
              </div>
              <div className="bg-blue-500 p-4 rounded-lg">
                <FaUsers className="text-white text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Products</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalProducts}</p>
              </div>
              <div className="bg-green-500 p-4 rounded-lg">
                <FaBox className="text-white text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Orders</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalOrders}</p>
              </div>
              <div className="bg-purple-500 p-4 rounded-lg">
                <FaShoppingCart className="text-white text-2xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{formatMoney(stats.totalRevenue)}</p>
              </div>
              <div className="bg-yellow-500 p-4 rounded-lg">
                <FaDollarSign className="text-white text-2xl" />
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">Management Options</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crudOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <div
                key={index}
                onClick={() => navigate(option.path)}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className={`${option.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="text-white text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{option.title}</h3>
                <p className="text-gray-600">{option.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

export default SellerDashboard;
