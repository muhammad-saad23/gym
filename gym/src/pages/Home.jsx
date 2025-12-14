import React from 'react';
import { Dumbbell, Users, Play, CheckCircle, ArrowRight } from 'lucide-react';
import About from './About.jsx';
// import Pricing from './components/Pricing.jsx';
import Classes from './Classes.jsx';
import Contact from './Contact.jsx';

/* --- Local Page Sections --- */

const Hero = () => {
  return (
    <div id="home" className="relative h-screen flex items-center justify-center">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          BUILD YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">
            DREAM PHYSIQUE
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Unleash your potential with state-of-the-art equipment, expert trainers, and a community that pushes you further.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]">
            Start Free Trial <ArrowRight className="h-5 w-5" />
          </button>
          <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-bold text-lg transition-all">
            View Programs
          </button>
        </div>
      </div>
    </div>
  );
};

const Programs = () => {
  const programs = [
    { title: "Strength Training", icon: <Dumbbell className="h-8 w-8" />, desc: "Build pure muscle and raw strength with free weights." },
    { title: "HIIT Cardio", icon: <Play className="h-8 w-8" />, desc: "Burn fat fast with high-intensity interval training." },
    { title: "Group Classes", icon: <Users className="h-8 w-8" />, desc: "Join our community and get motivated together." }
  ];

  return (
    <div id="programs" className="bg-zinc-950 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-red-500 font-bold tracking-wide uppercase text-sm">Our Programs</h2>
          <h3 className="mt-2 text-3xl md:text-4xl font-extrabold text-white">Push Your Limits</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, index) => (
            <div key={index} className="bg-zinc-900 p-8 rounded-2xl border border-white/5 hover:border-red-500/50 transition-all hover:-translate-y-2 group cursor-pointer">
              <div className="bg-zinc-800 w-16 h-16 rounded-full flex items-center justify-center text-red-500 mb-6 group-hover:bg-red-500 group-hover:text-white transition-colors">
                {prog.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{prog.title}</h4>
              <p className="text-gray-400 leading-relaxed">
                {prog.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Pricing = () => {
  return (
    <div id="pricing" className="bg-black py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-zinc-900 to-black pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Membership Plans</h2>
          <p className="mt-4 text-gray-400">Choose the perfect plan for your fitness journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-white/10 flex flex-col">
            <h3 className="text-xl font-bold text-white">Basic</h3>
            <div className="my-4"><span className="text-4xl font-bold text-white">$29</span><span className="text-gray-400">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
              {['Access to gym floor', 'Locker room access', 'Free WiFi', 'Open 24/7'].map(feat => (
                <li key={feat} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-red-500 mr-2" /> {feat}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl border border-white/20 text-white font-bold hover:bg-white hover:text-black transition-colors">Choose Plan</button>
          </div>

          {/* Card 2 (Popular) */}
          <div className="bg-zinc-800 p-8 rounded-2xl border-2 border-red-500 relative transform md:-translate-y-4 flex flex-col shadow-2xl">
            <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
            <h3 className="text-xl font-bold text-white">Pro Athlete</h3>
            <div className="my-4"><span className="text-4xl font-bold text-white">$59</span><span className="text-gray-400">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
               {['Everything in Basic', 'Group Classes included', '1 Personal Training session', 'Nutritional Guide'].map(feat => (
                <li key={feat} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-red-500 mr-2" /> {feat}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors shadow-lg">Choose Plan</button>
          </div>

          {/* Card 3 */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-white/10 flex flex-col">
            <h3 className="text-xl font-bold text-white">Elite</h3>
            <div className="my-4"><span className="text-4xl font-bold text-white">$99</span><span className="text-gray-400">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
               {['All Pro features', 'Unlimited Personal Training', 'Spa & Sauna Access', 'Private Locker'].map(feat => (
                <li key={feat} className="flex items-center text-gray-300">
                  <CheckCircle className="h-5 w-5 text-red-500 mr-2" /> {feat}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 rounded-xl border border-white/20 text-white font-bold hover:bg-white hover:text-black transition-colors">Choose Plan</button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --- Main App Component --- */
const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      {/* <About /> */}
      <Pricing />
      {/* <Classes /> */}
      {/* <Contact /> */}
    </div>
  );
};



export default Home;