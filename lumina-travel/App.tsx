
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TripPlanner from './components/TripPlanner';
import VoiceConcierge from './components/VoiceConcierge';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [featuredImage, setFeaturedImage] = useState('https://picsum.photos/1600/900');

  useEffect(() => {
    // Generate a beautiful landing image once on mount
    geminiService.generateDestinationImage('Amalfi Coast sunset')
      .then(url => setFeaturedImage(url))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={featuredImage} 
            alt="Beautiful Destination" 
            className="w-full h-full object-cover transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-white"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium mb-6 animate-fade-in">
            Travel smarter with Generative AI
          </span>
          <h1 className="text-6xl md:text-8xl font-bold mb-8 display-font tracking-tight drop-shadow-2xl">
            Boundless Exploration,<br/>Personalized for You.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            From hidden local gems to the world's most luxurious vistas, let Lumina guide your next journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#planner" className="bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/30">
              Start Planning
            </a>
            <a href="#voice" className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all">
              Talk to an Expert
            </a>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute bottom-10 left-10 hidden lg:block">
          <div className="glass p-4 rounded-2xl flex items-center gap-4 text-slate-800 shadow-xl">
            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl">
              <i className="fa-solid fa-leaf"></i>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Sustainable Travel</p>
              <p className="font-semibold">Eco-conscious Routing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section id="discover" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 display-font">Global Curations</h2>
              <p className="text-slate-600 mt-2">Handpicked inspirations for your next getaway.</p>
            </div>
            <button className="text-indigo-600 font-bold hover:underline">View All <i className="fa-solid fa-arrow-right ml-1"></i></button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Santorini, Greece', desc: 'Azure waters and whitewashed architecture.', img: 'https://picsum.photos/800/600?random=1' },
              { title: 'Tulum, Mexico', desc: 'Ancient ruins meeting bohemian beach life.', img: 'https://picsum.photos/800/600?random=2' },
              { title: 'Swiss Alps', desc: 'Majestic peaks and pristine glacial lakes.', img: 'https://picsum.photos/800/600?random=3' }
            ].map((item, i) => (
              <div key={i} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="h-72 overflow-hidden relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600">
                    Trending
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 mb-6">{item.desc}</p>
                  <button className="w-full py-3 rounded-xl border border-slate-200 text-slate-800 font-bold hover:bg-slate-50 transition-colors">
                    Explore Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TripPlanner />
      
      <VoiceConcierge />

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                  <i className="fa-solid fa-earth-americas text-xl"></i>
                </div>
                <span className="text-2xl font-bold tracking-tight display-font">Lumina Travel</span>
              </div>
              <p className="text-slate-400 text-lg max-w-sm mb-8">
                Revolutionizing how we explore the world through advanced intelligence and human-centric design.
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'twitter', 'linkedin'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                    <i className={`fa-brands fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">AI Itinerary</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Travel API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mobile App</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; 2024 Lumina Travel AI. All rights reserved.</p>
            <div className="flex gap-8">
              <span>Made with <i className="fa-solid fa-heart text-rose-500 mx-1"></i> by AI Experts</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
