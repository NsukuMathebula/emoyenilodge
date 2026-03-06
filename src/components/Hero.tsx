import React from 'react';
import { Star, Wifi, Car, Utensils, Trees, Mountain, Camera, Compass, MapPin } from 'lucide-react';

interface HeroProps {
  onBookNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  const bgTexture = "https://iili.io/qBXBncv.jpg";

  return (
    <>
    <section className="relative flex flex-col font-sans">
      {/* 1. Hero Banner */}
      <div className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-110"
          style={{ backgroundImage: 'url("https://iili.io/KSjcjln.jpg")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-400 mb-4">
            Premium Safari Destination
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-light mb-6 leading-tight tracking-tight">
            Welcome to <br />
            <span className="italic serif font-normal text-amber-50">Emoyeni Lodge</span>
          </h1>
          <button
            onClick={onBookNow}
            className="group relative bg-amber-600 hover:bg-amber-700 text-white py-4 px-10 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] transition-all shadow-2xl active:scale-95"
          >
            Book Your Stay
          </button>
        </div>
      </div>

      {/* 2. Value Proposition Cards with Background Image */}
      <div className="relative z-20 -mt-24 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden shadow-2xl">
            {/* Background Image for the whole row */}
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${bgTexture})` }}>
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10">
                {[
                    { icon: <Mountain />, title: "Scenic Location", desc: "Breathtaking views of Mpumalanga's natural beauty." },
                    { icon: <Star />, title: "Bespoke Service", desc: "Award-winning hospitality tailored to your needs." },
                    { icon: <Camera />, title: "Safari Gateway", desc: "The perfect home base for Kruger Park adventures." }
                ].map((item, i) => (
                    <div key={i} className="p-12 flex flex-col items-center text-center hover:bg-white/5 transition-colors duration-500">
                        <div className="text-amber-400 mb-4">{React.cloneElement(item.icon as React.ReactElement, { size: 32 })}</div>
                        <h3 className="text-white text-[12px] font-bold uppercase tracking-widest mb-3">{item.title}</h3>
                        <p className="text-gray-300 text-sm font-light leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>

    {/* 3. Activities Section with Background Texture */}
    <section className="relative py-24 overflow-hidden">
      {/* Full section background */}
      <div className="absolute inset-0 bg-cover bg-fixed bg-center" style={{ backgroundImage: `url(${bgTexture})` }}>
         <div className="absolute inset-0 bg-white/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">Discover the Region</p>
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight">
            Explore <span className="italic serif">Mpumalanga</span>
          </h2>
          <div className="h-px w-12 bg-amber-200 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: <Trees className="text-emerald-700" />, title: "Kruger Park", desc: "World-famous wildlife sanctuary 30 mins away." },
            { icon: <Mountain className="text-sky-700" />, title: "Blyde Canyon", desc: "Third largest canyon in the world with iconic views." },
            { icon: <Compass className="text-amber-700" />, title: "Panorama Route", desc: "Scenic drives through waterfalls and history." },
            { icon: <MapPin className="text-rose-700" />, title: "God's Window", desc: "Cliff-top views over the mystical Lowveld." }
          ].map((item, i) => (
            <div key={i} className="text-center group">
              <div className="bg-white/60 backdrop-blur-md rounded-[2rem] w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-sm border border-white transition-all duration-500 hover:bg-white hover:shadow-xl hover:-translate-y-2">
                {React.cloneElement(item.icon as React.ReactElement, { className: "w-10 h-10" })}
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-widest">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed px-4 font-light uppercase tracking-tighter">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* More Adventures - Transparent Glass Plate */}
        <div className="mt-24 bg-white/40 backdrop-blur-xl rounded-[3rem] p-12 lg:p-16 border border-white/60 shadow-xl">
          <h3 className="text-2xl font-light text-gray-900 mb-12 text-center tracking-tight">Additional <span className="italic">Experiences</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 text-center md:text-left">
            {[
              "Safari Game Drives", "Cultural Village Tours", "White Water Rafting", 
              "Wine Tasting Estates", "Mountain Hiking Trails", "Photography Workshops"
            ].map((text, i) => (
              <div key={i} className="flex items-center justify-center md:justify-start group cursor-default">
                <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mr-4 group-hover:scale-150 transition-transform"></div>
                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-[0.2em] group-hover:text-amber-950 transition-colors">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    {/* Culinary Experience Section */}
<section className="py-24 lg:py-32 bg-[#fafaf9]">
  <div className="max-w-7xl mx-auto px-6">
    <div className="text-center mb-20">
      <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">Gastronomy</p>
      <h2 className="text-3xl md:text-5xl font-light text-gray-900 tracking-tight">
        A Journey of <span className="italic serif">Refined Flavors</span>
      </h2>
      <div className="h-px w-12 bg-amber-200 mx-auto mt-6"></div>
    </div>

    {/* Three-Picture Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* 1. Breakfast */}
      <div className="group cursor-default">
        <div className="relative h-[450px] rounded-[3rem] overflow-hidden mb-6 shadow-lg">
          <img 
            src="https://iili.io/qBXvYU7.jpg" 
            alt="Sunrise Breakfast" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8">
            <span className="text-white/70 text-[9px] font-bold uppercase tracking-[0.3em]">07:00 AM — 10:00 AM</span>
            <h3 className="text-white text-2xl font-light mt-1 tracking-tight">Sunrise <span className="italic serif text-amber-100">Breakfast</span></h3>
          </div>
        </div>
        <p className="text-gray-500 font-light text-sm leading-relaxed px-4">
          Freshly baked artisanal pastries and traditional hot breakfast.
        </p>
      </div>

      {/* 2. Lunch */}
      <div className="group cursor-default md:translate-y-8">
        <div className="relative h-[450px] rounded-[3rem] overflow-hidden mb-6 shadow-lg">
          <img 
            src="https://iili.io/qBXt0oN.jpg" 
            alt="Al Fresco Lunch" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8">
            <span className="text-white/70 text-[9px] font-bold uppercase tracking-[0.3em]">12:30 PM — 15:00 PM</span>
            <h3 className="text-white text-2xl font-light mt-1 tracking-tight">Classic 7 Colours <span className="italic serif text-amber-100">Lunch</span></h3>
          </div>
        </div>
        <p className="text-gray-500 font-light text-sm leading-relaxed px-4">
          Light, vibrant salads and gourmet grills featuring local organic produce, paired with curated South African ingredients.
        </p>
      </div>

      {/* 3. Dinner */}
      <div className="group cursor-default">
        <div className="relative h-[450px] rounded-[3rem] overflow-hidden mb-6 shadow-lg">
          <img 
            src="https://iili.io/qBh9mgI.jpg" 
            alt="Boma Dinner" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8">
            <span className="text-white/70 text-[9px] font-bold uppercase tracking-[0.3em]">19:00 PM — 22:00 PM</span>
            <h3 className="text-white text-2xl font-light mt-1 tracking-tight">Refreshing <span className="italic serif text-amber-100">Cocktails</span></h3>
          </div>
        </div>
        <p className="text-gray-500 font-light text-sm leading-relaxed px-4">
         Light, vibrant cocktails, paired with curated South African wines.
        </p>
      </div>

    </div>

    {/* Menu CTA */}
    <div className="mt-20 text-center">
      <button className="bg-amber-950 text-white py-4 px-12 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] transition-all hover:bg-amber-900 shadow-xl">
        Download Seasonal Menu
      </button>
    </div>
  </div>
</section>
    </>
  );
};

export default Hero;