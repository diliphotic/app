import React, { useState } from 'react';
import { Video, Calendar, Clock, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const VideoConsultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    appointment_type: 'video_consultation',
    preferred_date: '',
    preferred_time: '',
    condition: '',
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
      await axios.post(`${API}/appointments`, formData);
      toast.success('Appointment request submitted successfully!', {
        description: 'Our team will contact you shortly to confirm your video consultation.',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        appointment_type: 'video_consultation',
        preferred_date: '',
        preferred_time: '',
        condition: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting appointment:', error);
      toast.error('Failed to submit appointment request', {
        description: 'Please try again or contact us directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="video-consultation-page" className="pt-20">
      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <Video size={64} className="mx-auto mb-6" />
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Video Consultation
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Get expert Ayurvedic consultation from the comfort of your home
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#3F5566] mb-12 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            How Video Consultation Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: 'Book Your Slot',
                desc: 'Fill the form below with your preferred date and time',
              },
              {
                icon: CheckCircle,
                title: 'Get Confirmation',
                desc: 'Our team will confirm your appointment via phone or email',
              },
              {
                icon: Video,
                title: 'Connect Online',
                desc: 'Join the video call at scheduled time for consultation',
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center">
                  <step.icon size={36} className="text-white" />
                </div>
                <div className="text-3xl font-bold text-[#D4793B] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-[#3F5566] mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form & Info */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h2
                className="text-2xl lg:text-3xl font-bold text-[#3F5566] mb-6"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Book Your Consultation
              </h2>
              <form onSubmit={handleSubmit} data-testid="consultation-form" className="space-y-5">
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
                    data-testid="name-input"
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
                      data-testid="email-input"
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
                      data-testid="phone-input"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="preferred_date" className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="preferred_date"
                      name="preferred_date"
                      value={formData.preferred_date}
                      onChange={handleChange}
                      required
                      data-testid="date-input"
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                    />
                  </div>
                  <div>
                    <label htmlFor="preferred_time" className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <select
                      id="preferred_time"
                      name="preferred_time"
                      value={formData.preferred_time}
                      onChange={handleChange}
                      required
                      data-testid="time-input"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                    >
                      <option value="">Select time</option>
                      <option value="9:00 AM">9:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="5:00 PM">5:00 PM</option>
                      <option value="6:00 PM">6:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="condition" className="block text-sm font-semibold text-gray-700 mb-2">
                    Health Condition / Concern *
                  </label>
                  <input
                    type="text"
                    id="condition"
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    required
                    data-testid="condition-input"
                    placeholder="e.g., Digestive issues, Joint pain, Stress management"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Details (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    data-testid="message-input"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7FA650]"
                    placeholder="Any specific symptoms, medications, or questions you'd like to discuss"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  data-testid="submit-consultation-btn"
                  className="w-full bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white py-4 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Request Consultation'}
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Note: Google Calendar integration will be completed once credentials are provided. Currently, appointments are managed manually.
                </p>
              </form>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-2xl shadow-md">
                <h3 className="text-2xl font-bold text-[#3F5566] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Consultation Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Clock size={24} className="text-[#7FA650] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Duration</p>
                      <p className="text-sm text-gray-600">30-45 minutes per session</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Video size={24} className="text-[#7FA650] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Platform</p>
                      <p className="text-sm text-gray-600">Google Meet / Zoom (link will be shared)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle size={24} className="text-[#7FA650] flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-800">Consultation Fee</p>
                      <p className="text-sm text-gray-600">₹500 (includes follow-up guidance)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] p-8 rounded-2xl text-white">
                <h3 className="text-xl font-bold mb-4">What to Expect</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="font-bold mt-1">•</span>
                    <span className="text-sm">Detailed health assessment based on Ayurvedic principles</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-bold mt-1">•</span>
                    <span className="text-sm">Personalized treatment recommendations</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-bold mt-1">•</span>
                    <span className="text-sm">Diet and lifestyle guidance</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-bold mt-1">•</span>
                    <span className="text-sm">Herbal medicine prescriptions if needed</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="font-bold mt-1">•</span>
                    <span className="text-sm">Follow-up support via phone or email</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#D4793B]/10 border border-[#D4793B]/30 p-6 rounded-xl">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Note:</span> Video consultations are suitable for general health advice and follow-ups. For complex conditions or first-time Panchakarma, in-person visit may be recommended.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VideoConsultation;
