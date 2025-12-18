import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaUsers, FaBox, FaShoppingCart, FaMapMarkerAlt, FaTags, FaStore, FaUser } from 'react-icons/fa';

function Sidebar() {
  const location = useLocation();
  
  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  const menuItems = [
    { name: 'Dashboard', path: user.role === 'SELLER' ? '/seller-dashboard' : '/client-dashboard', icon: FaHome },
    { name: 'Shop', path: '/shop', icon: FaStore, clientOnly: true },
    { name: 'Users', path: '/users', icon: FaUsers, sellerOnly: true },
    { name: 'Categories', path: '/categories', icon: FaTags, sellerOnly: true },
    { name: 'Products', path: '/products', icon: FaBox, sellerOnly: true },
    { name: 'Orders', path: '/orders', icon: FaShoppingCart },
    { name: 'Profile', path: '/profile', icon: FaUser, clientOnly: true },
  ];

  return (
    <div className="w-64 bg-[#1a5f3f] text-white h-screen fixed left-0 top-0 shadow-xl">
      {/* Logo */}
      <div className="p-6 border-b border-[#0f3d28]">
        <h1 className="text-2xl font-bold">GASARO ELEGANCE</h1>
        <p className="text-sm text-green-200">Fashion Shop</p>
      </div>

      {/* Menu Items */}
      <nav className="p-4">
        {menuItems.map((item) => {
          if (item.sellerOnly && user.role !== 'SELLER') {
            return null;
          }
          if (item.clientOnly && user.role !== 'CLIENT') {
            return null;
          }

          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                isActive
                  ? 'bg-[#0f3d28] text-white'
                  : 'text-green-100 hover:bg-[#2d7a54]'
              }`}
            >
              <Icon className="text-xl" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default Sidebar;