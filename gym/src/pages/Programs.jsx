import React from 'react';
import { Dumbbell, Play, Users, Clock, Zap, ArrowRight } from 'lucide-react';

const Programs = () => {
  const detailedPrograms = [
    { 
      title: "Iron Core Strength", 
      icon: <Dumbbell className="h-8 w-8 text-red-500" />, 
      desc: "A progressive overload system focused on building maximal strength and dense muscle mass through powerlifting and bodybuilding techniques.",
      features: ["Personalized 4-week cycle", "Max effort days", "Form coaching"],
      level: "Intermediate/Advanced"
    },
    { 
      title: "Ignite HIIT", 
      icon: <Zap className="h-8 w-8 text-red-500" />, 
      desc: "High-Intensity Interval Training classes designed to maximize caloric expenditure in the shortest time. Perfect for fat loss and cardiovascular endurance.",
      features: ["30-minute express sessions", "Heart rate zone monitoring", "Metabolic conditioning"],
      level: "All Levels"
    },
    { 
      title: "Flow & Flex Yoga", 
      icon: <Users className="h-8 w-8 text-red-500" />, 
      desc: "Group classes focusing on mobility, flexibility, and core stability. Essential for recovery and preventing lifting injuries.",
      features: ["Vinyasa and Yin styles", "Stress reduction focus", "Posture correction"],
      level: "Beginner"
    },
    { 
      title: "24/7 Open Gym Access", 
      icon: <Clock className="h-8 w-8 text-red-500" />, 
      desc: "Full, unrestricted access to all our state-of-the-art equipment, cardio decks, and functional zones, anytime you need it.",
      features: ["Premium equipment access", "No class commitment", "Flexible schedule"],
      level: "Independent"
    },
  ];

  return (
    <div className="pt-20 bg-black min-h-screen">
      {/* Header */}
      <div className="bg-zinc-900 py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white">
            OUR <span className="text-red-500">PROGRAMS</span>
          </h1>
          <p className="text-gray-400 mt-4 text-lg max-w-3xl mx-auto">
            Find the perfect program to match your goals, whether you are aiming for massive strength gains or superior conditioning.
          </p>
        </div>
      </div>

      {/* Program Cards */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {detailedPrograms.map((prog, index) => (
            <div 
              key={index} 
              className="bg-zinc-900 p-8 rounded-2xl border border-white/5 hover:border-red-500/50 transition-all shadow-xl group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-zinc-800 p-3 rounded-full group-hover:bg-red-500 transition-colors">
                  {React.cloneElement(prog.icon, { className: 'h-6 w-6 text-red-500 group-hover:text-white' })}
                </div>
                <h2 className="text-2xl font-bold text-white">{prog.title}</h2>
              </div>
              
              <p className="text-gray-400 leading-relaxed mb-6">{prog.desc}</p>
              
              <ul className="space-y-2 mb-8 text-gray-300">
                {prog.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    <ArrowRight className="h-4 w-4 text-red-500 mr-2 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className="text-red-500 font-bold text-sm bg-zinc-800 px-3 py-1 rounded-full">
                  {prog.level}
                </span>
                <button className="text-white bg-red-600 px-6 py-2 rounded-full font-semibold hover:bg-red-700 transition-colors text-sm">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;