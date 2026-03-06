import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: 'https://imgur.com/mFAfyOm.jpg',
      alt: 'Luxury Suite',
      category: 'Rooms'
    },
    {
      src: 'https://imgur.com/12kcc1j.jpg',
      alt: 'Lodge Exterior',
      category: 'Exterior'
    },
    {
      src: 'https://imgur.com/KwPV52h.jpg',
      alt: 'Conference Area',
      category: 'Facilities'
    },
    {
      src: 'https://imgur.com/1rG7zbK.jpg',
      alt: 'Swimming Pool',
      category: 'Facilities'
    },
    {
      src: 'https://imgur.com/qAz0J0w.jpg',
      alt: 'Family Room',
      category: 'Rooms'
    },
    {
      src: 'https://imgur.com/ReoJyZB.jpg',
      alt: 'Relaxation Area',
      category: 'Recreation'
    },
    {
      src: 'https://imgur.com/5gLYcgw.jpg',
      alt: 'Luxury Room',
      category: 'Rooms'
    },
    {
      src: 'https://iili.io/fpVSeOg.jpg',
      alt: 'Standard Room',
      category: 'Rooms'
    }
  ];

  const openFullscreen = (index: number) => {
    setSelectedImage(index);
  };

  const closeFullscreen = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <>
      <div className="relative h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://iili.io/Keb8p7j.jpg")',
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Gallery</h1>
        </div>
      </div>

      <section className="py-8 sm:py-12 lg:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
              Discover the beauty and elegance of Emoyeni Lodge through our photo gallery
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {galleryImages.map((image, index) => (
              <div 
                key={index} 
                className="relative group overflow-hidden rounded-lg shadow-lg bg-white cursor-pointer"
                onClick={() => openFullscreen(index)}
              >
                <img 
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-48 sm:h-56 lg:h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-end">
                  <div className="p-3 sm:p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-xs sm:text-sm font-semibold bg-amber-600 px-2 py-1 rounded mb-2 inline-block">
                      {image.category}
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base">{image.alt}</h3>
                    <p className="text-xs sm:text-sm mt-1">Click to view fullscreen</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <div className="relative max-w-7xl max-h-full p-2 sm:p-4">
            <button
              onClick={closeFullscreen}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white hover:text-amber-400 z-10 p-2"
            >
              <X size={24} className="sm:w-8 sm:h-8" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-400 z-10 p-2"
            >
              <ChevronLeft size={32} className="sm:w-12 sm:h-12" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-amber-400 z-10 p-2"
            >
              <ChevronRight size={32} className="sm:w-12 sm:h-12" />
            </button>
            
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain"
            />
            
            <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
              <div className="bg-black bg-opacity-50 px-3 py-2 sm:px-4 sm:py-2 rounded-lg">
                <h3 className="font-semibold text-sm sm:text-base">{galleryImages[selectedImage].alt}</h3>
                <p className="text-xs sm:text-sm text-amber-400">{galleryImages[selectedImage].category}</p>
                <p className="text-xs mt-1">{selectedImage + 1} of {galleryImages.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;