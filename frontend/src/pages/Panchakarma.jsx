import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Wind, Heart, Syringe, ArrowRight } from 'lucide-react';

const Panchakarma = () => {
  const treatments = [
    {
      name: 'Vamana',
      subtitle: 'Therapeutic Emesis',
      icon: Droplet,
      indications: ['Bronchial asthma', 'Chronic allergies', 'Skin disorders', 'Obesity', 'Psychological disorders'],
      benefits:
        'Removes excess Kapha dosha, clears respiratory passages, improves digestion, enhances skin health, and promotes mental clarity.',
      procedure:
        'After proper preparation (Snehana and Swedana), controlled therapeutic vomiting is induced using herbal decoctions. The process is carefully monitored and followed by appropriate post-treatment care.',
      duration: '5-7 days',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&h=600&fit=crop',
    },
    {
      name: 'Virechana',
      subtitle: 'Therapeutic Purgation',
      icon: Wind,
      indications: [
        'Chronic fever',
        'Diabetes',
        'Skin diseases',
        'Jaundice',
        'Digestive disorders',
        'Hyperacidity',
      ],
      benefits:
        'Eliminates excess Pitta dosha, purifies blood, improves digestion and metabolism, enhances liver function, and provides relief from chronic skin conditions.',
      procedure:
        'Following oleation and sudation, safe herbal purgatives are administered. The body is prepared through specific diet and lifestyle modifications. The treatment is completed with rejuvenation therapies.',
      duration: '5-7 days',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    },
    {
      name: 'Basti',
      subtitle: 'Medicated Enema Therapy',
      icon: Heart,
      indications: [
        'Arthritis',
        'Paralysis',
        'Lower back pain',
        'Constipation',
        'Neurological disorders',
        'Urinary disorders',
      ],
      benefits:
        'Balances Vata dosha, strengthens nervous system, nourishes tissues, improves joint mobility, enhances digestive function, and promotes overall vitality.',
      procedure:
        'Two types: Niruha Basti (decoction enema) and Anuvasana Basti (oil enema). Specific herbal formulations are administered rectally after proper preparation. The treatment sequence is designed based on individual needs.',
      duration: '8-30 days',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop',
    },
    {
      name: 'Nasya',
      subtitle: 'Nasal Administration',
      icon: Wind,
      indications: [
        'Sinusitis',
        'Migraine',
        'Cervical spondylosis',
        'Hair fall',
        'Memory disorders',
        'Facial paralysis',
      ],
      benefits:
        'Clears sinuses and nasal passages, improves voice quality, enhances sense organs, prevents premature graying and hair fall, and promotes mental clarity.',
      procedure:
        'After facial massage and steam, medicated oils or powders are administered through nostrils. Various types include Pradhamana (dry powder), Brumhana (nutritive), Shodhana (cleansing), and Shamana (palliative).',
      duration: '7-14 days',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=600&fit=crop',
    },
    {
      name: 'Raktamokshana',
      subtitle: 'Bloodletting Therapy',
      icon: Syringe,
      indications: [
        'Skin diseases',
        'Varicose veins',
        'Enlarged liver and spleen',
        'Gout',
        'Pigmentation disorders',
      ],
      benefits:
        'Purifies blood, removes toxins, improves circulation, enhances skin health, reduces inflammation, and provides relief from blood-related disorders.',
      procedure:
        'Two main methods: Jalauka (leech therapy) for localized bloodletting and Siravyadha (venepuncture) for specific conditions. The procedure is performed by trained practitioners with strict hygiene protocols.',
      duration: '3-5 sessions',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop',
    },
  ];

  return (
    <div data-testid="panchakarma-page" className="pt-20">
      {/* Hero Section */}
      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white max-w-4xl">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Panchakarma Treatments
            </h1>
            <p className="text-lg lg:text-xl leading-relaxed">
              Experience the five powerful detoxification therapies (Pradhana Karma) that cleanse, rejuvenate, and
              restore balance to your body, mind, and spirit. Each treatment is customized to your unique constitution
              and health needs.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl text-center">
          <h2
            className="text-3xl lg:text-4xl font-bold text-[#3F5566] mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What is Panchakarma?
          </h2>
          <p className="text-base text-gray-700 leading-relaxed mb-4">
            Panchakarma is the cornerstone of Ayurvedic detoxification and rejuvenation therapy. Literally meaning "five
            actions," it represents five specialized procedures designed to eliminate deep-rooted toxins (Ama) from the
            body and restore doshic balance.
          </p>
          <p className="text-base text-gray-700 leading-relaxed">
            At Swayambhu Ayurveda, we offer authentic Panchakarma treatments under the guidance of experienced BAMS
            practitioners, ensuring safety, effectiveness, and lasting results.
          </p>
        </div>
      </section>

      {/* Treatments Detail */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-16">
            {treatments.map((treatment, index) => (
              <div
                key={index}
                data-testid={`treatment-${index}`}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <img src={treatment.image} alt={treatment.name} className="rounded-2xl shadow-2xl" />
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center">
                      <treatment.icon size={32} className="text-white" />
                    </div>
                    <div>
                      <h3
                        className="text-3xl font-bold text-[#3F5566]"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        {treatment.name}
                      </h3>
                      <p className="text-sm text-[#7FA650] font-semibold">{treatment.subtitle}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-[#3F5566] mb-2">Indications:</h4>
                      <ul className="space-y-1">
                        {treatment.indications.map((indication, i) => (
                          <li key={i} className="flex items-start space-x-2 text-sm text-gray-700">
                            <span className="text-[#7FA650] font-bold mt-0.5">•</span>
                            <span>{indication}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-[#3F5566] mb-2">Benefits:</h4>
                      <p className="text-sm text-gray-700 leading-relaxed">{treatment.benefits}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-[#3F5566] mb-2">Procedure:</h4>
                      <p className="text-sm text-gray-700 leading-relaxed">{treatment.procedure}</p>
                    </div>

                    <div className="flex items-center space-x-4 pt-2">
                      <div className="bg-[#D4793B] text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Duration: {treatment.duration}
                      </div>
                      <Link
                        to="/video-consultation"
                        className="text-[#7FA650] font-semibold text-sm hover:text-[#6B8F3E] flex items-center space-x-1"
                      >
                        <span>Book Consultation</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Gallery Placeholder */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Transformation Stories
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              See the remarkable changes our patients experience through authentic Panchakarma treatments.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-[#FAF8F2] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img
                  src={`https://images.unsplash.com/photo-151537790570${item}?w=600&h=400&fit=crop`}
                  alt="Transformation"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-[#3F5566] mb-2">Patient Success Story</h4>
                  <p className="text-sm text-gray-600">
                    Significant improvement in health condition after {7 + item} days of Panchakarma treatment.
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/success-stories"
              data-testid="view-success-stories-btn"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>View More Success Stories</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-[#D4793B] to-[#C67238] text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Experience Panchakarma?
          </h2>
          <p className="text-base lg:text-lg mb-8 max-w-2xl mx-auto">
            Book a consultation with our Panchakarma specialists to determine the best treatment plan for your unique
            needs.
          </p>
          <Link
            to="/video-consultation"
            data-testid="book-panchakarma-consultation-btn"
            className="bg-white text-[#D4793B] px-8 py-4 rounded-full font-semibold hover:bg-[#FAF8F2] hover:shadow-xl transition-all inline-block"
          >
            Book Your Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Panchakarma;
