import React from 'react';
import { Dumbbell } from 'lucide-react';

const Loader = () => {
  return (
    // Fixed container to cover the entire screen
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm transition-opacity duration-500">
      
      <div className="text-center">
        
        {/* Animated Logo */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Dumbbell 
            className="h-10 w-10 text-red-500 animate-spin-slow" 
            style={{ animationDuration: '2s' }} // Custom Tailwind class or inline style for spin speed
          />
          <span className="text-white font-extrabold text-4xl tracking-wider">
            FIT<span className="text-red-500">PULSE</span>
          </span>
        </div>

        {/* Loading Text */}
        <p className="text-gray-400 text-lg animate-pulse">
          Lifting off...
        </p>

      </div>
    </div>
  );
};

export default Loader;