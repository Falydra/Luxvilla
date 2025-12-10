'use client';
import { useState } from 'react';

export default function Hero() {
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState('2');

    return (
        <div className="w-full h-full flex flex-col justify-center items-center p-8 text-center">
            <div className="flex flex-col gap-6 max-w-4xl">
                <div className="space-y-3">
                    <h1 className="text-5xl md:text-6xl font-bold text-white animate-float">
                        Experience Luxury & Comfort
                    </h1>
                    <p className="text-xl md:text-2xl text-accent/90 font-light">
                        Your perfect escape awaits at our exclusive villa resort
                    </p>
                </div>

                
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl mt-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="flex flex-col">
                            <label className="text-white/80 text-sm mb-2 text-left">Check In</label>
                            <input 
                                type="date" 
                                value={checkIn}
                                onChange={(e) => setCheckIn(e.target.value)}
                                className="bg-white/20 text-white px-4 py-3 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-primary placeholder-white/50"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-white/80 text-sm mb-2 text-left">Check Out</label>
                            <input 
                                type="date"
                                value={checkOut}
                                onChange={(e) => setCheckOut(e.target.value)}
                                className="bg-white/20 text-white px-4 py-3 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-primary placeholder-white/50"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-white/80 text-sm mb-2 text-left">Guests</label>
                            <select 
                                value={guests}
                                onChange={(e) => setGuests(e.target.value)}
                                className="bg-white/20 text-white px-4 py-3 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="1" className="bg-gray-800">1 Guest</option>
                                <option value="2" className="bg-gray-800">2 Guests</option>
                                <option value="3" className="bg-gray-800">3 Guests</option>
                                <option value="4" className="bg-gray-800">4 Guests</option>
                                <option value="5" className="bg-gray-800">5+ Guests</option>
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                                Search Rooms
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mt-4">
                    <div className="flex items-center gap-2 text-white/80">
                        <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                        </svg>
                        <span>24/7 Concierge</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80">
                        <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                        </svg>
                        <span>Free Cancellation</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80">
                        <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
                        </svg>
                        <span>Best Price Guarantee</span>
                    </div>
                </div>
            </div>
        </div>
    )
}