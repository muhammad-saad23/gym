import React from 'react';
import { Instagram, Twitter, Mail, Users, Star, ArrowRight } from 'lucide-react';

const Trainers = () => {
  const trainerData = [
    {
      name: "Mark 'The Beast' Daniels",
      specialty: "Bodybuilding & Competition Prep",
      bio: "Mark holds multiple national titles and specializes in hyper-specific nutrition and advanced muscle growth protocols. 10 years experience.",
      image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 5.0,
      social: { insta: '#', mail: '#', twitter: '#' }
    },
    {
      name: "Elena Rodriguez",
      specialty: "Functional Fitness & Injury Recovery",
      bio: "A certified physical therapist specializing in movement mechanics, Elena helps clients build resilience and recover faster without sacrificing strength.",
      image: "https://images.unsplash.com/photo-1596796911516-7d67b2d2f70b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      social: { insta: '#', mail: '#', twitter: '#' }
    },
    {
      name: "David Chen",
      specialty: "HIIT & Weight Loss",
      bio: "David's high-energy coaching style and metabolic circuit training guarantee rapid, sustainable fat loss. Perfect for beginners and those short on time.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be99c75?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      social: { insta: '#', mail: '#', twitter: '#' }
    },
  ];

  return (
    <div className="pt-20 bg-black min-h-screen">
      {/* Header */}
      <div className="bg-zinc-900 py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white">
            MEET OUR <span className="text-red-500">EXPERTS</span>
          </h1>
          <p className="text-gray-400 mt-4 text-lg max-w-3xl mx-auto">
            Train with the best. Our world-class personal trainers are here to guide your transformation journey.
          </p>
        </div>
      </div>

      {/* Trainer Cards */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {trainerData.map((trainer, index) => (
            <div 
              key={index} 
              className="bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 group hover:border-red-500 transition-all shadow-2xl"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Star className="h-4 w-4 fill-white text-white" />
                  {trainer.rating.toFixed(1)}
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-3xl font-bold text-white mb-1">{trainer.name}</h2>
                <p className="text-red-500 font-semibold mb-4">{trainer.specialty}</p>
                <p className="text-gray-400 mb-6 text-sm">{trainer.bio}</p>

                <button className="w-full text-white border border-red-500 hover:bg-red-500 py-3 rounded-full font-bold transition-colors mb-4 flex items-center justify-center gap-2">
                    Book a Session <ArrowRight className="h-4 w-4" />
                </button>
                
                <div className="flex justify-center space-x-4">
                  <a href={trainer.social.insta} className="text-gray-400 hover:text-red-500 transition-colors"><Instagram className="h-6 w-6" /></a>
                  <a href={trainer.social.mail} className="text-gray-400 hover:text-red-500 transition-colors"><Mail className="h-6 w-6" /></a>
                  <a href={trainer.social.twitter} className="text-gray-400 hover:text-red-500 transition-colors"><Twitter className="h-6 w-6" /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Trainers;