import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', 'Churna', 'Kashaya', 'Ghruta', 'Taila', 'Tablets', 'Wellness', 'Skin Care', 'Hair Care'];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchTerm]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((product) => product.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  return (
    <div data-testid="products-page" className="pt-20">
      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Ayurvedic Products
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Pure, natural formulations crafted with traditional methods for your wellness journey
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white py-8 border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="w-full lg:w-96 relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="product-search-input"
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2 overflow-x-auto w-full lg:w-auto">
              <Filter size={20} className="text-gray-600 flex-shrink-0" />
              <div className="flex space-x-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    data-testid={`category-filter-${category}`}
                    className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === category
                        ? 'bg-[#7FA650] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          {filteredProducts.length > 0 ? (
            <>
              <div className="mb-6">
                <p className="text-gray-600">
                  Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
              </div>
              <div className="product-grid">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    data-testid={`product-card-${index}`}
                    className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-shadow overflow-hidden card-hover"
                  >
                    <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
                    <div className="p-6">
                      <span className="text-xs font-semibold text-[#7FA650] uppercase tracking-wide">
                        {product.category}
                      </span>
                      {!product.in_stock && (
                        <span className="ml-2 text-xs font-semibold text-red-600 uppercase">Out of Stock</span>
                      )}
                      <h3 className="text-xl font-semibold text-[#3F5566] mt-2 mb-3 line-clamp-1">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-3">{product.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-[#D4793B]">₹{product.price}</span>
                        <Link
                          to={`/products/${product.id}`}
                          data-testid={`view-product-${index}`}
                          className="bg-[#7FA650] text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#6B8F3E] transition-colors"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="max-w-md mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop"
                  alt="No products"
                  className="w-48 h-48 mx-auto mb-6 rounded-full opacity-50"
                />
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                  }}
                  className="bg-[#7FA650] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#6B8F3E] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: '100% Natural', desc: 'No artificial additives' },
              { title: 'Lab Tested', desc: 'Quality assured' },
              { title: 'Traditional Methods', desc: 'Authentic preparation' },
              { title: 'Expert Guidance', desc: 'Consultation available' },
            ].map((badge, index) => (
              <div key={index} className="text-center p-6 bg-[#FAF8F2] rounded-xl">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center text-white text-xl font-bold">
                  ✓
                </div>
                <h4 className="text-base font-semibold text-[#3F5566] mb-1">{badge.title}</h4>
                <p className="text-sm text-gray-600">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
