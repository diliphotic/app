import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const SuccessStories = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(`${API}/testimonials`);
      setTestimonials(response.data);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  return (
    <div data-testid="success-stories-page" className="pt-20">
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Success Stories
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Real transformations, real healing - hear from our satisfied patients
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  data-testid={`testimonial-${index}`}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-shadow"
                >
                  <div className="flex items-center mb-6">
                    {testimonial.image ? (
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] flex items-center justify-center text-white text-3xl font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div className="ml-4">
                      <h3 className="text-xl font-semibold text-[#3F5566]">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                      <div className="flex mt-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} size={16} className="text-[#D4793B] fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="inline-block text-xs font-semibold text-[#7FA650] bg-[#7FA650]/10 px-3 py-1 rounded-full uppercase">
                      {testimonial.condition}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed italic">"{testimonial.testimonial}"</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No testimonials available at the moment.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
