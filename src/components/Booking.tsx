import React, { useState, useEffect } from 'react';
import { CreditCard, Mail, Phone, AlertCircle, Edit3, Calendar, ArrowRight } from 'lucide-react';
import { useUser } from "@clerk/clerk-react"; 
import { supabase } from '../supabaseClient'; 

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  image?: string; // Matching your Rooms component
}

interface BookingProps {
  selectedRoom: Room | null;
}

const Booking: React.FC<BookingProps> = ({ selectedRoom }) => {
  const { user, isLoaded } = useUser();
  
  // LOGIC: Use the specific image from your Rooms data, fallback to banner if null
  const currentRoomImage = selectedRoom?.image || "https://iili.io/Keb8p7j.jpg";

  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    paymentMethod: 'card' as 'card' | 'deposit'
  });

  const [bookedDates, setBookedDates] = useState<{check_in: string, check_out: string}[]>([]);
  const [error, setError] = useState('');
  const [nights, setNights] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const YOCO_SECRET_KEY = 'YOUR_YOCO_SECRET_KEY_HERE';
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (isLoaded && user) {
      setBookingData(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.primaryEmailAddress?.emailAddress || '',
      }));
    }

    const fetchExistingBookings = async () => {
      const { data } = await supabase.from('bookings').select('check_in, check_out');
      if (data) setBookedDates(data);
    };
    fetchExistingBookings();
  }, [isLoaded, user]);

  const checkClash = (start: string, end: string) => {
    const newStart = new Date(start);
    const newEnd = new Date(end);
    return bookedDates.some(b => {
      const bStart = new Date(b.check_in);
      const bEnd = new Date(b.check_out);
      return newStart < bEnd && newEnd > bStart;
    });
  };

  useEffect(() => {
    setError('');
    if (bookingData.checkIn && bookingData.checkOut) {
      if (checkClash(bookingData.checkIn, bookingData.checkOut)) {
        setError('DATES UNAVAILABLE');
        return;
      }
      
      const start = new Date(bookingData.checkIn);
      const end = new Date(bookingData.checkOut);
      const diff = end.getTime() - start.getTime();
      const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
      
      if (days <= 0) {
        setError('INVALID DATES');
        setNights(0);
      } else {
        setNights(days);
        setTotalPrice(selectedRoom ? days * selectedRoom.price : 0);
      }
    }
  }, [bookingData.checkIn, bookingData.checkOut, selectedRoom]);

  const saveToSupabase = async () => {
    await supabase.from('bookings').insert([{
      guest_email: bookingData.email,
      check_in: bookingData.checkIn,
      check_out: bookingData.checkOut,
      room_name: selectedRoom?.name || 'Unknown Room'
    }]);
  };

  const handleCheckoutRedirect = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch("https://payments.yoco.com/api/checkouts", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${YOCO_SECRET_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: totalPrice * 100,
          currency: "ZAR",
          successUrl: window.location.origin, 
          cancelUrl: window.location.href,
          metadata: {
            room: selectedRoom?.name,
            guest: `${bookingData.firstName} ${bookingData.lastName}`
          }
        })
      });

      const data = await response.json();
      if (data.redirectUrl) {
        await saveToSupabase();
        window.location.href = data.redirectUrl;
      }
    } catch (e) {
      setIsProcessing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (error || !bookingData.checkIn || !bookingData.checkOut) return;
    if (bookingData.paymentMethod === 'card') {
      handleCheckoutRedirect();
    } else {
      saveToSupabase();
      alert("Request Sent!");
    }
  };

  return (
    <div className="bg-[#fcfcfc] min-h-screen">
      
      {/* 1. HORIZONTAL STAY BAR (Marriott/Hilton Inspired) */}
      <div className="w-full bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-6">
            
            <div className="flex-1 border-r border-gray-100 pr-6">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">Check-In</p>
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 uppercase">
                <Calendar size={14} className="text-amber-700" />
                <span>{bookingData.checkIn || "Select Date"}</span>
              </div>
            </div>

            <div className="flex-1 border-r border-gray-100 pr-6">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">Check-Out</p>
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 uppercase">
                <Calendar size={14} className="text-amber-700" />
                <span>{bookingData.checkOut || "Select Date"}</span>
              </div>
            </div>

            <div className="flex-1 border-r border-gray-100 pr-6 hidden md:block">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">Selected Suite</p>
              <p className="text-sm font-semibold text-gray-900 uppercase truncate">
                {selectedRoom?.name || "Pending Selection"}
              </p>
            </div>

            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-amber-800 bg-amber-50 px-5 py-2.5 rounded-full hover:bg-amber-100 transition-all">
              <Edit3 size={12} /> Modify
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {selectedRoom && (
          <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-sm">
            
            {/* DYNAMIC IMAGE SECTION */}
            <div className="lg:w-1/2 relative min-h-[400px] overflow-hidden">
              <img 
                src={currentRoomImage} 
                alt={selectedRoom.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105" 
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-amber-900">
                 Room Preview
              </div>
            </div>

            {/* FORM CONTENT SECTION */}
            <div className="flex-1 p-8 lg:p-14">
              <div className="flex justify-between items-start mb-10 border-b border-gray-50 pb-8">
                <div>
                  <h3 className="text-3xl font-medium text-gray-900 mb-2">{selectedRoom.name}</h3>
                  <p className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.3em]">{selectedRoom.type} Selection</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-light text-gray-900">R{selectedRoom.price}</p>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Avg / Night</p>
                </div>
              </div>

              {error && (
                <div className="mb-8 bg-red-50 text-red-600 p-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3">
                  <AlertCircle size={16} /> {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="space-y-5">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest ml-1">Arrival & Departure</label>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-transparent focus-within:border-amber-200 transition-all">
                    <input 
                      type="date" 
                      min={today}
                      required
                      className="bg-transparent text-xs font-semibold outline-none w-full"
                      value={bookingData.checkIn}
                      onChange={e => setBookingData({...bookingData, checkIn: e.target.value})}
                    />
                    <ArrowRight size={14} className="text-gray-300" />
                    <input 
                      type="date" 
                      required
                      className="bg-transparent text-xs font-semibold outline-none w-full"
                      value={bookingData.checkOut}
                      onChange={e => setBookingData({...bookingData, checkOut: e.target.value})}
                    />
                  </div>
                  
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                    <input 
                      type="tel" 
                      placeholder="Phone Number"
                      required
                      className="w-full bg-gray-50 p-4 pl-12 rounded-xl text-xs font-semibold outline-none border border-transparent focus:border-amber-200"
                      value={bookingData.phone}
                      onChange={e => setBookingData({...bookingData, phone: e.target.value})}
                    />
                  </div>
                </div>

                {/* PRICING BREAKDOWN */}
                <div className="bg-amber-50/30 p-8 rounded-3xl border border-amber-50">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Pricing Summary</p>
                   <div className="flex justify-between items-center mb-2">
                     <span className="text-xs text-gray-500">{nights} Night(s) Stay</span>
                     <span className="text-xs font-bold text-gray-900 font-mono">R{totalPrice}</span>
                   </div>
                   <div className="h-px bg-amber-100 my-4"></div>
                   <div className="flex justify-between items-end">
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Final Total</span>
                     <span className="text-2xl font-light text-amber-950 italic serif">R{totalPrice}</span>
                   </div>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isProcessing || !!error || !bookingData.checkIn || !bookingData.checkOut}
                className="w-full bg-zinc-900 text-white py-5 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-amber-950 transition-all shadow-xl active:scale-95 disabled:bg-gray-200"
              >
                {isProcessing ? "PROCESSING..." : "Proceed to Secure Pay"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Booking;