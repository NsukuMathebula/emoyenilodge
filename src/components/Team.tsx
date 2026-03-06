import React from 'react';
import { Mail, Users } from 'lucide-react';

const Team: React.FC = () => {
  const supportEmail = "support@emoyenilodge.co.za";

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Container with rounded corners and subtle shadow */}
        <div className="bg-[#fcfcfc] rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm flex flex-col lg:flex-row items-stretch">
          
          {/* LEFT: The Whole Team Picture */}
          <div className="lg:w-1/2 relative min-h-[400px]">
            <img 
              src="https://iili.io/qBXdlTu.jpg" //
              alt="Emoyeni Lodge Team"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/5" />
          </div>

          {/* RIGHT: Content Area */}
          <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center">
            <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">Our People</p>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 tracking-tight">
              The Heart of <span className="italic">Emoyeni</span>
            </h2>
            
            <div className="space-y-6 text-gray-500 font-light leading-relaxed">
              <p>
                Led by <span className="font-semibold text-gray-900">Tinny Magagula</span>, our team is a 
                collective of hospitality professionals dedicated to the art of service. 
                We believe that luxury isn't just about the architecture, but the warmth 
                of the people within it.
              </p>
              <p>
                From our culinary experts to our guest experience managers, every member 
                of the Emoyeni family works in harmony to ensure your stay in Mpumalanga 
                is nothing short of extraordinary.
              </p>
            </div>

            {/* Bottom Section: Support & Stats */}
            <div className="mt-10 pt-10 border-t border-gray-100 flex flex-wrap gap-8">
              <div>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">Owner & Founder</p>
                <p className="text-sm font-semibold text-gray-900">Tinny Magagula</p>
              </div>
              
              <div>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3">Inquiries</p>
                <a 
                  href={`mailto:${supportEmail}`}
                  className="flex items-center gap-2 text-sm font-semibold text-amber-800 hover:text-amber-600 transition-colors"
                >
                  <Mail size={16} /> {supportEmail}
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Team;