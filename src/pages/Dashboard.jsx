import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import api from '../api/axios';
import { FaUsers, FaBox, FaShoppingCart, FaDollarSign } from 'react-icons/fa';
import { formatMoney } from '../utils/helpers';

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fetch dashboard statistics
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

      console.log('Users:', users.data);
      console.log('Products:', products.data);
      console.log('Orders:', orders.data);

      const revenue = orders.data.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

      setStats({
        totalUsers: users.data?.length || 0,
        totalProducts: products.data?.length || 0,
        totalOrders: orders.data?.length || 0,
        totalRevenue: revenue,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // Stat cards data
  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: FaUsers,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: FaBox,
      color: 'bg-green-500',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: FaShoppingCart,
      color: 'bg-purple-500',
    },
    {
      title: 'Total Revenue',
      value: formatMoney(stats.totalRevenue),
      icon: FaDollarSign,
      color: 'bg-yellow-500',
    },
  ];

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-8">Loading dashboard...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">{card.title}</p>
                    <p className="text-2xl font-bold text-gray-800 mt-2">
                      {card.value}
                    </p>
                  </div>
                  <div className={`${card.color} p-4 rounded-lg`}>
                    <Icon className="text-white text-2xl" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Info */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Business Summary
          </h2>
          <div className="space-y-3">
            <p className="text-gray-700">
              📊 Your shop has <span className="font-bold">{stats.totalProducts}</span> products available
            </p>
            <p className="text-gray-700">
              👥 <span className="font-bold">{stats.totalUsers}</span> registered users on the platform
            </p>
            <p className="text-gray-700">
              🛍️ <span className="font-bold">{stats.totalOrders}</span> orders have been placed
            </p>
            <p className="text-gray-700">
              💰 Total revenue: <span className="font-bold text-green-600">{formatMoney(stats.totalRevenue)}</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;