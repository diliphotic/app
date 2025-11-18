import React from 'react';
import { Award, Target, Heart, Users } from 'lucide-react';

const About = () => {
  return (
    <div data-testid="about-page" className="pt-20">
      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1600&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#3F5566]/90 to-[#7FA650]/80" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-center relative z-10">
          <div className="text-center text-white">
            <h1
              className="text-4xl lg:text-6xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              About Swayambhu Ayurveda
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              Your trusted partner in holistic wellness and authentic Ayurvedic healing
            </p>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Vision & Mission
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              At Swayambhu Ayurveda, our vision is to become the leading center of authentic Ayurvedic care in Maharashtra,
              preserving and promoting the ancient wisdom of Ayurveda while integrating modern diagnostic and treatment
              approaches.
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              We are committed to providing evidence-based, holistic treatments that address the root causes of illness,
              not just symptoms. Our patient-centric approach ensures personalized care plans tailored to each
              individual's unique constitution and health goals.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <h2
            className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-12 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Compassionate Care',
                desc: 'Every patient receives personalized attention and care with empathy and dedication.',
              },
              {
                icon: Target,
                title: 'Evidence-Based',
                desc: 'Traditional Ayurvedic practices backed by modern scientific research and validation.',
              },
              {
                icon: Award,
                title: 'Quality Excellence',
                desc: 'Highest standards in treatments, products, and patient care protocols.',
              },
              {
                icon: Users,
                title: 'Holistic Approach',
                desc: 'Treating the whole person - body, mind, and spirit - for complete wellness.',
              },
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#7FA650] to-[#6B8F3E] rounded-full flex items-center justify-center">
                  <value.icon size={36} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#3F5566] mb-3">{value.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=800&fit=crop"
                alt="Dr. Ananya Kulkarni"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#3F5566] mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Meet Our Lead Practitioner
              </h2>
              <h3 className="text-2xl font-semibold text-[#7FA650] mb-2">Dr. Ananya Kulkarni</h3>
              <p className="text-base text-gray-600 mb-4">
                BAMS, MD (Ayurveda), Panchakarma Specialist
              </p>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                Dr. Ananya Kulkarni brings over 12 years of dedicated experience in Ayurvedic medicine and Panchakarma
                treatments. She completed her BAMS from the prestigious Tilak Ayurved Mahavidyalaya, Pune, and her MD in
                Panchakarma from BVDU, Pune.
              </p>
              <p className="text-base text-gray-700 leading-relaxed mb-6">
                Her areas of expertise include treatment of chronic disorders (arthritis, diabetes, thyroid disorders),
                pain management, digestive health, skin conditions, and women's wellness. Dr. Kulkarni believes in
                combining classical Ayurvedic texts with modern diagnostic approaches to deliver optimal patient outcomes.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#7FA650] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-sm text-gray-700">12+ years clinical experience in Ayurveda</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#7FA650] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-sm text-gray-700">Certified Panchakarma specialist</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#7FA650] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-sm text-gray-700">Treated over 3000+ patients successfully</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-[#7FA650] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <p className="text-sm text-gray-700">Member of AYUSH Medical Council</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-[#FAF8F2]">
        <div className="container mx-auto px-4 lg:px-8">
          <h2
            className="text-3xl lg:text-5xl font-bold text-[#3F5566] mb-12 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '3000+', label: 'Happy Patients' },
              { number: '12+', label: 'Years Experience' },
              { number: '50+', label: 'Ayurvedic Products' },
              { number: '100%', label: 'Natural Treatments' },
            ].map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md text-center">
                <p
                  className="text-4xl lg:text-5xl font-bold text-[#7FA650] mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {stat.number}
                </p>
                <p className="text-base text-gray-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
