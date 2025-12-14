import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="h-8 w-8 text-red-500" />
              <span className="text-white font-bold text-2xl">
                FIT<span className="text-red-500">PULSE</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Making the world a stronger place, one rep at a time. Join the movement and transform your life today with our expert guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Classes', 'Contact', 'Privacy Policy'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-zinc-900 p-3 rounded-full text-gray-400 hover:text-white hover:bg-red-600 transition-all">
                <Instagram className="h-5 w-5"/>
              </a>
              <a href="#" className="bg-zinc-900 p-3 rounded-full text-gray-400 hover:text-white hover:bg-blue-400 transition-all">
                <Twitter className="h-5 w-5"/>
              </a>
              <a href="#" className="bg-zinc-900 p-3 rounded-full text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
                <Facebook className="h-5 w-5"/>
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm pt-8 border-t border-white/10">
          <p>© {new Date().getFullYear()} FitPulse Gym. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;