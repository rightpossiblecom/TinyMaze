"use client";

import { motion } from "framer-motion";

export function AppScreen() {
  return (
    <div className="relative mx-auto max-w-[280px] aspect-[9/19.5] rounded-[3rem] border-[8px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-900 rounded-b-2xl z-20" />
      
      {/* Screen Content - Minimal Calm Theme */}
      <div className="absolute inset-0 bg-[#F9F9F9] flex flex-col items-center justify-center p-6">
        <div className="absolute top-12 left-6 right-6 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Level 12 / 50</span>
          <div className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
        </div>
        
        {/* The Maze (CSS abstraction) */}
        <div className="relative w-full aspect-square border-2 border-slate-200 rounded-2xl overflow-hidden p-4 flex items-center justify-center">
            {/* Start Point */}
            <div className="absolute top-6 left-6 h-3 w-3 rounded-full bg-slate-200" />
            
            {/* Maze Walls (Simplified) */}
            <div className="w-full h-full border-4 border-slate-100 rounded-lg relative">
                <div className="absolute top-1/4 left-0 w-3/4 h-1 bg-slate-100 rounded-full" />
                <div className="absolute top-1/2 right-0 w-3/4 h-1 bg-slate-100 rounded-full" />
                <div className="absolute bottom-1/4 left-0 w-3/4 h-1 bg-slate-100 rounded-full" />
            </div>

            {/* The Dot (Player) being controlled */}
            <motion.div 
               animate={{ 
                 x: [0, 20, 20, -20, -20, 0],
                 y: [0, 0, 40, 40, 80, 80]
               }}
               transition={{ 
                 duration: 6, 
                 repeat: Infinity,
                 ease: "easeInOut"
               }}
               className="absolute top-6 left-6 h-3 w-3 rounded-full bg-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.5)] z-10"
            />

            {/* End Point */}
            <div className="absolute bottom-6 right-6 h-5 w-5 rounded-full bg-sky-100 border-2 border-sky-400 flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-sky-600 animate-ping" />
            </div>
        </div>

        <p className="mt-8 text-[11px] font-medium text-slate-400 uppercase tracking-[0.2em] text-center">
            Keep steady hands...
        </p>
      </div>

      {/* Gloss Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
    </div>
  );
}
