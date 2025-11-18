import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, [slug]);

  const fetchBlog = async () => {
    try {
      const response = await axios.get(`${API}/blogs/${slug}`);
      setBlog(response.data);
    } catch (error) {
      console.error('Error fetching blog:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#7FA650] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Blog post not found</h2>
          <Link to="/blogs" className="text-[#7FA650] hover:underline">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="blog-detail-page" className="pt-20">
      <section className="bg-[#FAF8F2] py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            to="/blogs"
            data-testid="back-to-blogs-btn"
            className="inline-flex items-center space-x-2 text-[#7FA650] hover:text-[#6B8F3E] font-medium"
          >
            <ArrowLeft size={20} />
            <span>Back to Blogs</span>
          </Link>
        </div>
      </section>

      <article className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <span className="inline-block text-sm font-semibold text-[#7FA650] bg-[#7FA650]/10 px-4 py-2 rounded-full uppercase mb-6">
            {blog.category}
          </span>
          <h1
            className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="blog-title"
          >
            {blog.title}
          </h1>
          <div className="flex items-center space-x-6 text-sm text-gray-600 mb-8">
            <div className="flex items-center space-x-2">
              <User size={18} />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar size={18} />
              <span>{new Date(blog.created_at).toLocaleDateString('en-US', { dateStyle: 'long' })}</span>
            </div>
          </div>
          <img src={blog.image} alt={blog.title} className="w-full h-96 object-cover rounded-2xl shadow-2xl mb-8" />
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed" data-testid="blog-content">
            {blog.content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;
