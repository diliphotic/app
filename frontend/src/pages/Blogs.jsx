import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Panchakarma', 'Lifestyle', 'Diet', 'Remedies'];

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(`${API}/blogs`);
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
  };

  const filteredBlogs =
    selectedCategory === 'all' ? blogs : blogs.filter((blog) => blog.category === selectedCategory);

  return (
    <div data-testid="blogs-page" className="pt-20">
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ayurveda Blog
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Explore wellness wisdom, Ayurvedic insights, and holistic health tips
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                data-testid={`blog-category-${category}`}
                className={`px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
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
      </section>

      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          {filteredBlogs.length > 0 ? (
            <div className="blog-grid">
              {filteredBlogs.map((blog, index) => (
                <article
                  key={blog.id}
                  data-testid={`blog-${index}`}
                  className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-shadow overflow-hidden card-hover"
                >
                  <img src={blog.image} alt={blog.title} className="w-full h-56 object-cover" />
                  <div className="p-6">
                    <span className="inline-block text-xs font-semibold text-[#7FA650] bg-[#7FA650]/10 px-3 py-1 rounded-full uppercase mb-3">
                      {blog.category}
                    </span>
                    <h2 className="text-2xl font-bold text-[#3F5566] mb-3 line-clamp-2 hover:text-[#7FA650] transition-colors">
                      <Link to={`/blogs/${blog.slug}`}>{blog.title}</Link>
                    </h2>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <User size={16} />
                        <span>{blog.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Link
                      to={`/blogs/${blog.slug}`}
                      className="inline-flex items-center space-x-2 text-[#7FA650] font-semibold hover:text-[#6B8F3E] transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No blog posts available in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blogs;
