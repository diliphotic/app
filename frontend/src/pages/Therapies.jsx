import React from 'react';
import { Link } from 'react-router-dom';

const Therapies = () => {
  const therapies = [
    {
      name: 'Abhyanga',
      desc: 'Full body therapeutic massage with warm medicated oils',
      benefits: 'Improves circulation, nourishes skin, relieves stress, enhances flexibility',
      duration: '45-60 minutes',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&h=600&fit=crop',
    },
    {
      name: 'Shirodhara',
      desc: 'Continuous pouring of warm oil on forehead',
      benefits: 'Calms mind, reduces stress and anxiety, improves sleep, enhances clarity',
      duration: '45 minutes',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop',
    },
    {
      name: 'Kizhi (Pinda Sweda)',
      desc: 'Fomentation with herbal boluses',
      benefits: 'Relieves pain, reduces inflammation, improves joint mobility',
      duration: '45 minutes',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    },
    {
      name: 'Udvartana',
      desc: 'Herbal powder massage for detoxification',
      benefits: 'Weight loss, improves skin tone, reduces cellulite, detoxifies body',
      duration: '45 minutes',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=600&fit=crop',
    },
    {
      name: 'Janu Basti',
      desc: 'Pooling of warm oil over knee joint',
      benefits: 'Relieves knee pain, strengthens joints, improves mobility',
      duration: '30 minutes',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop',
    },
    {
      name: 'Kati Basti',
      desc: 'Pooling of warm oil over lower back',
      benefits: 'Relieves lower back pain, strengthens back muscles, improves flexibility',
      duration: '30 minutes',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&h=600&fit=crop',
    },
  ];

  return (
    <div data-testid="therapies-page" className="pt-20">
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ayurvedic Therapies
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Specialized therapeutic treatments for complete wellness and healing
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-12">
            {therapies.map((therapy, index) => (
              <div
                key={index}
                data-testid={`therapy-${index}`}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white p-8 rounded-2xl shadow-lg ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <img src={therapy.image} alt={therapy.name} className="rounded-xl shadow-md" />
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h3
                    className="text-3xl font-bold text-[#3F5566] mb-3"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {therapy.name}
                  </h3>
                  <p className="text-base text-gray-700 mb-4 leading-relaxed">{therapy.desc}</p>
                  <div className="mb-4">
                    <h4 className="text-lg font-semibold text-[#7FA650] mb-2">Benefits:</h4>
                    <p className="text-sm text-gray-700">{therapy.benefits}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#D4793B] font-semibold">Duration: {therapy.duration}</span>
                    <Link
                      to="/video-consultation"
                      className="bg-[#7FA650] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#6B8F3E] transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Therapies;
