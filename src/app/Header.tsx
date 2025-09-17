"use client";

import React from "react";

interface HeaderProps {
    currentPage: 'home' | 'booking';
    onNavigate: (page: 'home' | 'booking') => void;
}



export default function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 
              className="text-2xl font-bold text-primary cursor-pointer"
              onClick={() => onNavigate('home')}
            >
              Luxe Salon
            </h1>
          </div>
          
          <nav className="flex space-x-8">
            <button 
                className="{`px-4 py-2 rounded ${
                currentPage === 'home' ? 'bg-primary text-white' : 'bg-gray-100
                }`}"
                onClick={() => onNavigate('home')}
            >
                Home
            </button>
            <button 
                className="{`px-4 py-2 rounded ${
                currentPage === 'booking' ? 'bg-primary text-white' : 'bg-gray-100
                }`}"
                onClick={() => onNavigate('booking')}
            >
                Booking
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}