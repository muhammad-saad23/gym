import React from 'react';
import { Users, Target, Award, ArrowRight } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Members", value: "2,000+" },
    { label: "Trainers", value: "50+" },
    { label: "Years", value: "15+" },
  ];

  const trainers = [
    { name: "Alex Riviero", role: "Head Coach", img: "https://images.unsplash.com/photo-1567013127542-03c8368543f4?auto=format&fit=crop&w=800&q=80" },
    { name: "Sarah Jenkins", role: "HIIT Specialist", img: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=800&q=80" },
    { name: "Mike Tyson", role: "Strength Coach", img: "https://images.unsplash.com/photo-1597347343908-2937e7dcc560?auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <div className="pt-20 bg-black min-h-screen">
      {/* Hero Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            MORE THAN JUST A <span className="text-red-500">GYM</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Founded in 2010, FitPulse was built on the belief that fitness is not a hobby, but a lifestyle. We are a community of warriors dedicated to self-improvement.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 border border-white/10 rounded-2xl bg-zinc-900/50">
              <div className="text-5xl font-bold text-red-500 mb-2">{stat.value}</div>
              <div className="text-gray-400 uppercase tracking-widest font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission Values */}
      <div className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Our Philosophy</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-zinc-900 p-3 h-fit rounded-lg text-red-500"><Target /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Focus</h3>
                  <p className="text-gray-400">We provide the environment; you bring the dedication. No distractions, just results.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-zinc-900 p-3 h-fit rounded-lg text-red-500"><Users /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Community</h3>
                  <p className="text-gray-400">Train alongside people who push you to be your absolute best version.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-zinc-900 p-3 h-fit rounded-lg text-red-500"><Award /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Excellence</h3>
                  <p className="text-gray-400">Top-tier equipment and world-class trainers to ensure you hit your peak.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[500px] rounded-2xl overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
              alt="Gym interior" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Meet The Pros</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((trainer, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-2xl">
                <img 
                  src={trainer.img} 
                  alt={trainer.name} 
                  className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold text-white">{trainer.name}</h3>
                  <p className="text-red-500 font-medium">{trainer.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;