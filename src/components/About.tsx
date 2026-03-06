import React from 'react';
import { Award, Leaf, Heart, Shield, Users, Target } from 'lucide-react';

interface AboutProps {
  preview?: boolean;
}

const About: React.FC<AboutProps> = ({ preview = false }) => {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-amber-600" />,
      title: 'Professionalism',
      description: 'Highest standards ensuring courteous, knowledgeable, and attentive service'
    },
    {
      icon: <Leaf className="w-8 h-8 text-amber-600" />,
      title: 'Responsibility',
      description: 'Operating sustainably and ethically for guests, staff, and community'
    },
    {
      icon: <Heart className="w-8 h-8 text-amber-600" />,
      title: 'Guest-Centric',
      description: 'Our esteemed guests are at the heart of everything we do'
    },
    {
      icon: <Shield className="w-8 h-8 text-amber-600" />,
      title: 'Quality',
      description: 'Exceptional quality from accommodations to premium amenities'
    },
    {
      icon: <Users className="w-8 h-8 text-amber-600" />,
      title: 'Teamwork',
      description: 'Collaborative culture enhancing every stage of service delivery'
    },
    {
      icon: <Target className="w-8 h-8 text-amber-600" />,
      title: 'Fairness',
      description: 'Treating all with dignity in a sophisticated, inclusive environment'
    }
  ];

  return (
    <>
      {/* Hero Header */}
      <div className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-105"
          style={{ backgroundImage: 'url("https://iili.io/Keb8p7j.jpg")' }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-400 mb-4">Established Excellence</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
            About <span className="italic serif">Emoyeni Lodge</span>
          </h1>
        </div>
      </div>

      <section className="py-20 lg:py-32 bg-white font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-6">Our Heritage</p>
              <h2 className="text-3xl sm:text-4xl font-light text-gray-900 mb-8 leading-tight tracking-tight">
                A sanctuary of <span className="italic serif">refined tranquility</span> in Mpumalanga.
              </h2>

              <div className="space-y-10">
                <div>
                  <h3 className="text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-4">Our Vision</h3>
                  <p className="text-gray-500 font-light leading-loose text-sm sm:text-base">
                    The vision for Emoyeni Lodge is to become a premier example of sustainable tourism development, 
                    demonstrating how a thriving tourism industry can coexist harmoniously with the natural environment. 
                    We aim to inspire responsible travel by offering authentic experiences that celebrate our natural 
                    beauty and cultural heritage.
                  </p>
                </div>

                <div>
                  <h3 className="text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-4">Our Mission</h3>
                  <p className="text-gray-500 font-light leading-loose text-sm sm:text-base">
                    At Emoyeni Lodge, our mission is to deliver exceptional hospitality by offering our guests a wide 
                    range of accommodation options and memorable excursions. We are committed to working with 
                    highly-rated tourist guides to ensure every visitor receives expert guidance and genuine hospitality.
                  </p>
                </div>
              </div>

              {!preview && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-10 border-t border-gray-100">
                  {[
                    { label: 'Happy Guests', val: '150+' },
                    { label: 'Years Experience', val: '10+' },
                    { label: 'Guest Rating', val: '5★' },
                    { label: 'Service', val: '24/7' }
                  ].map((stat, i) => (
                    <div key={i} className="text-center md:text-left">
                      <div className="text-2xl font-light text-amber-700 mb-1">{stat.val}</div>
                      <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-amber-50 rounded-[3rem] -z-10 transition-transform group-hover:scale-105 duration-500"></div>
              <img 
                src="https://imgur.com/12kcc1j.jpg" 
                alt="Lodge exterior" 
                className="rounded-[2.5rem] shadow-2xl w-full h-[400px] lg:h-[600px] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {!preview && (
            <div className="mt-32">
              <div className="text-center mb-16">
                <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">The Pillars of our Service</p>
                <h3 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
                  Our <span className="italic serif text-amber-900">Core Values</span>
                </h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div key={index} className="group p-10 bg-[#fcfcfc] rounded-[2.5rem] border border-gray-100 transition-all duration-500 hover:bg-white hover:shadow-xl hover:-translate-y-2">
                    <div className="mb-6 transition-transform duration-500 group-hover:scale-110">
                      {feature.icon}
                    </div>
                    <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-widest mb-4">{feature.title}</h4>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default About;