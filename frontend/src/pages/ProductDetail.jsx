import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Check } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API}/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    toast.success(`Added ${quantity} ${product.name} to cart!`, {
      description: 'Checkout coming soon',
    });
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#7FA650] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Product not found</h2>
          <Link to="/products" className="text-[#7FA650] hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="product-detail-page" className="pt-20">
      {/* Breadcrumb */}
      <section className="bg-[#FAF8F2] py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            to="/products"
            data-testid="back-to-products-btn"
            className="inline-flex items-center space-x-2 text-[#7FA650] hover:text-[#6B8F3E] font-medium"
          >
            <ArrowLeft size={20} />
            <span>Back to Products</span>
          </Link>
        </div>
      </section>

      {/* Product Detail */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-2xl shadow-2xl"
                data-testid="product-image"
              />
            </div>

            {/* Product Info */}
            <div>
              <span className="inline-block bg-[#7FA650] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
                {product.category}
              </span>
              <h1
                className="text-3xl lg:text-4xl font-bold text-[#3F5566] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
                data-testid="product-name"
              >
                {product.name}
              </h1>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">{product.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-[#D4793B]" data-testid="product-price">
                  ₹{product.price}
                </span>
                {!product.in_stock && (
                  <span className="ml-4 text-red-600 font-semibold">Out of Stock</span>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity:</label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    data-testid="decrease-quantity-btn"
                    className="w-10 h-10 bg-gray-200 rounded-full font-bold text-gray-700 hover:bg-gray-300 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-12 text-center" data-testid="quantity-display">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    data-testid="increase-quantity-btn"
                    className="w-10 h-10 bg-gray-200 rounded-full font-bold text-gray-700 hover:bg-gray-300 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.in_stock}
                data-testid="add-to-cart-btn"
                className={`flex items-center space-x-2 px-8 py-4 rounded-full font-semibold text-white transition-all ${
                  product.in_stock
                    ? 'bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] hover:shadow-lg hover:-translate-y-0.5'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingCart size={20} />
                <span>{product.in_stock ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>

              <p className="text-sm text-gray-500 mt-4">
                <span className="font-semibold">Note:</span> Checkout feature coming soon. Cash on Delivery and Online
                Payment will be available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Information Tabs */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="space-y-8">
            {/* Ingredients */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#3F5566] mb-4 flex items-center space-x-2">
                <Check size={24} className="text-[#7FA650]" />
                <span>Ingredients</span>
              </h3>
              <p className="text-base text-gray-700 leading-relaxed">{product.ingredients}</p>
            </div>

            {/* Uses */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#3F5566] mb-4 flex items-center space-x-2">
                <Check size={24} className="text-[#7FA650]" />
                <span>Uses</span>
              </h3>
              <p className="text-base text-gray-700 leading-relaxed">{product.uses}</p>
            </div>

            {/* Benefits */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#3F5566] mb-4 flex items-center space-x-2">
                <Check size={24} className="text-[#7FA650]" />
                <span>Benefits</span>
              </h3>
              <p className="text-base text-gray-700 leading-relaxed">{product.benefits}</p>
            </div>

            {/* How to Use */}
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#3F5566] mb-4 flex items-center space-x-2">
                <Check size={24} className="text-[#7FA650]" />
                <span>How to Use</span>
              </h3>
              <p className="text-base text-gray-700 leading-relaxed">{product.how_to_use}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="section-padding bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Need Guidance?
          </h2>
          <p className="text-base lg:text-lg mb-8 max-w-2xl mx-auto">
            Consult with our Ayurvedic experts to find the right products and treatment plan for your needs.
          </p>
          <Link
            to="/video-consultation"
            data-testid="consult-expert-btn"
            className="bg-white text-[#7FA650] px-8 py-4 rounded-full font-semibold hover:bg-[#FAF8F2] hover:shadow-xl transition-all inline-block"
          >
            Consult Our Experts
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
