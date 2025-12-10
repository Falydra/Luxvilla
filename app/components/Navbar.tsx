'use client';
import { useState } from 'react';

export default function Navbar(){
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="w-full fixed top-0 z-20 px-6 py-4">
            <div className="max-w-7xl mx-auto backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 shadow-2xl">
                <div className="flex items-center justify-between px-6 py-4">
                    
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                            </svg>
                        </div>
                        <span className="text-2xl font-bold text-white">LuxVilla</span>
                    </div>
                    
                    
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#home" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                            Home
                        </a>
                        <a href="#rooms" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                            Rooms
                        </a>
                        <a href="#packages" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                            Packages
                        </a>
                        <a href="#amenities" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                            Amenities
                        </a>
                        <a href="#about" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                            About
                        </a>
                        <a href="#contact" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                            Contact
                        </a>
                    </div>

                    
                    <div className="hidden md:block">
                        <button className="bg-primary hover:bg-primary/90 text-gray-900 font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 transform hover:scale-105">
                            Book Now
                        </button>
                    </div>

                    
                    <button 
                        className="md:hidden text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-white/20 px-6 py-4">
                        <div className="flex flex-col gap-4">
                            <a href="#home" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                                Home
                            </a>
                            <a href="#rooms" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                                Rooms
                            </a>
                            <a href="#packages" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                                Packages
                            </a>
                            <a href="#amenities" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                                Amenities
                            </a>
                            <a href="#about" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                                About
                            </a>
                            <a href="#contact" className="text-white/90 hover:text-primary transition-colors duration-300 font-medium">
                                Contact
                            </a>
                            <button className="bg-primary hover:bg-primary/90 text-gray-900 font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 mt-2">
                                Book Now
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}