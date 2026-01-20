
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <i className="fa-solid fa-earth-americas text-xl"></i>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800 display-font">Lumina Travel</span>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#planner" className="hover:text-indigo-600 transition-colors">AI Planner</a>
            <a href="#discover" className="hover:text-indigo-600 transition-colors">Discover</a>
            <a href="#voice" className="hover:text-indigo-600 transition-colors">Voice Guide</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
