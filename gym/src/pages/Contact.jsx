import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-20 bg-black min-h-screen">
      {/* Header */}
      <div className="bg-zinc-900 py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-white">GET IN <span className="text-red-500">TOUCH</span></h1>
          <p className="text-gray-400 mt-4 text-lg">Have a question? Ready to join? Let us know.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
            
            <div className="flex items-start gap-4">
              <div className="bg-zinc-900 p-3 rounded-lg text-red-500"><MapPin /></div>
              <div>
                <h3 className="text-white font-semibold">Location</h3>
                <p className="text-gray-400">123 Fitness Blvd, Muscle City, CA 90210</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-zinc-900 p-3 rounded-lg text-red-500"><Phone /></div>
              <div>
                <h3 className="text-white font-semibold">Phone</h3>
                <p className="text-gray-400">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-zinc-900 p-3 rounded-lg text-red-500"><Mail /></div>
              <div>
                <h3 className="text-white font-semibold">Email</h3>
                <p className="text-gray-400">contact@fitpulse.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-zinc-900 p-3 rounded-lg text-red-500"><Clock /></div>
              <div>
                <h3 className="text-white font-semibold">Opening Hours</h3>
                <p className="text-gray-400">Mon - Fri: 5:00 AM - 11:00 PM</p>
                <p className="text-gray-400">Sat - Sun: 6:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input type="text" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows="4" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all">
                Send Message <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;