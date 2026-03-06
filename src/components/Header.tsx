import React from 'react';
import { Menu, X, MapPin, Phone, Mail, UserCircle } from 'lucide-react';
import { SignedIn, SignedOut, UserButton, SignInButton, useUser } from "@clerk/clerk-react";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { user } = useUser();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'booking', label: 'Book Now' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar with contact info */}
      <div className="bg-amber-950 text-white/90 py-2 hidden lg:block border-b border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[11px] tracking-[0.15em] uppercase font-medium">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <MapPin size={14} className="text-amber-500" />
              <span>Nelspruit, South Africa</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone size={14} className="text-amber-500" />
              <span>013 762 3160</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Mail size={14} className="text-amber-500" />
            <span>info@emoyeniguesthouse.co.za</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center hover:opacity-90 transition-opacity"
          >
            <img
              src="https://imgur.com/4sGF0FG.jpg"
              alt="Emoyeni Lodge"
              className="h-14 sm:h-16 lg:h-16 w-auto"
            />
          </button>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            <div className="flex items-center space-x-6 mr-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`text-[12px] uppercase tracking-[0.2em] font-medium transition-all hover:text-amber-700 py-2 px-1 ${
                    currentPage === item.id ? 'text-amber-700 border-b border-amber-700/30' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* REFINED AUTH AREA */}
            <div className="flex items-center">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="flex items-center gap-2 border border-gray-200 text-gray-700 px-6 py-2.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-gray-50 hover:border-amber-600 transition-all active:scale-95">
                    <UserCircle size={15} className="text-amber-600" />
                    Guest Login
                  </button>
                </SignInButton>
              </SignedOut>
              
              <SignedIn>
                <div className="flex items-center gap-5 pl-8 border-l border-gray-100">
                  <div className="text-right hidden xl:block">
                    <p className="text-[9px] font-bold text-amber-600 uppercase tracking-[0.25em] mb-0.5">Welcome</p>
                    <p className="text-[13px] font-medium text-gray-800 tracking-wide">
                      Hello, <span className="text-gray-950 font-bold capitalize">{user?.firstName}</span>
                    </p>
                  </div>
                  <UserButton 
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "w-9 h-9 border border-gray-200 hover:border-amber-500 transition-colors shadow-sm",
                        userButtonTrigger: "focus:shadow-none focus:outline-none"
                      }
                    }}
                  />
                </div>
              </SignedIn>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-4 lg:hidden">
            <SignedIn>
              <UserButton />
            </SignedIn>
            <button
              className="p-2 text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-8 pt-4 border-t border-gray-50 bg-white">
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-4 px-4 text-xs uppercase tracking-[0.2em] font-semibold transition-colors ${
                    currentPage === item.id ? 'text-amber-700 bg-amber-50/50' : 'text-gray-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            
            <div className="px-4 mt-6">
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="w-full border border-amber-700 text-amber-700 py-4 rounded-lg text-[10px] font-bold uppercase tracking-[0.2em]">
                    Guest Login
                  </button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <div className="py-4 border-t border-gray-100">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-amber-700">Signed in as {user?.firstName}</p>
                </div>
              </SignedIn>
            </div>
          </div>
        
        )}
      </nav>
    </header>
  );
};

export default Header;