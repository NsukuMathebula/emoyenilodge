import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <>
      {/* Hero Header */}
      <div className="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-105"
          style={{ backgroundImage: 'url("https://iili.io/Keb8p7j.jpg")' }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-400 mb-4">Concierge Services</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight">
            Contact <span className="italic serif">The Lodge</span>
          </h1>
        </div>
      </div>

      <section className="py-20 lg:py-32 bg-[#fafaf9] font-sans">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">Inquiries</p>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 tracking-tight">
              Get in <span className="italic serif">Touch</span>
            </h2>
            <div className="h-px w-12 bg-amber-200 mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Information - 5 Columns */}
            <div className="lg:col-span-5 space-y-12">
              <div>
                <h3 className="text-[11px] font-bold text-gray-900 uppercase tracking-[0.2em] mb-8 border-b border-gray-100 pb-4">Contact Details</h3>
                
                <div className="space-y-10">
                  <div className="flex items-start group">
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center mr-6 flex-shrink-0 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                      <MapPin size={20} className="transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-2">Location</h4>
                      <p className="text-gray-500 font-light text-sm leading-relaxed">
                        49 Von Braun Street, Steiltus <br />
                        Mpumalanga, 1200, South Africa
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center mr-6 flex-shrink-0 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-2">Reservations</h4>
                      <p className="text-gray-500 font-light text-sm leading-relaxed">
                        Landline: 013 762 3160 <br />
                        WhatsApp: 071 255 3830
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center mr-6 flex-shrink-0 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-2">Email</h4>
                      <p className="text-gray-500 font-light text-sm leading-relaxed">
                        info@emoyeniguesthouse.co.za <br />
                        reservations@emoyeniguesthouse.co.za
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center mr-6 flex-shrink-0 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-2">Hours</h4>
                      <p className="text-gray-500 font-light text-sm leading-relaxed">
                        Mon — Fri: 07:00 - 21:00 <br />
                        Sat — Sun: 08:00 - 18:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="pt-8">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-6">Connect with us</h4>
                <div className="flex space-x-4">
                  {[Facebook, Instagram, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 border border-gray-200 text-gray-400 rounded-full flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all duration-500">
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form - 7 Columns */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-[3rem] p-8 sm:p-12 lg:p-16 shadow-sm border border-gray-100">
                <h3 className="text-2xl font-light text-gray-900 mb-10 tracking-tight">Send a <span className="italic serif text-amber-900">Message</span></h3>
                
                <form className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="relative">
                      <input type="text" className="w-full bg-transparent border-b border-gray-200 py-3 outline-none focus:border-amber-600 transition-colors font-light text-sm peer" placeholder=" " required />
                      <label className="absolute left-0 top-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-amber-600 peer-[:not(:placeholder-shown)]:-top-4">First Name</label>
                    </div>
                    <div className="relative">
                      <input type="text" className="w-full bg-transparent border-b border-gray-200 py-3 outline-none focus:border-amber-600 transition-colors font-light text-sm peer" placeholder=" " required />
                      <label className="absolute left-0 top-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-amber-600 peer-[:not(:placeholder-shown)]:-top-4">Last Name</label>
                    </div>
                  </div>

                  <div className="relative">
                    <input type="email" className="w-full bg-transparent border-b border-gray-200 py-3 outline-none focus:border-amber-600 transition-colors font-light text-sm peer" placeholder=" " required />
                    <label className="absolute left-0 top-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-amber-600 peer-[:not(:placeholder-shown)]:-top-4">Email Address</label>
                  </div>

                  <div className="relative">
                    <select className="w-full bg-transparent border-b border-gray-200 py-3 outline-none focus:border-amber-600 transition-colors font-light text-sm appearance-none cursor-pointer peer">
                      <option>General Inquiry</option>
                      <option>Reservation</option>
                      <option>Event Booking</option>
                      <option>Feedback</option>
                    </select>
                    <label className="absolute left-0 -top-4 text-[10px] font-bold uppercase tracking-widest text-amber-600">Subject</label>
                  </div>

                  <div className="relative">
                    <textarea rows={4} className="w-full bg-transparent border-b border-gray-200 py-3 outline-none focus:border-amber-600 transition-colors font-light text-sm peer resize-none" placeholder=" " required></textarea>
                    <label className="absolute left-0 top-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 transition-all peer-focus:-top-4 peer-focus:text-amber-600 peer-[:not(:placeholder-shown)]:-top-4">Your Message</label>
                  </div>

                  <button
                    type="submit"
                    className="group relative w-full sm:w-auto bg-amber-950 text-white py-4 px-12 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] transition-all hover:bg-amber-900 shadow-xl flex items-center justify-center gap-3"
                  >
                    <span>Send Message</span>
                    <Send size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-32">
            <div className="text-center mb-12">
              <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">Coordinates</p>
              <h3 className="text-2xl font-light text-gray-900 tracking-tight">Our <span className="italic serif">Location</span></h3>
            </div>
            <div className="rounded-[3rem] overflow-hidden shadow-2xl w-full h-[500px] border-8 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.974868065057!2d31.0006!3d-25.5003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ee84a6c6c6c6c6c%3A0x6c6c6c6c6c6c6c6c!2s49%20Von%20Braun%20St%2C%20Nelspruit%2C%201200!5e0!3m2!1sen!2sza!4v1620000000000!5m2!1sen!2sza"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                allowFullScreen={true}
                loading="lazy"
                title="Emoyeni Lodge Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;