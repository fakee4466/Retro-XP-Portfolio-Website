'use client';

import React from 'react';
import { HardDrive, Folder, FileCode, Briefcase, Award, Download } from 'lucide-react';

interface MyComputerProps {
  onOpenFolder: (folder: string) => void;
}

export const MyComputer = ({ onOpenFolder }: MyComputerProps) => {
  const sections = [
    { id: 'work', name: 'Work Experience', icon: <Briefcase className="text-blue-600" size={32} /> },
    { id: 'skills', name: 'Technical Skills', icon: <FileCode className="text-green-600" size={32} /> },
    { id: 'awards', name: 'Certifications', icon: <Award className="text-yellow-600" size={32} /> },
    { id: 'downloads', name: 'Resume.pdf', icon: <Download className="text-gray-600" size={32} /> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-xs font-bold text-[#003096] border-b border-[#003096] mb-4 pb-1">Files Stored on This Computer</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sections.map((section) => (
            <div 
              key={section.id}
              onClick={() => onOpenFolder(section.id)}
              className="flex flex-col items-center gap-1 p-2 hover:bg-[#316ac5] hover:text-white group cursor-pointer rounded"
            >
              <div className="group-hover:brightness-110">
                {section.icon}
              </div>
              <span className="text-xs text-center">{section.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold text-[#003096] border-b border-[#003096] mb-4 pb-1">Hard Disk Drives</h3>
        <div className="flex items-center gap-4 p-2 hover:bg-[#316ac5] hover:text-white group cursor-pointer rounded w-fit">
          <HardDrive className="text-gray-500 group-hover:text-white" size={32} />
          <div className="flex flex-col">
            <span className="text-xs font-bold">Local Disk (C:)</span>
            <div className="w-32 h-3 bg-gray-200 border border-gray-400 overflow-hidden">
              <div className="h-full bg-blue-500 w-[65%]" />
            </div>
            <span className="text-[10px]">14.2 GB free of 40.0 GB</span>
          </div>
        </div>
      </div>
    </div>
  );
};
