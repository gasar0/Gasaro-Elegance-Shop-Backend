import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaUser, FaSearch } from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../../api/axios';

function TopBar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setShowResults(false);
      setSearchResults(null);
      return;
    }
    try {
      const response = await api.get(`/search/global?query=${query}`);
      setSearchResults(response.data);
      setShowResults(true);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  return (
    <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 ml-64">
      <div className="flex justify-between items-center">
        {/* Page Title */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome back!</h2>
          <p className="text-sm text-gray-600">Manage your shop efficiently</p>
        </div>

        {/* Global Search */}
        <div className="flex-1 max-w-md mx-8 relative">
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search products, users, orders..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
              onBlur={() => setTimeout(() => setShowResults(false), 300)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f3f]"
            />
          </div>
          {showResults && searchResults && (
            <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
              {(searchResults.products?.length > 0 || searchResults.users?.length > 0 || searchResults.orders?.length > 0 || searchResults.categories?.length > 0) ? (
                <>
              {searchResults.products?.length > 0 && (
                <div className="p-3 border-b">
                  <h3 className="font-semibold text-sm text-gray-700 mb-2">Products</h3>
                  {searchResults.products.map(p => (
                    <div key={p.id} className="text-sm py-1 hover:bg-gray-50 px-2 rounded cursor-pointer"
                         onClick={() => { 
                           setShowResults(false); 
                           setSearchQuery('');
                           if (user.role === 'SELLER') {
                             navigate('/products', { state: { highlightId: p.id } });
                           } else {
                             navigate('/shop', { state: { productId: p.id } });
                           }
                         }}>
                      {p.name} - {p.productCode}
                    </div>
                  ))}
                </div>
              )}
              {searchResults.users?.length > 0 && user.role === 'SELLER' && (
                <div className="p-3 border-b">
                  <h3 className="font-semibold text-sm text-gray-700 mb-2">Users</h3>
                  {searchResults.users.map(u => (
                    <div key={u.id} className="text-sm py-1 hover:bg-gray-50 px-2 rounded cursor-pointer"
                         onClick={() => { 
                           setShowResults(false); 
                           setSearchQuery('');
                           navigate('/users', { state: { highlightId: u.id } });
                         }}>
                      {u.firstName} {u.lastName} - {u.email}
                    </div>
                  ))}
                </div>
              )}
              {searchResults.users?.length > 0 && user.role === 'CLIENT' && (
                <div className="p-3 border-b">
                  <h3 className="font-semibold text-sm text-gray-700 mb-2">Profile</h3>
                  {searchResults.users.filter(u => u.id === user.id).map(u => (
                    <div key={u.id} className="text-sm py-1 hover:bg-gray-50 px-2 rounded cursor-pointer"
                         onClick={() => { 
                           setShowResults(false); 
                           setSearchQuery('');
                           navigate('/profile');
                         }}>
                      {u.firstName} {u.lastName} - View Profile
                    </div>
                  ))}
                </div>
              )}
              {searchResults.orders?.length > 0 && (
                <div className="p-3">
                  <h3 className="font-semibold text-sm text-gray-700 mb-2">Orders</h3>
                  {searchResults.orders.map(o => (
                    <div key={o.id} className="text-sm py-1 hover:bg-gray-50 px-2 rounded cursor-pointer"
                         onClick={() => { 
                           setShowResults(false); 
                           setSearchQuery('');
                           navigate('/orders', { state: { highlightId: o.id } });
                         }}>
                      {o.orderNumber}
                    </div>
                  ))}
                </div>
              )}
                </>
              ) : (
                <div className="p-4 text-center text-gray-500">
                  No results found
                </div>
              )}
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="font-medium text-gray-800">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-sm text-gray-600">{user.role}</p>
          </div>
          
          <div className="w-10 h-10 bg-[#1a5f3f] rounded-full flex items-center justify-center">
            <FaUser className="text-white" />
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopBar;