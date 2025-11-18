import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import { Leaf, Heart, Shield, Award, ArrowRight, Star } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchTestimonials();
    fetchProducts();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(`${API}/testimonials?featured=true`);
      setTestimonials(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const heroSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
  };

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1600&h=900&fit=crop',
      title: 'Authentic Ayurvedic Healing in Kolhapur',
      subtitle: 'Experience traditional wellness with modern care',
    },
    {
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&h=900&fit=crop',
      title: 'Specialized Panchakarma Treatments',
      subtitle: 'Vamana • Virechana • Basti • Nasya • Raktamokshana',
    },
    {
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1600&h=900&fit=crop',
      title: 'Natural Wellness • Holistic Treatment',
      subtitle: 'Scientific Ayurveda for complete body-mind balance',
    },
  ];

  return (
    <div data-testid="home-page" className="pt-20">
      {/* Hero Slider */}
      <section data-testid="hero-section" className="relative">
        <Slider {...heroSettings}>
          {heroSlides.map((slide, index) => (
            <div key={index}>
              <div
                className="hero-slide"
                style={{
                  backgroundImage: `url(${slide.image})`,
                }}
              >
                <div className="hero-overlay" />
                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                  <h1
                    className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 leading-tight"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                    data-testid={`hero-title-${index}`}
                  >
                    {slide.title}
                  </h1>
                  <p className="text-base sm:text-lg lg:text-xl mb-8 max-w-3xl mx-auto">{slide.subtitle}</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/video-consultation"
                      data-testid="book-appointment-btn"
                      className="bg-white text-[#3F5566] px-8 py-4 rounded-full font-semibold hover:bg-[#FAF8F2] hover:shadow-xl transition-all inline-block"
                    >
                      Book Appointment
                    </Link>
                    <Link
                      to="/video-consultation"
                      data-testid="video-consult-btn"
                      className="bg-[#D4793B] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#C67238] hover:shadow-xl transition-all inline-block"
                    >
                      Video Consult
                    </Link>
                    <Link
                      to="/therapies"
                      data-testid="explore-therapies-btn"
                      className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#3F5566] transition-all inline-block"
                    >
                      Explore Therapies
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: 'Authentic Ayurveda', desc: 'Traditional wisdom backed by modern science' },
              { icon: Heart, title: 'Holistic Care', desc: 'Complete body-mind-spirit wellness' },
              { icon: Shield, title: 'Certified Treatments', desc: 'BAMS qualified practitioners' },
              { icon: Award, title: '10+ Years Experience', desc: 'Trusted by thousands in Kolhapur' },
            ].map((feature, index) => (
              <div
                key={index}
                data-testid={`feature-${index}`}
                className="text-center p-6 rounded-xl bg-[#FAF8F2] hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center">
                  <feature.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#3F5566] mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&h=600&fit=crop"
                alt="About Swayambhu Ayurveda"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2
                className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Welcome to Swayambhu Ayurveda
              </h2>
              <p className="text-base text-gray-700 mb-4 leading-relaxed">
                Swayambhu Ayurveda is a premier Ayurvedic clinic and Panchakarma centre in Kolhapur, Maharashtra. We are
                dedicated to providing authentic, evidence-based Ayurvedic treatments that promote holistic wellness and
                natural healing.
              </p>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Our patient-centric approach combines traditional Ayurvedic wisdom with modern diagnostic techniques to
                offer personalized treatment plans for chronic disorders, pain management, metabolic conditions, and
                overall wellness.
              </p>
              <Link
                to="/about"
                data-testid="learn-more-about-btn"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span>Learn More About Us</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Panchakarma Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2
            className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Panchakarma Treatments
          </h2>
          <p className="text-base text-gray-600 mb-12 max-w-3xl mx-auto">
            Experience the five authentic detoxification therapies (Pradhana Karma) that cleanse, rejuvenate, and restore
            balance to your body and mind.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {['Vamana', 'Virechana', 'Basti', 'Nasya', 'Raktamokshana'].map((therapy, index) => (
              <div
                key={index}
                data-testid={`panchakarma-${index}`}
                className="bg-[#FAF8F2] p-6 rounded-xl hover:shadow-xl transition-shadow card-hover"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#D4793B] to-[#C67238] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-[#3F5566] mb-2">{therapy}</h3>
                <p className="text-sm text-gray-600">
                  {index === 0 && 'Therapeutic vomiting'}
                  {index === 1 && 'Purgation therapy'}
                  {index === 2 && 'Medicated enema'}
                  {index === 3 && 'Nasal administration'}
                  {index === 4 && 'Bloodletting'}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/panchakarma"
            data-testid="explore-panchakarma-btn"
            className="mt-12 inline-flex items-center space-x-2 bg-gradient-to-r from-[#D4793B] to-[#C67238] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <span>Explore Panchakarma in Detail</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Products Preview */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Ayurvedic Products
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Pure, natural Ayurvedic formulations crafted with traditional methods for your wellness journey.
            </p>
          </div>
          <div className="product-grid">
            {products.length > 0 ? (
              products.map((product, index) => (
                <div
                  key={product.id}
                  data-testid={`product-${index}`}
                  className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-shadow overflow-hidden card-hover"
                >
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <span className="text-xs font-semibold text-[#7FA650] uppercase">{product.category}</span>
                    <h3 className="text-xl font-semibold text-[#3F5566] mt-2 mb-3">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-[#D4793B]">₹{product.price}</span>
                      <Link
                        to={`/products/${product.id}`}
                        className="bg-[#7FA650] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#6B8F3E] transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">No products available at the moment.</p>
              </div>
            )}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/products"
              data-testid="view-all-products-btn"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>View All Products</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Success Stories
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Read what our patients have to say about their healing journey with Swayambhu Ayurveda.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.length > 0 ? (
              testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  data-testid={`testimonial-${index}`}
                  className="bg-[#FAF8F2] p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center mb-4">
                    {testimonial.image ? (
                      <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover" />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] flex items-center justify-center text-white text-2xl font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div className="ml-4">
                      <h4 className="font-semibold text-[#3F5566]">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                      <div className="flex mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} size={14} className="text-[#D4793B] fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[#7FA650] font-semibold mb-2">{testimonial.condition}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{testimonial.testimonial}</p>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">No testimonials available.</p>
              </div>
            )}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/success-stories"
              data-testid="view-more-stories-btn"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#D4793B] to-[#C67238] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>View More Stories</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-base lg:text-lg mb-8 max-w-2xl mx-auto">
            Book your consultation today and experience authentic Ayurvedic healing in Kolhapur.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/video-consultation"
              data-testid="cta-book-now-btn"
              className="bg-white text-[#7FA650] px-8 py-4 rounded-full font-semibold hover:bg-[#FAF8F2] hover:shadow-xl transition-all inline-block"
            >
              Book Now
            </Link>
            <Link
              to="/contact"
              data-testid="cta-contact-btn"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#7FA650] transition-all inline-block"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
