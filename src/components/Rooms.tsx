import React, { useState } from 'react';
import { Users, Star, ArrowRight, Maximize2 } from 'lucide-react';

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  images: string[]; // Changed from 'image' to 'images' array
  capacity: number;
  amenities: string[];
  description: string;
  features: string[];
}

interface RoomsProps {
  onBookNow: (room: Room) => void;
  onViewAllRooms?: () => void;
  preview?: boolean;
}

const Rooms: React.FC<RoomsProps> = ({ onBookNow, onViewAllRooms, preview = false }) => {
  const rooms: Room[] = [
    {
      id: 'super-luxury',
      name: 'Super Luxury Suite',
      type: 'Super Luxury',
      price: 950,
      images: [
        'https://iili.io/qCzRMUN.jpg', // Main Angle
        'https://iili.io/qCzRWJI.jpg',   // Angle 2
        'https://iili.io/qCzRvf4.jpg', // Angle 3
        'https://iili.io/qCzR4e9.jpg',   // Angle 4
      ],
      capacity: 2,
      amenities: ['King Bed', 'Private Balcony', 'En-suite', 'Work Desk'],
      description: 'Our most exclusive suite featuring panoramic views and premium amenities.',
      features: ['180° Mountain Views', 'Private Infinity Pool', 'Premium Linens', 'Champagne Service']
    },
    {
      id: 'luxury',
      name: 'Super Luxury Room',
      type: 'Super Luxury',
      price: 950,
      images: [
        'https://iili.io/qCxMcB9.jpg',
        'https://iili.io/qCxMYL7.jpg',
        'https://iili.io/qCxEIGn.jpg',
        'https://iili.io/qCxEoQt.jpg',
      ],
      capacity: 2,
      amenities: ['Queen Bed', 'Mountain View', 'En-suite', 'Work Desk'],
      description: 'Elegant accommodation with stunning views and luxurious touches.',
      features: ['Mountain Views', 'Marble Bathroom', 'Premium Amenities', '24/7 Room Service']
    },
    {
      id: ' luxury',
      name: ' Luxury Room',
      type: 'Luxury',
      price: 850,
      images: [
        'https://iili.io/qCzOIja.jpg',
        'https://iili.io/qCzOTZJ.jpg',
        'https://iili.io/qCzORGR.jpg',
        'https://iili.io/qCzOmMv.jpg',
      ],
      capacity: 2,
      amenities: ['Queen Bed', 'Mountain View', 'En-suite', 'Work Desk'],
      description: 'Elegant accommodation with stunning views and luxurious touches.',
      features: ['Mountain Views', 'Marble Bathroom', 'Premium Amenities', '24/7 Room Service']
    },
    {
      id: ' Standard',
      name: ' Standard Room',
      type: 'Standard',
      price: 750,
      images: [
        'https://iili.io/qCzr574.jpg',
        'https://iili.io/qCzr7kl.jpg',
        'https://iili.io/qCzrlh7.jpg',
        'https://iili.io/qCzrEBe.jpg',
      ],
      capacity: 2,
      amenities: ['Single bed', 'Mountain View', 'En-suite', 'TV'],
      description: 'Elegant accommodation with stunning views and luxurious touches.',
      features: ['Mountain Views', 'Marble Bathroom', 'Premium Amenities', '24/7 Room Service']
    },
    {
      id: 'Family room',
      name: 'Family Room',
      type: 'Family',
      price: 1200,
      images: [
        'https://iili.io/qCzZlqB.jpg',
        'https://iili.io/qCzZ1g1.jpg',
        'https://iili.io/qCzZkgt.jpg',
        'https://iili.io/qCzZGdF.jpg',
      ],
      capacity: 2,
      amenities: ['Single beds', 'Mountain View', 'En-suite', 'TV'],
      description: 'Elegant accommodation with stunning views and luxurious touches.',
      features: ['Mountain Views', 'Marble Bathroom', 'Premium Amenities', '24/7 Room Service']
    },
    // Add 4 images to your Family and Standard rooms as well...
  ];

  // State to track the active image index for each room
  // This allows multiple rooms to have different active images simultaneously
  const [activeImageIndices, setActiveImageIndices] = useState<{ [key: string]: number }>(
    Object.fromEntries(rooms.map(room => [room.id, 0]))
  );

  const displayRooms = preview ? rooms.slice(0, 2) : rooms;

  return (
    <>
      {/* Hero Header Remains Same */}
      <div className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-105"
          style={{ backgroundImage: 'url("https://iili.io/Keb8p7j.jpg")' }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-400 mb-4">Fine Living</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
            Luxury <span className="italic serif">Accommodation</span>
          </h1>
        </div>
      </div>

      <section className="py-20 lg:py-32 bg-[#fafaf9] font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">The Collection</p>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
              Our <span className="italic serif">Rooms & Suites</span>
            </h2>
            <div className="h-px w-12 bg-amber-200 mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {displayRooms.map((room) => (
              <div key={room.id} className="group bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-700 flex flex-col">
                
                {/* Gallery Stage */}
                <div className="relative overflow-hidden h-64 sm:h-80">
                  <img 
                    src={room.images[activeImageIndices[room.id]]} 
                    alt={room.name}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  
                  {/* Glassmorphism Angle Counter */}
                  <div className="absolute bottom-4 right-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30 text-[9px] font-bold text-white uppercase tracking-widest">
                    Angle {activeImageIndices[room.id] + 1} / 4
                  </div>

                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md text-gray-900 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
                      {room.type}
                    </span>
                  </div>
                </div>

                {/* 4-Angle Thumbnail Navigation */}
                <div className="flex gap-2 p-4 bg-gray-50/50 justify-center">
                  {room.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndices(prev => ({ ...prev, [room.id]: idx }))}
                      className={`relative w-16 h-12 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                        activeImageIndices[room.id] === idx ? 'border-amber-600 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" alt={`Angle ${idx + 1}`} />
                    </button>
                  ))}
                </div>
                
                <div className="p-8 sm:p-12 flex-grow">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 border-b border-gray-50 pb-8">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-light text-gray-900 mb-3 tracking-tight">
                        {room.name.split(' ').map((word, i) => i === room.name.split(' ').length - 1 ? <span key={i} className="italic serif">{word}</span> : word + ' ')}
                      </h3>
                      <div className="flex items-center text-gray-400">
                        <Users className="w-4 h-4 mr-2" />
                        <span className="text-[11px] font-bold uppercase tracking-widest">Accommodates {room.capacity}</span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-left md:text-right">
                      <div className="text-3xl font-light text-amber-800 tracking-tighter">R{room.price}</div>
                      <div className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">Per Night</div>
                    </div>
                  </div>

                  <p className="text-gray-500 font-light leading-relaxed mb-8 text-sm sm:text-base">
                    {room.description}
                  </p>

                  <div className="grid grid-cols-2 gap-y-3 mb-10">
                    {room.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        <div className="w-1.5 h-1.5 bg-amber-200 rounded-full mr-3"></div>
                        {amenity}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                    <div className="flex items-center">
                      <div className="flex gap-1 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                      <span className="ml-3 text-[9px] font-bold text-gray-300 uppercase tracking-widest">Luxury Verified</span>
                    </div>
                    
                    <button
                      onClick={() => onBookNow(room)}
                      className="group/btn relative overflow-hidden bg-amber-950 text-white py-4 px-10 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] transition-all hover:bg-amber-900 shadow-xl flex items-center justify-center gap-2"
                    >
                      <span>Reserve Now</span>
                      <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {preview && (
            <div className="text-center mt-16">
              <button 
                onClick={onViewAllRooms}
                className="inline-flex items-center gap-3 text-amber-800 hover:text-amber-600 font-bold text-[11px] uppercase tracking-[0.4em] transition-all group"
              >
                Discover All Suites
                <div className="w-8 h-px bg-amber-200 group-hover:w-12 transition-all"></div>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Rooms;