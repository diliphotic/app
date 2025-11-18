import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success('Message sent successfully!', {
        description: 'We will get back to you shortly.',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error('Failed to send message', {
        description: 'Please try again or contact us directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="contact-page" className="pt-20">
      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Contact Us
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Get in touch with us for any queries, appointments, or feedback
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#3F5566] mb-8"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Get in Touch
              </h2>

              <div className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#3F5566] mb-1">Visit Us</h3>
                  <p className="text-sm text-gray-700">Swayambhu Ayurveda Clinic</p>
                  <p className="text-sm text-gray-700">Kolhapur, Maharashtra</p>
                  <p className="text-sm text-gray-700">India - 416001</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#3F5566] mb-1">Call Us</h3>
                  <a href="tel:+919876543210" className="text-sm text-gray-700 hover:text-[#7FA650] block">
                    +91 98765 43210
                  </a>
                  <a href="tel:+919876543211" className="text-sm text-gray-700 hover:text-[#7FA650] block">
                    +91 98765 43211
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#3F5566] mb-1">Email Us</h3>
                  <a
                    href="mailto:info@swayambhuayurveda.com"
                    className="text-sm text-gray-700 hover:text-[#7FA650] block"
                  >
                    info@swayambhuayurveda.com
                  </a>
                  <a
                    href="mailto:appointments@swayambhuayurveda.com"
                    className="text-sm text-gray-700 hover:text-[#7FA650] block"
                  >
                    appointments@swayambhuayurveda.com
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#3F5566] mb-1">Clinic Timings</h3>
                  <p className="text-sm text-gray-700">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p className="text-sm text-gray-700">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h2
                className="text-2xl lg:text-3xl font-bold text-[#3F5566] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} data-testid="contact-form" className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    data-testid="contact-name-input"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      data-testid="contact-email-input"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      data-testid="contact-phone-input"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    data-testid="contact-subject-input"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    data-testid="contact-message-input"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  data-testid="submit-contact-btn"
                  className="w-full bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white py-4 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30644.134699827405!2d74.21363!3d16.7050!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1000cdec07a29%3A0xece8ea642952e42f!2sKolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Swayambhu Ayurveda Location"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
