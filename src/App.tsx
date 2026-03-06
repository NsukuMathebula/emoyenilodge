import React, { useState } from 'react';
import { SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react"; 
import Header from './components/Header';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import About from './components/About';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton'; 
import Team from './components/Team'; // Integrated Team component

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRoom, setSelectedRoom] = useState(null);

  const handleBookNow = (room) => {
    setSelectedRoom(room);
    setCurrentPage('booking');
  };

  const handleViewAllRooms = () => {
    setCurrentPage('rooms');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'rooms':
        return <Rooms onBookNow={handleBookNow} />;
      
      case 'team':
        return <Team />; // Dedicated Team Page

      case 'about':
        return <About />;

      case 'gallery':
        return <Gallery />;

      case 'booking':
        return (
          <>
            <SignedIn>
              <Booking selectedRoom={selectedRoom} />
            </SignedIn>

            <SignedOut>
              <div className="min-h-[75vh] flex flex-col items-center justify-center bg-[#fafaf9] px-4 py-20">
                <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-sm border border-gray-100 max-w-xl text-center">
                  <div className="mb-8">
                    <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.4em] mb-4">Reserved Area</p>
                    <h2 className="text-4xl font-light text-gray-900 tracking-tight mb-6">
                      Member <span className="italic serif">Access</span>
                    </h2>
                    <div className="w-12 h-[1px] bg-amber-200 mx-auto"></div>
                  </div>
                  
                  <p className="text-gray-500 mb-10 text-sm font-light leading-loose tracking-wide max-w-sm mx-auto">
                    To finalize your stay at Emoyeni Lodge, please sign in. 
                    This ensures your booking details and guest preferences remain private.
                  </p>

                  <SignInButton mode="modal">
                    <button className="group relative w-full overflow-hidden bg-amber-950 text-white py-5 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] transition-all hover:bg-amber-900 active:scale-95 shadow-xl">
                      <span className="relative z-10">Sign In to Continue</span>
                    </button>
                  </SignInButton>
                  
                  <button 
                    onClick={() => setCurrentPage('home')}
                    className="mt-8 text-[10px] uppercase tracking-widest text-gray-400 hover:text-amber-700 transition-colors font-bold"
                  >
                    ← Return to Home
                  </button>
                </div>
              </div>
            </SignedOut>
          </>
        );

      case 'contact':
        return <Contact />;

      default:
        return (
          <>
            <Hero onBookNow={() => setCurrentPage('booking')} />
            <Rooms onBookNow={handleBookNow} onViewAllRooms={handleViewAllRooms} preview={true} />
            <About preview={true} />
            {/* Added Team to the Homepage flow for better trust & authority */}
            <Team /> 
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-amber-100 selection:text-amber-900">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main>
        {renderCurrentPage()}
      </main>

      <Footer />

      {/* FIXED WHATSAPP CONCIERGE BUTTON */}
      <WhatsAppButton />
    </div>
  );
}

export default App;