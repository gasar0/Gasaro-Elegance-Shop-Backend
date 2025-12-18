import React, { useState, useEffect } from 'react';
import Layout from '../../components/layout/Layout';
import api from '../../api/axios';
import { formatMoney } from '../../utils/helpers';
import toast from 'react-hot-toast';
import { FaShoppingCart, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Shop() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const productsPerPage = 12;

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    loadCart();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchTerm, selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/product/available');
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/category/all');
      setCategories(response.data);
    } catch (error) {
      console.error('Failed to fetch categories');
    }
  };

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  };

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory !== 'ALL') {
      console.log('Selected category:', selectedCategory, 'Type:', typeof selectedCategory);
      console.log('Sample product category:', products[0]?.category);
      filtered = filtered.filter(p => {
        const categoryMatch = String(p.category?.id) === String(selectedCategory);
        console.log(`Product ${p.name} category ${p.category?.id} matches ${selectedCategory}:`, categoryMatch);
        return categoryMatch;
      });
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.name?.toLowerCase().includes(term) ||
        p.description?.toLowerCase().includes(term) ||
        p.productCode?.toLowerCase().includes(term) ||
        p.size?.toLowerCase().includes(term) ||
        p.color?.toLowerCase().includes(term) ||
        p.category?.name?.toLowerCase().includes(term) ||
        String(p.price).includes(term)
      );
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;

    if (existingItem) {
      if (existingItem.quantity >= product.stockQuantity) {
        toast.error('Cannot add more than available stock');
        return;
      }
      newCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    toast.success('Added to cart');
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-8">Loading products...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Shop</h1>
          <button
            onClick={() => navigate('/cart')}
            className="flex items-center space-x-2 px-4 py-2 bg-[#1a5f3f] text-white rounded-lg hover:bg-[#0f3d28]"
          >
            <FaShoppingCart />
            <span>Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <FaSearch className="text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f3f]"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f3f]"
            >
              <option value="ALL">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
          {filteredProducts
            .slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage)
            .map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="text-gray-400">No Image</span>
                )}
              </div>

              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xl font-bold text-[#1a5f3f]">
                    {formatMoney(product.price)}
                  </span>
                  <span className="text-sm text-gray-600">
                    Stock: {product.stockQuantity}
                  </span>
                </div>

                <div className="flex space-x-2 text-xs text-gray-600 mb-4">
                  <span className="bg-gray-100 px-2 py-1 rounded">{product.size}</span>
                  <span className="bg-gray-100 px-2 py-1 rounded">{product.color}</span>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stockQuantity === 0}
                  className="w-full px-4 py-2 bg-[#1a5f3f] text-white rounded-lg hover:bg-[#0f3d28] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No products found
          </div>
        )}

        {/* Pagination */}
        {filteredProducts.length > productsPerPage && (
          <div className="flex justify-center items-center space-x-4 mt-6">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-gray-700">
              Page {currentPage} of {Math.ceil(filteredProducts.length / productsPerPage)}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(Math.ceil(filteredProducts.length / productsPerPage), p + 1))}
              disabled={currentPage === Math.ceil(filteredProducts.length / productsPerPage)}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Shop;
