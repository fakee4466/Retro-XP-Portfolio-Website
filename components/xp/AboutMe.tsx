'use client';

import React from 'react';
import { User } from 'lucide-react';

export const AboutMe = () => {
  return (
    <div className="flex flex-col gap-4 text-sm text-gray-800">
      <div className="flex gap-4 items-start">
        <div className="w-24 h-24 bg-gray-200 border-2 border-gray-400 flex items-center justify-center shrink-0">
          <User size={48} className="text-gray-400" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#003096]">John Doe</h2>
          <p className="italic text-gray-600">Full Stack Developer & Retro Enthusiast</p>
          <div className="h-[1px] bg-gray-300 w-full my-1" />
          <p>
            I build modern web applications with a touch of nostalgia. 
            Specializing in React, Next.js, and making things look like they're from 2001.
          </p>
        </div>
      </div>
      
      <div className="bg-[#ffffe1] border border-gray-400 p-3 shadow-sm">
        <p className="font-bold mb-1">💡 Quick Tip:</p>
        <p>Double-click desktop icons to open them, just like the good old days!</p>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-bold border-b border-gray-300 pb-1">Experience</h3>
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>Senior Web Architect @ TechCorp (2020 - Present)</li>
          <li>Frontend Developer @ StartupInc (2018 - 2020)</li>
        </ul>
      </div>
    </div>
  );
};
