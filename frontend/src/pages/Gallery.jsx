import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'clinic', 'panchakarma', 'products', 'transformations'];

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await axios.get(`${API}/gallery`);
      setImages(response.data);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    }
  };

  const filteredImages =
    selectedCategory === 'all' ? images : images.filter((img) => img.category === selectedCategory);

  return (
    <div data-testid="gallery-page" className="pt-20">
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1519710889408-a3630e5e0962?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Gallery
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Glimpses of our clinic, treatments, and patient transformations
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
                data-testid={`gallery-category-${category}`}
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
          {filteredImages.length > 0 ? (
            <div className="gallery-grid">
              {filteredImages.map((image, index) => (
                <div key={image.id} data-testid={`gallery-img-${index}`} className="gallery-item">
                  <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden">
                    <img src={image.image} alt={image.title} className="w-full h-auto" />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-[#3F5566] mb-1">{image.title}</h3>
                      {image.description && <p className="text-sm text-gray-600">{image.description}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No images available in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
