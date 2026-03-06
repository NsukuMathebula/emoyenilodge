import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3 sm:mb-4">Emoyeni Lodge</h3>
            <p className="text-gray-300 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
              Experience luxury and tranquility in the heart of Mpumalanga. Your gateway to unforgettable memories.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 bg-amber-600 text-white rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors">
                <Facebook size={14} className="sm:w-4 sm:h-4" />
              </a>
             
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-1 sm:space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">Home</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">Rooms</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">Gallery</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Services</h4>
            <ul className="space-y-1 sm:space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">Room Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">Fine Dining</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-400 transition-colors text-sm sm:text-base">Event Hosting</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact Info</h4>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-amber-400 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-xs sm:text-sm">
                  49 Von braun street, Steiltus <br />
                  Mpumalanga, 1200, South Africa
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-amber-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300 text-xs sm:text-sm">013 762 3160</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-amber-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300 text-xs sm:text-sm">info@emoyeniguesthouse.co.za</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-gray-300 text-xs sm:text-sm">
            © 2025 Emoyeni Lodge. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;